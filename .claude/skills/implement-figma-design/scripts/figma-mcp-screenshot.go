package main

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

const mcpEndpoint = "http://127.0.0.1:3845/mcp"

type JSONRPCRequest struct {
	JSONRPC string      `json:"jsonrpc"`
	ID      int         `json:"id"`
	Method  string      `json:"method"`
	Params  interface{} `json:"params,omitempty"`
}

type JSONRPCResponse struct {
	JSONRPC string          `json:"jsonrpc"`
	ID      int             `json:"id"`
	Result  json.RawMessage `json:"result,omitempty"`
	Error   *RPCError       `json:"error,omitempty"`
}

type RPCError struct {
	Code    int    `json:"code"`
	Message string `json:"message"`
}

type InitializeParams struct {
	ProtocolVersion string     `json:"protocolVersion"`
	Capabilities    struct{}   `json:"capabilities"`
	ClientInfo      ClientInfo `json:"clientInfo"`
}

type ClientInfo struct {
	Name    string `json:"name"`
	Version string `json:"version"`
}

type ToolCallParams struct {
	Name      string            `json:"name"`
	Arguments map[string]string `json:"arguments,omitempty"`
}

type ToolResult struct {
	Content []ContentItem `json:"content"`
}

type ContentItem struct {
	Type   string       `json:"type"`
	Text   string       `json:"text,omitempty"`
	Data   string       `json:"data,omitempty"`
	Source *ImageSource `json:"source,omitempty"`
}

type ImageSource struct {
	Type      string `json:"type"`
	MediaType string `json:"media_type"`
	Data      string `json:"data"`
}

func main() {
	if len(os.Args) < 2 {
		printUsage()
		os.Exit(1)
	}

	nodeID := os.Args[1]
	outputPath := "screenshot.png"
	if len(os.Args) > 2 {
		outputPath = os.Args[2]
	}

	if strings.Contains(nodeID, "figma.com") {
		extracted := extractNodeIDFromURL(nodeID)
		if extracted == "" {
			fmt.Fprintln(os.Stderr, "Error: Could not extract node ID from URL")
			os.Exit(1)
		}
		nodeID = extracted
	}

	nodeID = strings.Replace(nodeID, "-", ":", 1)

	if err := captureScreenshot(nodeID, outputPath); err != nil {
		fmt.Fprintf(os.Stderr, "❌ Error: %v\n", err)
		os.Exit(1)
	}
}

func printUsage() {
	fmt.Println("Usage: figma-mcp-screenshot <node-id|figma-url> [output.png]")
	fmt.Println("")
	fmt.Println("Captures a screenshot from Figma Desktop via MCP.")
	fmt.Println("Uses locally installed fonts (Inter 4.x).")
	fmt.Println("")
	fmt.Println("Arguments:")
	fmt.Println("  node-id    - Figma node ID (e.g., 528:304 or 528-304)")
	fmt.Println("               Or full Figma URL with ?node-id=X-Y")
	fmt.Println("  output.png - (Optional) Output path. Default: screenshot.png")
	fmt.Println("")
	fmt.Println("Requirements:")
	fmt.Println("  - Figma Desktop app running with MCP server enabled")
	fmt.Println("  - File containing the node must be open in Figma")
	fmt.Println("")
	fmt.Println("Example:")
	fmt.Println("  figma-mcp-screenshot 528:304 screenshots/figma-input.png")
	fmt.Println("  figma-mcp-screenshot \"https://figma.com/design/xxx?node-id=528-304\" output.png")
}

func extractNodeIDFromURL(url string) string {
	re := regexp.MustCompile(`node-id=([^&]+)`)
	match := re.FindStringSubmatch(url)
	if match != nil {
		return match[1]
	}
	return ""
}

func captureScreenshot(nodeID, outputPath string) error {
	fmt.Println("Capturing Figma screenshot via MCP...")
	fmt.Printf("  Node ID: %s\n", nodeID)
	fmt.Printf("  Output: %s\n", outputPath)

	client := &http.Client{}
	var sessionID string

	fmt.Println("  Initializing MCP connection...")
	initReq := JSONRPCRequest{
		JSONRPC: "2.0",
		ID:      1,
		Method:  "initialize",
		Params: InitializeParams{
			ProtocolVersion: "2024-11-05",
			Capabilities:    struct{}{},
			ClientInfo: ClientInfo{
				Name:    "figma-mcp-screenshot",
				Version: "1.0.0",
			},
		},
	}

	resp, err := sendRequest(client, initReq, sessionID)
	if err != nil {
		return fmt.Errorf("initialize failed: %v", err)
	}

	if resp.sessionID != "" {
		sessionID = resp.sessionID
		fmt.Printf("  Session ID: %s\n", sessionID[:min(16, len(sessionID))]+"...")
	}

	if resp.response.Error != nil {
		return fmt.Errorf("initialize error: %s", resp.response.Error.Message)
	}

	fmt.Println("  Sending initialized notification...")
	initedReq := JSONRPCRequest{
		JSONRPC: "2.0",
		Method:  "notifications/initialized",
	}
	_, err = sendRequest(client, initedReq, sessionID)
	if err != nil {
		fmt.Printf("  Warning: initialized notification failed: %v\n", err)
	}

	fmt.Println("  Calling get_screenshot tool...")
	toolReq := JSONRPCRequest{
		JSONRPC: "2.0",
		ID:      2,
		Method:  "tools/call",
		Params: ToolCallParams{
			Name: "get_screenshot",
			Arguments: map[string]string{
				"nodeId": nodeID,
			},
		},
	}

	resp, err = sendRequest(client, toolReq, sessionID)
	if err != nil {
		return fmt.Errorf("tools/call failed: %v", err)
	}

	if resp.response.Error != nil {
		return fmt.Errorf("get_screenshot error: %s", resp.response.Error.Message)
	}

	var toolResult ToolResult
	if err := json.Unmarshal(resp.response.Result, &toolResult); err != nil {
		return fmt.Errorf("failed to parse tool result: %v\nRaw: %s", err, string(resp.response.Result))
	}

	var imageData string
	for _, content := range toolResult.Content {
		if content.Type == "image" {
			if content.Data != "" {
				imageData = content.Data
				break
			}
			if content.Source != nil && content.Source.Data != "" {
				imageData = content.Source.Data
				break
			}
		}
	}

	if imageData == "" {
		return fmt.Errorf("no image data in response")
	}

	fmt.Printf("  Image data length: %d bytes\n", len(imageData))

	fmt.Println("  Decoding base64 image...")
	decoded, err := base64.StdEncoding.DecodeString(imageData)
	if err != nil {
		return fmt.Errorf("base64 decode failed: %v", err)
	}

	dir := filepath.Dir(outputPath)
	if dir != "" && dir != "." {
		if err := os.MkdirAll(dir, 0755); err != nil {
			return fmt.Errorf("failed to create directory: %v", err)
		}
	}

	if err := os.WriteFile(outputPath, decoded, 0644); err != nil {
		return fmt.Errorf("failed to write file: %v", err)
	}

	stat, _ := os.Stat(outputPath)
	fmt.Println("")
	fmt.Println("✅ Screenshot captured successfully!")
	fmt.Printf("  File: %s\n", outputPath)
	fmt.Printf("  Size: %.1f KB\n", float64(stat.Size())/1024)

	return nil
}

type mcpResponse struct {
	response  JSONRPCResponse
	sessionID string
}

func sendRequest(client *http.Client, req JSONRPCRequest, sessionID string) (*mcpResponse, error) {
	body, err := json.Marshal(req)
	if err != nil {
		return nil, err
	}

	httpReq, err := http.NewRequest("POST", mcpEndpoint, bytes.NewReader(body))
	if err != nil {
		return nil, err
	}

	httpReq.Header.Set("Content-Type", "application/json")
	httpReq.Header.Set("Accept", "application/json, text/event-stream")
	if sessionID != "" {
		httpReq.Header.Set("Mcp-Session-Id", sessionID)
	}

	resp, err := client.Do(httpReq)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	newSessionID := resp.Header.Get("Mcp-Session-Id")

	if resp.StatusCode == 202 {
		return &mcpResponse{sessionID: newSessionID}, nil
	}

	if resp.StatusCode != 200 {
		bodyBytes, _ := io.ReadAll(resp.Body)
		return nil, fmt.Errorf("HTTP %d: %s", resp.StatusCode, string(bodyBytes))
	}

	contentType := resp.Header.Get("Content-Type")
	bodyBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}

	if strings.Contains(contentType, "text/event-stream") {
		lines := strings.Split(string(bodyBytes), "\n")
		for _, line := range lines {
			if strings.HasPrefix(line, "data: ") {
				jsonData := strings.TrimPrefix(line, "data: ")
				var rpcResp JSONRPCResponse
				if err := json.Unmarshal([]byte(jsonData), &rpcResp); err == nil {
					return &mcpResponse{response: rpcResp, sessionID: newSessionID}, nil
				}
			}
		}
		return nil, fmt.Errorf("no valid JSON-RPC response in SSE stream")
	}

	var rpcResp JSONRPCResponse
	if err := json.Unmarshal(bodyBytes, &rpcResp); err != nil {
		return nil, fmt.Errorf("failed to parse response: %v\nBody: %s", err, string(bodyBytes))
	}

	return &mcpResponse{response: rpcResp, sessionID: newSessionID}, nil
}

func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}
