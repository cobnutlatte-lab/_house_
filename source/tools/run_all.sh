#!/bin/sh
# 전체 시험. 하나라도 FAIL이면 끝에 적힌다.
B=${1:-/home/user/beta/index.html}
for f in tools/test.js tools/t_child.js tools/t_shell.js tools/t_docs.js tools/t_dlg.js tools/t_art.js tools/t_snd.js tools/t_pz.js play/t_more.js play/t_kid.js play/t_ui.js play/t_moth.js play/p_all.js play/t_outro.js play/p_natural.js play/t_stairs.js play/t_names.js play/t_case.js play/t_save.js play/audit.js play/audit_text.js; do
 r=$(node $f $B 2>&1); n=$(echo "$r" | grep -c 'FAIL\|Error\|FINDINGS'); [ "$n" != 0 ] && { echo "== $f"; echo "$r" | grep 'FAIL\|Error\|FINDINGS\|^  ' | head -8; }
done
GOOD=1 node play/p_natural.js $B | tail -1
node play/fuzz_tap.js 1500 $B 2 | tail -1
