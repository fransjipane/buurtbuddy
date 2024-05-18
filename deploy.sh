#!/bin/bash

# Pad naar de lokale dist-map
LOCAL_DIST_PATH="C:\Users\remco\Desktop\buurtbuddy\dist"

# Gebruikersnaam en IP-adres van je Plesk-server

# Pad naar de doellocatie op je Plesk-server
REMOTE_DIST_PATH="/path/to/your/plesk/httpdocs"

# SCP-opdracht om de dist-map te uploaden
scp -r "$LOCAL_DIST_PATH" "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIST_PATH"

echo "Deployed 'dist' directory to Plesk server."
