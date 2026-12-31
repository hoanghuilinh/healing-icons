import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { VAI, VAIT, VAID, dauMai } from "./user-short-hair-2.mjs";
const THE = "M13 21.6667H16", LO = "M13 18.6667H15.6667A1 1 0 0 1 15.6667 20.6667H13A1 1 0 0 1 13 18.6667Z", TO = "M13 18.6667H16A1 1 0 0 1 16 20.6667H13A1 1 0 0 1 13 18.6667Z";
// Vệt thẻ lúc lướt: ba bản sao đi trước thẻ, cách nhau 24 ms nên luôn liền thành một vệt.
export default {
  y: "Lùi vai lấy đà rồi đưa ngực quẹt thẻ: thẻ tên lướt vụt ngang ngực sang trái kéo thành vệt, dừng thì loé to một cái như máy vừa nhận, đầu đang ngửa ra nảy lên, thẻ trượt về chỗ",
  spec: spec(920, (() => {
    const di = (t, x) => `150G .3, ${t}L .3, ${t + 150}O ${x}, 470L ${x}, ${Math.round(610 + (t - 180) * 0.6)}G .3, 780G 0`, loe = { s: "345L 1, 400P 1.18, 460L 1.18, 560G 1" }, ha = { ty: "150G .2, 185L .2, 330G .5, 480L .5, 700G 0" };
    return {
      dau: { o: "12 14.6667", tx: "150G -.4, 185L -.4, 345O .5, 470L .5, 640G -.2, 790G 0", r: "150G -3, 185L -3, 345O 8, 470L 8, 640G -1.5, 790G 0", ty: "345L 0, 410O -1.1, 480L -1.1, 660G 0" },
      toc: { o: "12 8.6667", up: "dau", r: "185L 0, 300G -9, 420G 3, 520G 0" },
      vai: { o: "12 22.3333", r: "150G 2, 185L 2, 345O -6, 470L -6, 640G 1, 790G 0" }, vait: { o: "12 22.3333", k: "150G -2, 185L -2, 345O 8, 470L 8, 640G -1, 790G 0" },
      dan: { o: "14.5 21.6667", up: "vai", ...ha, tx: di(180, -4.4), ...loe, op: "0L 0, 186L 0, 187L 1, 396L 1, 397L 0" }, dan1: { o: "14.5 21.6667", up: "vai", ...ha, tx: di(204, -4.4), ...loe, op: "0L 0, 186L 0, 187L 1, 396L 1, 397L 0" }, dan2: { o: "14.5 21.6667", up: "vai", ...ha, tx: di(228, -4.4), ...loe, op: "0L 0, 186L 0, 187L 1, 396L 1, 397L 0" }, the: { o: "14.5 21.6667", up: "vai", ...ha, tx: di(252, -4.4), ...loe },
      dant: { o: "14.4 19.6667", up: "vait", tx: di(180, -4.5), ...loe, op: "0L 0, 186L 0, 187L 1, 396L 1, 397L 0" }, dant1: { o: "14.4 19.6667", up: "vait", tx: di(204, -4.5), ...loe, op: "0L 0, 186L 0, 187L 1, 396L 1, 397L 0" }, dant2: { o: "14.4 19.6667", up: "vait", tx: di(228, -4.5), ...loe, op: "0L 0, 186L 0, 187L 1, 396L 1, 397L 0" }, thet: { o: "14.4 19.6667", up: "vait", tx: di(252, -4.5), ...loe },
    };
  })(), { tron: true }),
  ve: {
    outline: dauMai.outline + net("vai", VAI, 2) + net("the", THE, 2) + ["dan", "dan1", "dan2"].map((p) => net(p, THE, 2, AN)).join(""),
    "outline-duo": dauMai["outline-duo"] + net("vai", VAI) + net("the", THE) + ["dan", "dan1", "dan2"].map((p) => net(p, THE, 1, AN)).join(""),
    fill: dauMai.fill + khoet(den("thet", LO) + ["dant", "dant1", "dant2"].map((p) => den(p, LO, AN)).join(""), mang("vait", VAIT, 2), "v"),
    "fill-duo": dauMai["fill-duo"] + mang("vait", VAID, 2, 'opacity=".4"') + mang("thet", TO) + ["dant", "dant1", "dant2"].map((p) => mang(p, TO, 1, AN)).join(""),
  },
};
