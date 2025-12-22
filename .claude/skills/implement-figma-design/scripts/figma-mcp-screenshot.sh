#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BIN_DIR="$SCRIPT_DIR/.bin"
GO_SOURCE="$SCRIPT_DIR/figma-mcp-screenshot.go"

OS=$(uname -s | tr '[:upper:]' '[:lower:]')
ARCH=$(uname -m)
case "$ARCH" in
    x86_64) ARCH="amd64" ;;
    aarch64|arm64) ARCH="arm64" ;;
    i386|i686) ARCH="386" ;;
esac

BINARY_NAME="figma-mcp-screenshot-${OS}-${ARCH}"
BINARY_PATH="$BIN_DIR/$BINARY_NAME"

if [ ! -f "$BINARY_PATH" ]; then
    if ! command -v go &> /dev/null; then
        echo "Error: Go is not installed. Please install Go from https://go.dev/dl/"
        exit 1
    fi

    echo "Compiling figma-mcp-screenshot for $OS/$ARCH..."
    mkdir -p "$BIN_DIR"

    cd "$SCRIPT_DIR"
    GOOS=$OS GOARCH=$ARCH go build -o "$BINARY_PATH" "$GO_SOURCE"

    echo "Compiled to: $BINARY_PATH"
    echo ""
fi

exec "$BINARY_PATH" "$@"