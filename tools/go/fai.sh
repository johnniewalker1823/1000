#!/bin/sh
# Compila il motore di Go e lo mette in js/gowasm.js (testo, così sta con gli altri file e funziona senza rete)
cd "$(dirname "$0")" && clang --target=wasm32 -O3 -msimd128 -mbulk-memory -fno-builtin -nostdlib -Wl,--no-entry -Wl,-z,stack-size=1048576 -Wl,--strip-all -o /tmp/go.wasm go.c && printf "// Generato da tools/go/fai.sh: non modificare a mano.\nexport default '%s';\n" "$(base64 -w0 /tmp/go.wasm)" > ../../js/gowasm.js && ls -la /tmp/go.wasm
