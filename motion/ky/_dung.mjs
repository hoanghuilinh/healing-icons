// Dụng cụ cho icon làm kỹ (motion/ky/<tên>.mjs): mỗi icon tự viết hình chuyển động và mốc thời gian (ms).
// t("150O .8, 330G .84"): tới giá trị .8 ở 150 ms bằng đường cong O. Tự bắt đầu và kết thúc ở dáng nghỉ.
const CONG = { O: "0.23,1,0.32,1", G: "0.45,0,0.2,1", F: "0.55,0,1,0.45", P: "0.34,1.56,0.64,1", S: "0.37,0,0.63,1", L: null };
export const track = (key, s, dur) => {
  const rest = /^s/.test(key) ? 1 : 0;
  const p = s.split(",").map((x) => { const m = /^\s*([\d.]+)([OGFPSL]?)\s+(-?[\d.]+)\s*$/.exec(x); if (!m) throw Error(`mốc "${x}" sai`); return [+m[1], +m[3], m[2] || "G"]; });
  if (p[0][0] > 0) p.unshift([0, rest, "G"]);
  if (p.at(-1)[0] < dur) p.push([dur, p.at(-1)[1], "L"]);
  const doiMoc = [];
  // Đổi giữa hình nghỉ và hình động trong 1 ms: phần sắp ẩn ở lại thêm 1 ms (sát cuối lượt thì phần sắp hiện tới sớm 1 ms), để không có khung nào cả hai cùng mờ.
  if (key === "op") p.forEach(([t0, v0], i) => {
    const b = p[i + 1];
    if (!b || v0 === b[1] || b[0] - t0 > 1) return;
    const het = b[0] + 1 > dur, doi = v0 > b[1] ? (het ? 0 : 1) : het ? -1 : 0;
    if (doi) doiMoc.push([i, doi]);
  });
  for (const [i, d] of doiMoc.reverse()) {
    const v = p[i][1];
    p[i][0] += d; p[i + 1][0] += d;
    if (i === 0) p.unshift([0, v, "L"]);
  }
  return p.map(([t, v], i) => [t, v, i < p.length - 1 ? CONG[p[i + 1][2]] : null]);
};
/** bp: { tên: { o: "x y", up?: "tên", r: "...", sy: "..." } }; root viết như một bộ phận. them: { tron: true } khi hình ghép từ nhiều mảnh hay đổi bộ phận giữa chừng (rê chuột lại thì chạy nốt lượt). */
export const spec = (dur, { root, ...bp }, them = {}) => {
  const f = ({ o, up, deu, ...k }) => ({ o: `vb ${o}`, ...(deu ? { deu: `${deu}` } : {}), ...(up ? { up } : {}), ...Object.fromEntries(Object.entries(k).map(([a, s]) => [a, track(a, s, dur)])) });
  return { dur, kind: "ky", ...them, ...(root ? { root: f(root) } : {}), parts: Object.fromEntries(Object.entries(bp).map(([n, p]) => [n, f(p)])) };
};
const NET = 'fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"';
const m2 = (c) => (c === 2 ? 'data-color="color-2" ' : "");
/** Nét, màu 1 hoặc 2. */
export const net = (part, d, c = 1, them = "") => `<path ${m2(c)}data-part="${part}" ${NET} ${c === 2 ? 'style="stroke:var(--hi-c2,currentColor)"' : 'stroke="currentColor"'} d="${d}" ${them}/>`;
/** Mảng tô. */
export const mang = (part, d, c = 1, them = "") => `<path ${m2(c)}data-part="${part}" ${c === 2 ? 'style="fill:var(--hi-c2,currentColor)"' : 'fill="currentColor"'} d="${d}" ${them}/>`;
/** Các mảng mờ chung một lớp: chồng mép lên nhau không bị sậm. */
export const mo = (op, ...k) => `<g data-lop="" opacity="${op}">${k.join("")}</g>`;
/** Khoét: phần trong lo biến mất khỏi hình. ID là chỗ giữ, nơi vẽ thay bằng tên riêng. */
export const khoet = (lo, hinh, id = "") => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path fill="#fff" d="M-54-54h132v132h-132z"/>${lo}</mask><g data-lop="" mask="url(#ID${id})">${hinh}</g>`;
export const den = (part, d, them = "") => `<path data-part="${part}" fill="#000" d="${d}" ${them}/>`;
/** Chi tiết chỉ hiện lúc động. */
export const AN = 'data-an="" opacity="0"';
