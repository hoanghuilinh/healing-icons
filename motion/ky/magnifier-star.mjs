import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { vanhHo, CAN, CAND, NEN, MAT } from "./magnifier-check.mjs";
const SAO = "M5.5 8.843L6.582 11.034L9 11.386L7.25 13.091L7.66299 15.5L5.5 14.363L3.33701 15.5L3.75 13.091L2 11.386L4.418 11.034L5.5 8.843Z";
const SAOT = "M9.107 10.644L7.08 10.349L6.173 8.511C5.919 7.999 5.081 7.999 4.827 8.511L3.92 10.349L1.893 10.644A.749 .749 0 0 0 1.477 11.923L2.945 13.353L2.598 15.373A.75 .75 0 0 0 3.686 16.164L5.5 15.21L7.314 16.164A.74 .74 0 0 0 8.103 16.107A.75 .75 0 0 0 8.402 15.373L8.055 13.353L9.523 11.923A.749 .749 0 0 0 9.107 10.644Z";
// Nền Outline Duo lúc nghỉ là mảng gốc; lúc động là mặt kính tròn có khoảng hở đi theo sao.
const NGHI = "M7.75 2.25C10.7875 2.25 13.25 4.7125 13.25 7.75C13.25 10.2333 10.7949 11.7255 10.9728 11.321C11.076 11.0863 11.2003 10.9101 11.085 10.541C10.8388 9.75363 10.2079 9.34771 9.48242 9.18848L8.0752 8.97754L7.44141 7.70605C7.06641 7.06559 6.3986 6.65105 5.65918 6.59863L5.5 6.59277C4.75204 6.59289 4.05871 6.96413 3.64258 7.57227L2.84906 8.79408C2.74761 8.37644 2.25 8.19883 2.25 7.75C2.25 4.7125 4.7125 2.25 7.75 2.25Z";
const DUR = 900, VIENHO = 'stroke="#000" stroke-width="3" stroke-linejoin="round"', HO = den("sao", SAOT, VIENHO);
// Vành khép lại ôm lấy sao, sao rơi ra thì bung mở; đầu phía cán không bao giờ rời cán.
const MO1 = "50L 0, 160O 12, 218L 12, 355S -70, 395L -70, 520S 24, 550L 24, 710G -3, 820G 0", MO2 = "218L 0, 355S -67, 395L -67, 505S 0", V = vanhHo(DUR, "vanh", 174.12, 405, MO1, MO2);
const QUAY = "165L 0, 550S 73, 650O 73, 770G 72", KINH = { o: "11.64 11.64" };
// Outline Duo: nền chỉ có ở phía trong dây cung nối hai đầu vành, dây cung chạy theo hai đầu vành.
const [d1, d2] = [track("r", MO1, DUR), track("r", MO2, DUR)], DO = Math.PI / 180, day = (t) => { const a = 174.12 + tai(d1, t), b = 45 - tai(d2, t); return [(a + b) / 2, a > b ? 5.5 * Math.cos(((a - b) / 2) * DO) : 8]; }, [M0, K0] = day(0);
const theoDay = () => khung(DUR, "7.75 7.75", "kinh", (t) => { const [m, k] = day(t); return { r: m - M0, tx: (k - K0) * Math.cos(m * DO), ty: (k - K0) * Math.sin(m * DO) }; });
const nuaMat = (k) => { const [c, s] = [Math.cos(M0 * DO), Math.sin(M0 * DO)], p = (n, v) => `${(7.75 + n * c - v * s).toFixed(3)} ${(7.75 + n * s + v * c).toFixed(3)}`; return `M${p(k, -20)}L${p(k, 20)}L${p(30, 20)}L${p(30, -20)}Z`; }, CATN = nuaMat(K0 - 0.1);
// Fill Duo: mặt kính luôn là hình tròn đủ, chỉ khuyết theo khoảng hở của sao. VAT che phần kính vụn dưới chân sao lúc sao còn thấp, gạt đi khi sao đã lọt hẳn vào kính; CATD là mép cắt cạnh cán của hình gốc.
const VAT = "M-14 11.6H9.4V30H-14Z", CATD = "M11.607 12.668L11.109 12.17L9.5 12L6 14L6 17L11.607 16Z";
// Fill: hình nghỉ là mảng kính gốc, lúc động đổi sang nét vành và nét cán.
const KINHT = "M7.75 1.5C4.29829 1.5 1.5 4.29829 1.5 7.75C1.5 7.9651 1.51088 8.17802 1.53225 8.38817C1.57415 8.80025 1.94218 9.10035 2.35427 9.05845C2.76636 9.01655 3.06645 8.64852 3.02455 8.23643C3.00832 8.07678 3 7.9145 3 7.75C3 5.12671 5.12671 3 7.75 3C10.3733 3 12.5 5.12671 12.5 7.75C12.5 9.05154 11.9774 10.2298 11.1289 11.0884C11.1219 11.0949 11.1151 11.1015 11.1083 11.1083C10.9406 11.276 10.8689 11.5034 10.8932 11.7221C10.9113 11.8856 10.983 12.0443 11.1083 12.1697L15.2197 16.2803C15.5126 16.5732 15.9874 16.5732 16.2803 16.2803C16.5732 15.9874 16.5732 15.5126 16.2803 15.2197L12.6679 11.6073C13.5019 10.5453 14 9.20525 14 7.75C14 4.29829 11.2017 1.5 7.75 1.5Z";
const sao = (c) => net("sao", SAO, c);
export default {
  y: "Sao nhún xuống rồi nhảy vọt vào mặt kính, xoay đúng một cánh, vành kính khép lại ôm lấy sao, sao rơi về chỗ thì vành bung mở và kính nhún theo",
  spec: spec(DUR, {
    nhay: { o: "5.5 16.25", tx: "185L 0, 290O 2.25, 440L 2.25, 552F 0", ty: "185L 0, 350O -5.6, 425L -5.6, 550F 0", sx: "150O 1.07, 185L 1.07, 330O .86, 425L .86, 550F 1, 615O 1.06, 745G 1", sy: "150O .83, 185L .83, 330O .86, 425L .86, 550F 1, 615O .88, 745G 1.02, 840G 1" },
    sao: { o: "5.5 12.523", up: "nhay", deu: 72, r: QUAY },
    kinh: { ...KINH, s: "255L 1, 390O 1.05, 425L 1.05, 590G .97, 760G 1", tx: "255L 0, 390O .35, 425L .35, 590G -.2, 760G 0", ty: "255L 0, 390O -.45, 425L -.45, 590G .3, 760G 0" },
    ...V.bp,
    cat: theoDay(),
    vat: { o: "5.5 16.25", up: "nhay", tx: "220L 0, 223L -16, 508L -16, 511L 0" },
    catd: { ...KINH, up: "kinh", ty: "185L 0, 225O 5, 540L 5, 610G 0", tx: "185L 0, 225O -2, 540L -2, 610G 0" },
    // Outline Duo: khoảng hở quanh sao thu vào dưới nét sao khi sao nằm trong kính, để nền kính không vỡ vụn.
    ho: { o: "5.5 12.523", up: "nhay", deu: 72, r: QUAY, s: "182L 1, 202L .6, 541L .6, 561L 1" },
    nen0: { ...KINH, up: "kinh", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` }, nen: { ...KINH, up: "kinh", op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
  }, { tron: true }),
  ve: {
    outline: net("kinh", CAN) + V.ve(1) + sao(2),
    "outline-duo": mang("nen0", NGHI, 2, 'opacity=".3"') + `<g data-lop="" opacity=".3">${khoet(den("ho", SAOT, VIENHO) + den("cat", CATN), mang("nen", NEN, 2, AN), "n")}</g>` + mang("sao", SAO, 2, 'opacity=".3"') + net("kinh", CAN) + V.ve(1) + sao(1),
    fill: mang("vanh0", KINHT) + net("nen", CAN, 1, AN) + net("vanh", /data-part="vanh".*? d="(.*?)"/.exec(V.ve(1))[1], 1, AN) + mang("sao", SAOT, 2),
    "fill-duo": khoet(HO + den("catd", CATD) + den("vat", VAT), mang("kinh", MAT, 2, 'opacity=".4"'), "d") + mang("kinh", CAND) + mang("sao", SAOT),
  },
};
