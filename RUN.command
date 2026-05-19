#!/bin/bash
# ChatBuddy - React + Vite Developer Launcher for macOS
# Double-click to instantly start the development server and launch the Web UI.

# Ensure we operate within the script's home directory
cd "$(dirname "$0")"

clear
echo -e "\033[1;35m"
echo "=========================================================="
echo "          🔮 LAUNCHING CHATBUDDY LOCAL REACT APP 🔮          "
echo "=========================================================="
echo -e "\033[0m"

echo "Checking if Ollama is running..."
if ! curl -s --connect-timeout 2 http://localhost:11434/api/tags > /dev/null; then
    echo -e "\033[1;31m[WARNING] Ollama is not running on your computer!\033[0m"
    echo "Please open Ollama from your Applications folder, then restart this launcher."
    echo "----------------------------------------------------------"
else
    echo -e "\033[1;32m[SUCCESS] Local Ollama Engine detected.\033[0m"
fi

echo "Launching ChatBuddy React Developer Interface..."
# Opens default browser to local port 8000
open "http://localhost:8000"

echo "Starting Vite Dev Server at http://localhost:8000..."
echo "Press [Ctrl + C] in this window to stop the server at any time."
echo "----------------------------------------------------------"

# Execute npm run dev
npm run dev
