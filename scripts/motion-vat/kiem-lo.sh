#!/bin/bash
# Chạy motion:ky lần lượt cho nhiều icon, mỗi icon một trình duyệt, nhiều luồng; in icon không đạt.
#   scripts/motion-vat/kiem-lo.sh <file danh sách, mỗi dòng một tên> <thư mục ảnh, tuyệt đối> [số luồng, mặc định 3]
# Khoảng 7 icon mỗi phút với 3 luồng: chạy nền khi danh sách dài. Icon lỗi vì hết giờ hay trình duyệt sập (globe-*, feather-*) thì chạy lại một mình.
cd "$(dirname "$0")/../.." && mkdir -p "$2" && : > "$2/ket-qua.txt"
export RA="$2"
xargs -a "$1" -P "${3:-3}" -I{} bash -c 'r=$(timeout 400 npm run -s motion:ky -- "$1" "$RA/$1" 2>&1 | tail -4 | tr "\n" "|"); echo "$1 $r" >> "$RA/ket-qua.txt"' _ {}
echo "$(wc -l < "$2/ket-qua.txt") icon đã chạy, không đạt:"; grep -v " đạt|" "$2/ket-qua.txt" || echo "không có"
