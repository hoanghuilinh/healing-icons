/* eslint-disable @typescript-eslint/no-require-imports */
// Thử trang duyệt với kho lưu giả: node scripts/motion-compare/duyet-thu.cjs <thư mục trang> <thư mục ảnh>
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), [D, A] = process.argv.slice(2);
const s = http.createServer((q, r) => { const f = D + (q.url === "/" ? "/index.html" : q.url.split("?")[0]); if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader("content-type", f.endsWith("js") ? "text/javascript" : f.endsWith("json") ? "application/json" : "text/html"); r.end(fs.readFileSync(f)); });
const gia = () => { const d = new Map([["bell", { kq: "dat", ghi: "" }]]); let cb; window.kho = d; const snap = (l) => ({ metadata: { fromCache: false }, docChanges: () => l.map(([id, v]) => ({ type: "modified", doc: { id, data: () => v } })) });
  window.claude = { use: async () => ({ doc: (p) => ({ set: async (v) => { await new Promise((k) => setTimeout(k, 80)); d.set(p.split("/")[1], v); cb?.(snap([[p.split("/")[1], v]])); } }), collection: () => ({ onSnapshot: (f) => { cb = f; setTimeout(() => f(snap([...d])), 100); } }) }) }; };
s.listen(0, async () => {
  const b = await chromium.launch();
  for (const [w, t] of [[1280, "light"], [375, "dark"], [1280, "dark"], [375, "light"]]) {
    const c = await b.newContext({ viewport: { width: w, height: 900 } }), p = await c.newPage(), tai = [];
    p.on("console", (m) => ["error", "warning"].includes(m.type()) && console.log(w, m.text().slice(0, 160)));
    p.on("pageerror", (e) => console.log("ERR", e.message)); p.on("requestfailed", (r) => console.log("hỏng", r.url().slice(0, 90)));
    p.on("response", (r) => /du-lieu/.test(r.url()) && tai.push(r.url().split("/").pop()));
    if (t === "light" || w === 375) await p.addInitScript(gia);
    await p.goto(`http://localhost:${s.address().port}/`); await p.evaluate((t) => (document.documentElement.dataset.theme = t), t);
    await p.waitForSelector("body[data-ok]"); await p.waitForTimeout(700); await p.screenshot({ path: `${A}/d${w}${t}.png` });
    const noi = () => p.evaluate(() => [document.documentElement.scrollWidth, document.querySelector("#dem").textContent, document.querySelectorAll(".the").length, document.querySelector("#loi").hidden].join(" | "));
    console.log(w, t, await noi(), tai.join());
    if (await p.evaluate(() => !window.kho)) { await c.close(); continue; }
    const [m, n] = JSON.parse(fs.readFileSync(D + "/muc.json", "utf8"))[0].icons;
    await p.click(`label:has(#kq-${m}-sua)`); await p.fill(`#ghi-${m}`, "Bản tự do nhanh quá"); await p.waitForTimeout(1100);
    await p.click(`label:has(#kq-${n}-dat)`); await p.click('label:has(#st-3)'); await p.waitForTimeout(500);
    console.log(await p.evaluate(() => JSON.stringify([...window.kho])), await noi());
    await p.locator(`#kq-${m}-sua`).scrollIntoViewIfNeeded(); await p.screenshot({ path: `${A}/e${w}${t}.png` });
    await p.click('label:has(#loc-2)'); await p.waitForTimeout(200); console.log("sửa:", await noi());
    await p.click('label:has(#loc-0)'); await p.fill("#tim", "bell"); await p.waitForTimeout(900); console.log("tìm bell:", await noi(), await p.evaluate(() => document.querySelector("#kq-bell-dat")?.checked));
    await p.click("label:has(#that)"); await p.waitForTimeout(300); console.log("thử trong nút:", await noi(), await p.evaluate(() => [...document.querySelectorAll(".the")][0].querySelectorAll(".that svg").length + " icon, nút cao " + document.querySelector(".that>span").offsetHeight)); await p.screenshot({ path: `${A}/f${w}${t}.png` }); await p.click("label:has(#that)");
    await p.fill("#tim", "zzzz"); await p.waitForTimeout(400); console.log("rỗng:", await p.evaluate(() => document.querySelector("#trong").hidden));
    await p.selectOption("#dot", "dau"); await p.waitForTimeout(700); console.log("35 đầu:", await noi(), tai.join()); await c.close();
  }
  await b.close(); s.close();
});
