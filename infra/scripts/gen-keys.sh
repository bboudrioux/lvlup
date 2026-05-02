#!/usr/bin/env bash
set -euo pipefail

SECRETS_DIR="$(dirname "$0")/../secrets"
mkdir -p "$SECRETS_DIR"

echo "Generating RSA 4096 key pair..."
openssl genrsa -out "$SECRETS_DIR/private.pem" 4096
openssl rsa -in "$SECRETS_DIR/private.pem" -pubout -out "$SECRETS_DIR/public.pem"

PRIVATE_B64=$(base64 -w 0 "$SECRETS_DIR/private.pem")
PUBLIC_B64=$(base64 -w 0 "$SECRETS_DIR/public.pem")

echo ""
echo "Add these to your .env file:"
echo "JWT_PRIVATE_KEY_BASE64=${PRIVATE_B64}"
echo ""
echo "JWT_PUBLIC_KEY_BASE64=${PUBLIC_B64}"
echo ""
echo "Keys also saved to infra/secrets/ (gitignored)."
