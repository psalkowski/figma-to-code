package main

import (
	"fmt"
	"image"
	"image/color"
	"image/png"
	"math"
	"os"
)

func main() {
	if len(os.Args) < 3 {
		printUsage()
		os.Exit(1)
	}

	image1Path := os.Args[1]
	image2Path := os.Args[2]
	outputPath := "diff.png"
	if len(os.Args) > 3 {
		outputPath = os.Args[3]
	}

	exitCode := compareImages(image1Path, image2Path, outputPath)
	os.Exit(exitCode)
}

func printUsage() {
	fmt.Println("Usage: compare-screenshots <image1.png> <image2.png> [output.png]")
	fmt.Println("")
	fmt.Println("Arguments:")
	fmt.Println("  image1  - Path to first PNG (e.g., Figma screenshot)")
	fmt.Println("  image2  - Path to second PNG (e.g., Storybook screenshot)")
	fmt.Println("  output  - (Optional) Path for diff image. Default: diff.png")
	fmt.Println("")
	fmt.Println("Note: Automatically flattens transparency to white background.")
}

func compareImages(path1, path2, outputPath string) int {
	if _, err := os.Stat(path1); os.IsNotExist(err) {
		fmt.Fprintf(os.Stderr, "Error: File not found: %s\n", path1)
		return 1
	}
	if _, err := os.Stat(path2); os.IsNotExist(err) {
		fmt.Fprintf(os.Stderr, "Error: File not found: %s\n", path2)
		return 1
	}

	fmt.Println("Comparing:")
	fmt.Printf("  Image 1: %s\n", path1)
	fmt.Printf("  Image 2: %s\n", path2)

	img1, err := loadPNG(path1)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error loading image 1: %v\n", err)
		return 1
	}

	img2, err := loadPNG(path2)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error loading image 2: %v\n", err)
		return 1
	}

	img1 = flattenToWhite(img1)
	img2 = flattenToWhite(img2)

	bounds1 := img1.Bounds()
	bounds2 := img2.Bounds()
	fmt.Printf("  Image 1 size: %dx%d\n", bounds1.Dx(), bounds1.Dy())
	fmt.Printf("  Image 2 size: %dx%d\n", bounds2.Dx(), bounds2.Dy())

	width := max(bounds1.Dx(), bounds2.Dx())
	height := max(bounds1.Dy(), bounds2.Dy())

	if bounds1.Dx() != bounds2.Dx() || bounds1.Dy() != bounds2.Dy() {
		fmt.Println("  Sizes differ, padding smaller image with white...")
	}

	diff := image.NewRGBA(image.Rect(0, 0, width, height))
	totalPixels := width * height

	minorDiffs := 0
	mediumDiffs := 0
	majorDiffs := 0

	for y := 0; y < height; y++ {
		for x := 0; x < width; x++ {
			c1 := getPixelOrWhite(img1, x, y)
			c2 := getPixelOrWhite(img2, x, y)

			diffLevel := pixelDiffLevel(c1, c2)

			if diffLevel < 0.10 {
				r, g, b, _ := c1.RGBA()
				gray := uint8((r + g + b) / 3 / 257)
				blended := uint8(float64(gray)*0.7 + 255*0.3)
				diff.Set(x, y, color.RGBA{blended, blended, blended, 255})
			} else if diffLevel < 0.25 {
				minorDiffs++
				diff.Set(x, y, color.RGBA{255, 220, 80, 255})
			} else if diffLevel < 0.50 {
				mediumDiffs++
				diff.Set(x, y, color.RGBA{255, 140, 0, 255})
			} else {
				majorDiffs++
				diff.Set(x, y, color.RGBA{255, 0, 0, 255})
			}
		}
	}

	minorPct := float64(minorDiffs) / float64(totalPixels) * 100
	mediumPct := float64(mediumDiffs) / float64(totalPixels) * 100
	majorPct := float64(majorDiffs) / float64(totalPixels) * 100
	totalDiffPct := minorPct + mediumPct + majorPct

	outFile, err := os.Create(outputPath)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error creating output file: %v\n", err)
		return 1
	}
	defer outFile.Close()

	if err := png.Encode(outFile, diff); err != nil {
		fmt.Fprintf(os.Stderr, "Error encoding diff image: %v\n", err)
		return 1
	}

	fmt.Println("")
	fmt.Println("Results:")
	fmt.Printf("  Total pixels: %d\n", totalPixels)
	fmt.Println("")
	fmt.Println("  Diff levels (color in diff image):")
	fmt.Printf("    Minor  <25%%  (yellow): %6d pixels (%.2f%%) - likely font antialiasing\n", minorDiffs, minorPct)
	fmt.Printf("    Medium 25-50%% (orange): %6d pixels (%.2f%%) - investigate\n", mediumDiffs, mediumPct)
	fmt.Printf("    Major  >50%%  (red):    %6d pixels (%.2f%%) - definite issues\n", majorDiffs, majorPct)
	fmt.Println("")
	fmt.Printf("  Total difference: %.2f%%\n", totalDiffPct)
	fmt.Printf("  Diff image saved to: %s\n", outputPath)

	if majorDiffs == 0 && mediumDiffs == 0 && minorDiffs == 0 {
		fmt.Println("")
		fmt.Println("✅ MATCH: Images are identical!")
		return 0
	} else if majorPct < 0.5 && mediumPct < 1.0 {
		fmt.Println("")
		fmt.Println("✅ PASS: No significant differences (minor diffs are likely font rendering)")
		return 0
	} else if majorPct >= 0.5 {
		fmt.Println("")
		fmt.Printf("❌ FAIL: %.2f%% major differences detected (red pixels = actual issues)\n", majorPct)
		return 1
	} else {
		fmt.Println("")
		fmt.Printf("⚠️  WARNING: %.2f%% medium differences - review orange areas in diff\n", mediumPct)
		return 1
	}
}

func loadPNG(path string) (image.Image, error) {
	file, err := os.Open(path)
	if err != nil {
		return nil, err
	}
	defer file.Close()

	return png.Decode(file)
}

func flattenToWhite(img image.Image) *image.RGBA {
	bounds := img.Bounds()
	flattened := image.NewRGBA(bounds)

	for y := bounds.Min.Y; y < bounds.Max.Y; y++ {
		for x := bounds.Min.X; x < bounds.Max.X; x++ {
			r, g, b, a := img.At(x, y).RGBA()

			alpha := float64(a) / 65535.0
			newR := uint8((float64(r)/65535.0*alpha + 1.0*(1-alpha)) * 255)
			newG := uint8((float64(g)/65535.0*alpha + 1.0*(1-alpha)) * 255)
			newB := uint8((float64(b)/65535.0*alpha + 1.0*(1-alpha)) * 255)

			flattened.Set(x, y, color.RGBA{newR, newG, newB, 255})
		}
	}

	return flattened
}

func getPixelOrWhite(img image.Image, x, y int) color.Color {
	bounds := img.Bounds()
	if x >= bounds.Dx() || y >= bounds.Dy() {
		return color.White
	}
	return img.At(bounds.Min.X+x, bounds.Min.Y+y)
}

func pixelDiffLevel(c1, c2 color.Color) float64 {
	r1, g1, b1, _ := c1.RGBA()
	r2, g2, b2, _ := c2.RGBA()

	dr := math.Abs(float64(r1)-float64(r2)) / 65535
	dg := math.Abs(float64(g1)-float64(g2)) / 65535
	db := math.Abs(float64(b1)-float64(b2)) / 65535

	return math.Max(math.Max(dr, dg), db)
}

func max(a, b int) int {
	if a > b {
		return a
	}
	return b
}