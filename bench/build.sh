#!/bin/sh
set -eu

DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
ARCH="$(uname -m)"

case "$ARCH" in
  x86_64|amd64)
    ASM_SRC="$DIR/wc_asm.s"
    ;;
  aarch64|arm64)
    ASM_SRC="$DIR/wc_asm_aarch64.s"
    ;;
  *)
    echo "Unsupported architecture for assembly benchmark: $ARCH" >&2
    exit 1
    ;;
esac

as "$ASM_SRC" -o "$DIR/wc_asm.o"
ld "$DIR/wc_asm.o" -o "$DIR/wc_asm"
rm -f "$DIR/wc_asm.o"

gcc -O2 "$DIR/wc_c.c" -o "$DIR/wc_c"

python3 "$DIR/generate_data.py"
chmod +x "$DIR/wc_asm" "$DIR/wc_c"
echo "Built bench/wc_asm ($ARCH), bench/wc_c, and sample datasets."
