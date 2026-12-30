#!/bin/sh
# Takes the pictures of windows in Haiku's interface guidelines, in Knowledge:
#   scripts/knowledge/examples.sh [<page>...]
# It builds examples.cpp in the workbench's guest, which has a compiler, and
# runs it in the screenshots guest, which has Haiku's look. Both must be up.
set -e
cd "$(dirname "$0")"
to=$PWD/../../src/assets/knowledge/hig
shots=$HOME/VMs/sente-screenshots
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
options="-o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o LogLevel=ERROR"
mkdir -p "$to"

scp -q -P 2222 $options examples.cpp baron@127.0.0.1:/tmp/
ssh -p 2222 $options baron@127.0.0.1 '. /boot/system/boot/SetupEnvironment; cd /tmp &&
  g++ -O1 -std=c++17 examples.cpp -o knowledge-examples -lbe -lshared -lcolumnlistview -ltranslation'
scp -q -P 2222 $options baron@127.0.0.1:/tmp/knowledge-examples "$work/"
ssh -p 2222 $options baron@127.0.0.1 'rm /tmp/examples.cpp /tmp/knowledge-examples'
scp -q -P 2251 $options "$work/knowledge-examples" baron@127.0.0.1:/tmp/

python3 -I "$shots/tools/hk.py" move 960 1070
app=application/x-vnd.sente-knowledge-examples
hk() { python3 -I "$shots/tools/hk.py" "$@"; }
for page in ${*:-1 2 3 4 5 6 menu-edit menu-help menu-font menu-ellipsis menu-program menu-file transactions looks cascade modal alerts about icons cursors}; do
  "$shots/tools/ssh.sh" "(/tmp/knowledge-examples $page >/tmp/examples.out 2>&1 &); sleep 1.5; while [ ! -s /tmp/examples.out ]; do sleep 0.2; done; cat /tmp/examples.out" >"$work/$page.list"
  if [ "$page" = icons ]; then
    scp -q -P 2251 $options 'baron@127.0.0.1:/tmp/icon-*.png' "$to/"
    "$shots/tools/ssh.sh" 'rm /tmp/icon-*.png'
    continue
  elif [ "$page" = cursors ]; then
    # There is one pointer: a picture for each cursor.
    while read -r name x y w h; do
      hk move $((x + 20)) $((y + 20)); sleep 0.3; hk shot
      cp "$shots/s.png" "$work/$name.png"; echo "$name $x $y $w $h" >"$work/$name.txt"
    done <"$work/$page.list"
  else
    grep '^click' "$work/$page.list" | while read -r _ x y; do hk click "$x" "$y"; done
    hk move 960 1070; sleep 0.3; hk shot
    cp "$shots/s.png" "$work/$page.png"; cp "$work/$page.list" "$work/$page.txt"
  fi
  hk key esc
  "$shots/tools/ssh.sh" "hey $app quit >/dev/null"
done
"$shots/tools/ssh.sh" 'rm /tmp/knowledge-examples'
node cut.ts "$work" "$to"
