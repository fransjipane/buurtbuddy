#!/bin/bash
#zodat ik kan committen
# Locatie van je lokale 'dist' map
LOCAL_DIST_PATH="C:\Users\remco\Desktop\buurtbuddy\dist"

# Doellocatie op je Plesk-server waar je de 'dist' map wilt kopiëren
PLESK_DIST_PATH="/httpdocs"

# Optioneel: Verwijder de bestaande 'dist' map op je Plesk-server voordat je de nieuwe kopieert
# Dit is handig als je ervoor wilt zorgen dat je altijd de nieuwste versie van je 'dist' map hebt
rm -rf "$PLESK_DIST_PATH"

# Kopieer de 'dist' map van je lokale machine naar je Plesk-server
cp -r "$LOCAL_DIST_PATH" "$PLESK_DIST_PATH"

# Geef eventuele feedback
echo "Deployed 'dist' directory to Plesk server."

chmod +x ./deploy.sh