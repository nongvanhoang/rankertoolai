#!/bin/bash
# Builds vertical 1080x1920 Shorts from BillingNow's own marketing videos (permission: affiliate update
# email 26/11/2026 "use the materials that best fit your audience and promotional channels").
# Vendor end card (their email/phone) is cut; a RankerToolAI end card is appended.
# Facts on screen come only from review/billing-now: $9.99/mo, unlimited clients & users, 3-day trial no card.
set -e
cd "$(dirname "$0")"
OUT=/c/Users/Admin/Videos/RankerToolAI_reels
mkdir -p $OUT tmp
F="C\\:/Windows/Fonts/arialbd.ttf"
FR="C\\:/Windows/Fonts/arial.ttf"
BG=0x0b1424
LOGO=../reel_tools/logo_rta_lockup.png

txt() { printf '%s' "$2" > "tmp/$1.txt"; }   # text via files: no escaping problems

endcard() {  # 3s RankerToolAI end card, silent
  txt e1 "Billing Now review"
  txt e2 "rankertoolai.com/review/billing-now"
  txt e3 "\$9.99/mo · 3-day free trial, no card"
  txt e4 "#ad · affiliate link"
  ffmpeg -v error -y -f lavfi -i "color=c=$BG:s=1080x1920:r=30:d=3" -i $LOGO -f lavfi -i "anullsrc=r=44100:cl=stereo" -filter_complex \
"[1]scale=640:-1[l];[0][l]overlay=(W-w)/2:560,\
drawtext=fontfile='$F':textfile=tmp/e1.txt:fontsize=72:fontcolor=white:x=(w-tw)/2:y=820,\
drawtext=fontfile='$F':textfile=tmp/e2.txt:fontsize=46:fontcolor=0x4ade80:x=(w-tw)/2:y=930,\
drawtext=fontfile='$FR':textfile=tmp/e3.txt:fontsize=42:fontcolor=0xe2e8f0:x=(w-tw)/2:y=1010,\
drawtext=fontfile='$FR':textfile=tmp/e4.txt:fontsize=32:fontcolor=0x94a3b8:x=(w-tw)/2:y=1090,format=yuv420p[v]" \
    -map "[v]" -map 2 -t 3 -c:v libx264 -preset medium -crf 20 -c:a aac -ar 44100 -ac 2 tmp/endcard.mp4
}

square() {  # $1 src  $2 cut-at seconds  $3 out name  $4 hook
  txt h "$4"
  txt b1 "Billing Now · \$9.99/mo"
  txt b2 "Unlimited clients & users · 3-day free trial"
  txt b3 "#ad"
  ffmpeg -v error -y -t $2 -i raw/$1.mp4 -f lavfi -i "color=c=$BG:s=1080x1920:r=30" -filter_complex \
"[0:v]scale=1000:1000,fps=30[sq];[1][sq]overlay=40:330:shortest=1,\
drawtext=fontfile='$F':textfile=tmp/h.txt:fontsize=60:fontcolor=white:x=(w-tw)/2:y=262,\
drawtext=fontfile='$F':textfile=tmp/b1.txt:fontsize=58:fontcolor=white:x=(w-tw)/2:y=1352,\
drawtext=fontfile='$FR':textfile=tmp/b2.txt:fontsize=38:fontcolor=0x4ade80:x=(w-tw)/2:y=1424,\
drawtext=fontfile='$FR':textfile=tmp/b3.txt:fontsize=28:fontcolor=0x94a3b8:x=(w-tw)/2:y=1474,format=yuv420p[v];\
[0:a]afade=t=out:st=$(awk "BEGIN{print $2-0.6}"):d=0.6,aresample=44100[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 20 -c:a aac -ac 2 tmp/body.mp4
  join "$3"
}

vertical() {  # $1 src  $2 out name (already 1080x1920, keep as is)
  ffmpeg -v error -y -i raw/$1.mp4 -vf "scale=1080:1920,fps=30,format=yuv420p" -af "afade=t=out:st=21.7:d=0.6,aresample=44100" \
    -c:v libx264 -preset medium -crf 20 -c:a aac -ac 2 tmp/body.mp4
  join "$2"
}

join() {
  printf "file 'body.mp4'\nfile 'endcard.mp4'\n" > tmp/list.txt
  ffmpeg -v error -y -f concat -safe 0 -i tmp/list.txt -c:v libx264 -preset medium -crf 20 -c:a aac -ac 2 -movflags +faststart "$OUT/$1.mp4"
  echo "built $1 $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/$1.mp4")s"
}

endcard
vertical invoicing-wasting-time      billingnow_chat_reel_v1
square   get-paid-faster-billingnow 21.5 billingnow_paid_reel_v1    "Still chasing unpaid invoices?"
square   automate-billing-with-ai   30.5 billingnow_bill_reel_v1    "Upload a bill. AI fills it in."
square   create-invoice-in-seconds  36.5 billingnow_invoice_reel_v1 "A clean invoice in seconds"
