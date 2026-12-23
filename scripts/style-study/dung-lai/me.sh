# dựng nháp hai vòng rồi bản cuối cho nhiều hình: me.sh <tệp danh sách> ; nhật ký nk/me.txt
cd "${HOC:-.}/goc" || exit 1
xargs -a "$1" -P 2 -I{} sh -c 'timeout 300 ${PY:-python3} lam.py {} nhap 2>&1 | grep "^ĐO\|rror" | cut -c1-120 | sed "s/^/nháp /" >> nk/me.txt; timeout 600 ${PY:-python3} lam.py {} cuoi 2>&1 | grep "^ĐO\|rror" | cut -c1-120 | sed "s/^/CUỐI /" >> nk/me.txt'
echo XONG >> nk/me.txt; echo XONG
