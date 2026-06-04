#!/bin/bash
cd "$(dirname "$0")"
echo "=================================================="
echo "      macOS Mail App — Native Email Sender        "
echo "=================================================="
echo "Starting Soya Project Eagle Lifetime VIP Campaign..."
echo "Delay: 5 seconds per email"
echo "Skip:  6 emails (sending from 7th email)"
echo "Limit: 420 emails (sending all remaining)"
echo "=================================================="
python3 scripts/send_via_mac_mail.py --mode send --type vip --delay 5 --limit 420 --skip 6
echo "=================================================="
echo "Delivery process completed!"
echo "Press any key to exit..."
read -n 1 -s
