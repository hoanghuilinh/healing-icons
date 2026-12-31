/* eslint-disable @typescript-eslint/no-require-imports */
// Đo bản tự do ra ngoài khung bao xa: 5 px mỗi đơn vị, mỗi 16 ms, đủ 4 style, một ảnh mỗi icon; quá 4 đơn vị là lỗi (Linh chốt 31/12/2026).
// node --no-warnings scripts/motion-vat/tran.cjs <tên,tên | tat-ca>. In mỗi icon một dòng: xa nhất, phía nào, style, lúc nào.
const { chromium } = require("playwright"), sharp = require("sharp"), fs = require("fs"), http = require("http"), nm = require("module");
const R = require("path").resolve(__dirname, "../.."), P = 5, LE = 8, C = (24 + 2 * LE) * P, W = 20, TOI_DA = 4, PHIA = ["trái", "trên", "phải", "dưới"];
(async () => {
  const js = (f) => nm.stripTypeScriptTypes(fs.readFileSync(`${R}/src/lib/${f}.ts`, "utf8")).replace(/from "\.\/([a-z-]+)(\.ts)?"/g, 'from "./$1.js"').replace(/import SPRINGS from .*;/, "const SPRINGS={};");
  const sv = http.createServer((q, r) => { const m = /\/(motion-[a-z]+)\.js/.exec(q.url); r.setHeader("content-type", m ? "text/javascript" : "text/html"); r.end(m ? js(m[1]) : '<!doctype html><body style="margin:0">'); });
  await new Promise((d) => sv.listen(0, d));
  const b = await chromium.launch();
  const N = process.argv[2] === "tat-ca" ? fs.readdirSync(`${R}/motion/ky-td`).filter((f) => /^[^_].*\.mjs$/.test(f)).map((f) => f.slice(0, -4)) : process.argv[2].split(",");
  let xau = 0;
  await Promise.all([0, 1].map(async () => {
    for (let n; (n = N.shift()); ) {
      const K = (await import(`${R}/motion/ky-td/${n}.mjs`)).default, F = Math.ceil(K.spec.dur / 16), ST = Object.keys(K.ve);
      const p = await b.newPage({ viewport: { width: W * C, height: Math.ceil((F * ST.length) / W) * C } });
      p.setDefaultTimeout(90000);
      await p.goto(`http://localhost:${sv.address().port}/`);
      await p.evaluate(async ({ ve, spec, F, W, C, P, LE }) => {
        const m = await import("/motion-runtime.js"); let c = 0;
        document.body.innerHTML = "<style>div{position:absolute;overflow:hidden}svg{position:absolute;overflow:visible;display:block}</style>";
        for (const s in ve) for (let i = 0; i < F; i++, c++) {
          const d = document.createElement("div"); d.style.cssText = `left:${(c % W) * C}px;top:${((c / W) | 0) * C}px;width:${C}px;height:${C}px`;
          d.innerHTML = `<svg style="left:${LE * P}px;top:${LE * P}px" width="${24 * P}" height="${24 * P}" viewBox="0 0 24 24" fill="none">${ve[s].replaceAll("ID", "q" + c)}</svg>`; document.body.append(d);
          m.playKeyframes(d.firstChild, spec); d.getAnimations({ subtree: true }).forEach((x) => { x.pause(); x.currentTime = i * 16; });
        }
      }, { ve: K.ve, spec: K.spec, F, W, C, P, LE });
      const { data: D, info: I } = await sharp(await p.screenshot()).greyscale().raw().toBuffer({ resolveWithObject: true });
      let w = 0, o = "";
      for (let c = 0; c < F * ST.length; c++) { const X = (c % W) * C, Y = ((c / W) | 0) * C;
        for (let y = 0; y < C; y++) for (let x = 0; x < C; x++) { const e = [LE * P - x, LE * P - y, x - (LE + 24) * P + 1, y - (LE + 24) * P + 1], q = Math.max(...e); if (q > w && D[(Y + y) * I.width + X + x] < 190) { w = q; o = `${PHIA[e.indexOf(q)]}, ${ST[(c / F) | 0]}, ${(c % F) * 16} ms`; } } }
      const xa = w / P; if (xa > TOI_DA) xau++;
      console.log(`${xa > TOI_DA ? "QUÁ " : ""}${n} ${xa.toFixed(1)}${o && ` (${o})`}`); await p.close();
    }
  }));
  await b.close(); sv.close(); console.log(xau ? `${xau} icon quá ${TOI_DA} đơn vị` : "đạt"); process.exitCode = xau ? 1 : 0;
})();
