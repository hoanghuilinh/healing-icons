// Trang duyệt: tải dữ liệu theo từng khúc 25 icon, chỉ khúc đang cần. Kết quả lưu ở db, mỗi icon một tài liệu danh-gia/<tên>: { kq: "dat" | "sua", ghi }.
import { playKeyframes } from "./motion-runtime.js";
const $ = (q, g = document) => g.querySelector(q), $$ = (q, g = document) => [...g.querySelectorAll(q)];
const chon = (n) => $(`input[name=${n}]:checked`).value;
const nho = { doc: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, ghi: (k, v) => { try { localStorage.setItem(k, v); } catch { /* trình duyệt chặn thì thôi */ } } };
const muc = await (await fetch("muc.json")).json(), noi = new Map(), khuc = new Map(), kq = new Map(), the = new Map(), dang = new WeakSet();
muc.forEach((m) => m.icons.forEach((n, i) => noi.set(n, { m, f: m.file[Math.floor(i / m.moi)] })));
const taiKhuc = (f) => { if (!khuc.has(f)) khuc.set(f, fetch(f).then((r) => r.json()).then((a) => new Map(a.map((x) => [x.n, x]))).catch((e) => { khuc.delete(f); throw e; })); return khuc.get(f); };
// Thanh tiến độ: đậm là icon đủ hai bản, nhạt là icon mới có bản trong khung, so với cả bộ; kèm số icon đã được bấm Đạt hoặc Cần sửa.
const so = (n) => n.toLocaleString("vi-VN"), tong = +$("#tien-do").dataset.tong, lam = muc.reduce((t, m) => t + m.du, 0), mot = noi.size - lam, thanh = $("#tien-do [role=progressbar]");
$("#td-lam").textContent = `Đủ hai bản: ${so(lam)} / ${so(tong)} icon (${Math.floor((lam / tong) * 100)}%)`;
if (mot) $("#td-mot").textContent = `· ${so(mot)} icon mới có bản trong khung`;
thanh.setAttribute("aria-valuemax", tong); thanh.setAttribute("aria-valuenow", lam); thanh.firstElementChild.style.width = (lam / tong) * 100 + "%"; thanh.lastElementChild.style.width = (mot / tong) * 100 + "%";
let db = null, luot = 0, soMatNa = 0;

$("#dot").append(...muc.map((m) => new Option(`${m.ten}: ${m.noi || `${m.icons.length} icon`}`, m.id)));
if (muc.some((m) => m.id === nho.doc("dot"))) $("#dot").value = nho.doc("dot");

const veSvg = (s, x) => { const st = chon("st"); s.innerHTML = (x[s.dataset.b]?.ve?.[st] ?? x.ve[st]).replaceAll("ID", "k" + soMatNa++); };
const chay = (s) => { if (!s._x) return; playKeyframes(s, s._x[s.dataset.b].spec); s.getAnimations({ subtree: true }).forEach((a) => { a.playbackRate = +chon("td"); }); };
const bao = (t) => { $("#loi").hidden = !t; $("#loi-chu").textContent = t; };

function o(x, b, ten) {
  const d = document.createElement("div"); d.className = "flex flex-col gap-2 min-w-0";
  const h = document.createElement("h3"); h.className = "text-sm font-medium"; h.textContent = ten; d.append(h);
  if (!x[b]) { const p = document.createElement("p"); p.className = "text-sm text-muted-foreground"; p.textContent = "Chưa làm bản này."; d.append(p); return d; }
  const nut = document.createElement("button"); nut.type = "button"; nut.className = `san ${b}`; nut.setAttribute("aria-label", `Chạy ${x.n}, ${ten.toLowerCase()}`);
  const svg = (c) => `<svg viewBox="0 0 24 24" fill="none" class="${c}" data-b="${b}" aria-hidden="true"></svg>`;
  nut.innerHTML = `<span class="khung"></span>${b === "td" ? `<span class="khung ngoai"></span>` : ""}${svg("to")}${svg("nho")}<span class="that" aria-hidden="true"><span>${svg("")}</span><span>${svg("")}Xem thêm</span></span>`;
  $$("svg", nut).forEach((s) => { s._x = x; veSvg(s, x); });
  nut.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && $$("svg", nut).forEach(chay));
  nut.addEventListener("click", () => $$("svg", nut).forEach(chay));
  const p = document.createElement("p"); p.className = "text-sm text-muted-foreground"; p.textContent = x[b].y + "."; d.append(nut, p); return d;
}
// Một lần ghi mỗi lúc cho mỗi icon; đổi tiếp trong lúc đang ghi thì ghi lại bản mới nhất.
const cho = new Map(), dangGhi = new Set();
async function luu(n) {
  if (dangGhi.has(n)) return;
  dangGhi.add(n);
  try { while (cho.has(n)) { const v = cho.get(n); await db.doc("danh-gia/" + n).set(v); if (cho.get(n) === v) cho.delete(n); } bao(""); }
  catch (e) { bao(`Lựa chọn cho ${n} chưa được lưu (${e?.code ?? "lỗi"}). Bấm lại sau ít phút.`); }
  dangGhi.delete(n);
}
function dat(n, v) { kq.set(n, v); cho.set(n, v); luu(n); capNhat(n); dem(); }
function theCua(x) {
  if (the.has(x.n)) return the.get(x.n);
  const a = $("#mau").content.firstElementChild.cloneNode(true), chu = $("textarea", a);
  $("h2", a).textContent = x.n; $("p", a).textContent = noi.get(x.n).m.ten; $("section", a).append(o(x, "ky", "Trong khung"), o(x, "td", "Tự do"));
  chu.id = "ghi-" + x.n; chu.setAttribute("aria-label", "Ghi chú cho " + x.n);
  $$("input", a).forEach((r) => { r.name = "kq-" + x.n; r.id = `kq-${x.n}-${r.value}`; r.disabled = !db; r.addEventListener("change", () => dat(x.n, { kq: r.value, ghi: chu.value.trim() })); });
  let hen; const xong = () => { clearTimeout(hen); const c = kq.get(x.n); if (c && c.ghi !== chu.value.trim()) dat(x.n, { kq: c.kq, ghi: chu.value.trim() }); };
  chu.addEventListener("input", () => { clearTimeout(hen); hen = setTimeout(xong, 700); }); chu.addEventListener("blur", xong);
  the.set(x.n, a); capNhat(x.n); xem.observe(a); return a;
}
function capNhat(n) {
  const a = the.get(n), v = kq.get(n); if (!a) return;
  $$("input", a).forEach((r) => { r.checked = r.value === v?.kq; r.disabled = !db; });
  const chu = $("textarea", a); chu.hidden = v?.kq !== "sua"; if (document.activeElement !== chu) chu.value = v?.ghi ?? "";
}
const hop = (n) => { const l = chon("loc"), v = kq.get(n)?.kq; return !l || (l === "chua" ? !v : v === l); };
function danhSach() { const t = $("#tim").value.trim().toLowerCase().replace(/\s+/g, "-"); return t ? [...noi.keys()].filter((n) => n.includes(t)).slice(0, 60) : muc.find((m) => m.id === $("#dot").value).icons; }
function dem() { const l = danhSach(), c = (k) => l.filter((n) => kq.get(n)?.kq === k).length, d = c("dat"), s = c("sua"); $("#dem").textContent = `${l.length} icon: ${d} đạt, ${s} cần sửa, ${l.length - d - s} chưa xem`;
  $("#td-duyet").textContent = `Bạn đã xem ${so([...kq.keys()].filter((n) => noi.has(n)).length)} icon`; }
async function hien() {
  const nay = ++luot, l = danhSach().filter(hop); dem(); $("#trong").hidden = l.length > 0; $("#ds").replaceChildren();
  for (const f of new Set(l.map((n) => noi.get(n).f))) {
    let d; try { d = await taiKhuc(f); } catch { bao("Không tải được một phần danh sách. Kiểm tra mạng rồi chọn lại đợt."); return; }
    if (nay !== luot) return;
    $("#ds").append(...l.filter((n) => noi.get(n).f === f).map((n) => { const a = theCua(d.get(n)); if (a._st !== chon("st")) $$("svg[data-b]", a).forEach((s) => veSvg(s, s._x)); a._st = chon("st"); return a; }));
  }
  document.body.dataset.ok = "";
}
// Cuộn tới thì chạy một lượt, hai bản cùng lúc để dễ so.
const xem = new IntersectionObserver((ds) => ds.forEach((d) => { d.target._thay = d.isIntersecting; if (d.isIntersecting && !dang.has(d.target)) { dang.add(d.target); setTimeout(() => $$("svg[data-b]", d.target).forEach(chay), 250); } }), { threshold: 0.4 });
$("#dot").addEventListener("change", () => { nho.ghi("dot", $("#dot").value); $("#tim").value = ""; hien(); });
let henTim; $("#tim").addEventListener("input", () => { clearTimeout(henTim); henTim = setTimeout(hien, 200); });
$$("input[name=loc],input[name=st]").forEach((r) => r.addEventListener("change", hien));
$("#that").checked = nho.doc("that") === "1"; const doiThat = () => { document.body.classList.toggle("xem-that", $("#that").checked); nho.ghi("that", $("#that").checked ? "1" : ""); };
$("#that").addEventListener("change", () => { doiThat(); $("#het").click(); }); doiThat();
$("#het").addEventListener("click", () => $$(".the").filter((a) => a._thay).forEach((a) => $$("svg[data-b]", a).forEach(chay)));
hien();

db = (await window.claude?.use?.("db")) ?? null;
if (!db) bao("Trang này chưa nối được chỗ lưu, nên chưa bấm duyệt được. Mở lại trang khi đã đăng nhập.");
else {
  const hen = setTimeout(() => bao("Chưa đọc được các lựa chọn đã lưu, có thể do mạng chậm."), 10000);
  $$(".the input").forEach((r) => { r.disabled = false; });
  let dau = true;
  db.collection("danh-gia").onSnapshot((s) => {
    if (!s.metadata.fromCache) { clearTimeout(hen); if (dau) bao(""); }
    s.docChanges().forEach((c) => { const n = c.doc.id; if (cho.has(n)) return; if (c.type === "removed") kq.delete(n); else kq.set(n, c.doc.data()); capNhat(n); });
    dem(); if (dau && chon("loc")) hien(); if (!s.metadata.fromCache) dau = false;
  }, (e) => { clearTimeout(hen); bao(`Mất kết nối với chỗ lưu (${e.code}). Tải lại trang để thử lại.`); });
}
