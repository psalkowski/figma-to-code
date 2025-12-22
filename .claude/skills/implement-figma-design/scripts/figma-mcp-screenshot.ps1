$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BinDir = Join-Path $ScriptDir ".bin"
$GoSource = Join-Path $ScriptDir "figma-mcp-screenshot.go"

$OS = "windows"
$Arch = if ([Environment]::Is64BitOperatingSystem) {
    if ([System.Runtime.InteropServices.RuntimeInformation]::ProcessArchitecture -eq "Arm64") { "arm64" } else { "amd64" }
} else { "386" }

$BinaryName = "figma-mcp-screenshot-$OS-$Arch.exe"
$BinaryPath = Join-Path $BinDir $BinaryName

if (-not (Test-Path $BinaryPath)) {
    $GoCmd = Get-Command go -ErrorAction SilentlyContinue
    if (-not $GoCmd) {
        Write-Error "Error: Go is not installed. Please install Go from https://go.dev/dl/"
        exit 1
    }

    Write-Host "Compiling figma-mcp-screenshot for $OS/$Arch..."
    New-Item -ItemType Directory -Force -Path $BinDir | Out-Null

    Push-Location $ScriptDir
    try {
        $env:GOOS = $OS
        $env:GOARCH = $Arch
        & go build -o $BinaryPath $GoSource
        if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    } finally {
        Pop-Location
    }

    Write-Host "Compiled to: $BinaryPath"
    Write-Host ""
}

& $BinaryPath @args
exit $LASTEXITCODE