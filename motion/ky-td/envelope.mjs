import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/envelope.mjs";
const DUR = 1000, MO = 235, GIU = 265, SAP = 395;
// Nắp quật từ dựng đứng về đóng kín như vật rơi quanh nếp gấp (góc tăng theo bình phương thời gian) nên chóp nắp không nhảy bậc. Phong bì chỉ bẹp và nẩy sau mốc SAP.
const nap = (cao) => { const f = doc("sy", `85S .93, ${MO}S ${-cao}, ${GIU}L ${-cao}`, DUR), lang = doc("sy", `${SAP}L 1, 470O 1.05, 600S 1`, DUR); return (t) => (t <= GIU ? f(t) : t >= SAP ? lang(t) : (1 - cao) / 2 - ((1 + cao) / 2) * Math.cos(Math.PI * ((t - GIU) / (SAP - GIU)) ** 2)); };
// Mép trên hạ xuống nếp gấp đúng lúc nắp đi qua thế dẹt, và mọc lại theo nắp lúc đóng.
const kin = (f) => (t) => (t >= SAP ? 1 : Math.max(0, Math.min(1, f(t)))), n1 = nap(1.3), n2 = nap(1.5);
const canh = (t) => (t >= SAP ? 0 : doc("ty", `85L 0, 185S 1, 300L 1, ${SAP}G 0`, DUR)(t));
export default {
  y: "Nắp thư bật dựng cao vượt mép trên, rồi quật sập xuống mạnh tới mức phong bì bẹp dí, nẩy bổng khỏi mặt đất ngả nghiêng, rơi phịch lại rồi nằm yên",
  spec: spec(DUR, {
    root: { o: "12 20.6667", ty: `440L 0, 595O -5, 725F 0`, r: `440L 0, 585S -11, 725G 0, 820O 1.2, 920G 0` },
    than: { o: "12 20.6667", sy: `85S .94, ${MO}S 1.03, 330G 1, ${SAP}L 1, 440O .77, 550S 1.04, 640G 1, 725L 1, 780O .88, 865G 1.015, 940G 1`, sx: `85S 1.015, ${MO}S .99, 330G 1, ${SAP}L 1, 440O 1.06, 550S .98, 640G 1, 725L 1, 780O 1.035, 865G 1, 940G 1` },
    napt: { o: "12 6.0533", up: "than", sy: ghi(n2, DUR), sx: `85G 1, 185S 1.015, 300L 1.015, ${SAP}G 1`, ty: ghi((t) => 2.2133 * canh(t), DUR) },
    gapt: { o: "12 6.0533", up: "than", sy: ghi(kin(n2), DUR), ty: ghi((t) => 2.2133 * canh(t), DUR) },
    napd: { o: "12 7", up: "than", sy: ghi(n1, DUR) },
    nap: { o: "12 7.6667", up: "than", sy: ghi(n1, DUR) },
    mep: { o: "12 7.6667", up: "than", ty: ghi((t) => 3.3333 * canh(t), DUR) },
    gap: { o: "12 7.6667", up: "than", sy: ghi(kin(n1), DUR) },
    gapd: { o: "12 7", up: "than", sy: ghi(kin(n1), DUR) },
  }),
  ve: goc.ve,
};
