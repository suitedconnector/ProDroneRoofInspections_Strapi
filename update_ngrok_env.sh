#!/bin/bash

# Fetch the current ngrok public URL
NGROK_URL=$(curl -s http://127.0.0.1:4040/api/tunnels | jq -r '.tunnels[0].public_url')

# Check if we got a URL
if [ -z "$NGROK_URL" ]; then
  echo "Ngrok tunnel not found! Is ngrok running?"
  exit 1
fi

# Write to .env.local
echo "NEXT_PUBLIC_API_URL=$NGROK_URL" > .env.local

echo "Updated .env.local with ngrok URL: $NGROK_URL"

