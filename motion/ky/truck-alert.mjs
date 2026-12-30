import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
const TAM = "M7.25 7.5H7.683C8.471 7.5 8.949 6.631 8.528 5.965L5.595 1.334C5.202 .714 4.298 .714 3.905 1.334L.972 5.965C.551 6.631 1.029 7.5 1.817 7.5H2.25", THAN = "M4.75 4V6", CHAM = "M4.75 8.75a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M9.1616 5.56376L6.2285 .93287C5.9057 .42357 5.353 .11887 4.75 .11887C4.147 .11887 3.5942 .42357 3.2715 .93287L.3384 5.56376C-.0029 6.10286 -.0239 6.78496 .2837 7.34406C.5913 7.90316 1.1787 8.25026 1.8169 8.25026H7.6831C8.3213 8.25026 8.9087 7.90306 9.2163 7.34406C9.5239 6.78506 9.5029 6.10286 9.1616 5.56376Z", THANT = "M4.75 2.5V4.25", CHAMT = "M4.75 7.25a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const DUR = 900, T = 290;
// Tam giác đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân), cùng nhịp box-alert. Đỉnh và chân trái sát khung: lúc lắc cả biển chìm xuống theo nóc xe đang lún (CHIM) nên đỉnh không chạm mép trên.
const CHAN = 3.7, NGHIENG = track("r", `130O 3, 180L 3, ${T}F 0, 410G -9, 455G -9, 600F 0`, DUR), LUI = track("tx", `2L .14, 290G .14, 410G .27, 460G .27, 610F .14, ${DUR - 3}L .14, ${DUR - 1}L 0`, DUR), CHIM = track("ty", `130O .1, 180L .1, ${T}F .24, 410G .75, 455G .75, 590G .12, ${DUR - 3}L .12, ${DUR - 1}L 0`, DUR), NEN = track("sy", `130O .92, 180L .92, ${T}F 1, 410G .93, 600G .94, 800G 1`, DUR);
const net3 = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t");
export default {
  y: "Biển tam giác rụt thấp, dấu than rút lên rồi gõ mạnh xuống, biển lắc nhấc một chân, thùng xe giật lún trên giảm xóc, buồng lái lún trễ, rồi xe nẩy lên và đứng yên",
  spec: spec(DUR, {
    dau: khung(DUR, "4.75 8.25", undefined, (t) => { const r = tai(NGHIENG, t); return { r, sy: tai(NEN, t), tx: tai(LUI, t), ty: tai(CHIM, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }, [2, DUR - 3, DUR - 1]),
    than2: { o: "4.75 8.35", up: "dau", ty: `130O -1.1, 180L -1.1, ${T}F 0`, s: `130O .84, 180L .84, ${T}F 1.07, 370L 1.07, 530G 1` },
    ...nhunXe(T + 45, { lun: 0.92, chui: 1.2, nay: .36, dai: 120, giu: 10, ve: 160, het: DUR }),
  }, { tron: true }),
  ve: xeTai({
    noc: 10.0426, vai: 10.3543,
    nen: [0.932, "M.932 9.62891C1.62064 9.82026 2.4658 9.85511 3.13672 9.56641C3.54559 9.98744 4.11675 10.25 4.75 10.25C5.3835 10.25 5.95438 9.98675 6.36328 9.56543C6.63553 9.68267 6.93461 9.74999 7.25 9.75H7.68262C10.1667 9.74997 11.6999 7.09843 10.5449 4.96094L9.40527 3.15527", 3.155],
    to: "M0 9.19323C.52829 9.55008 1.15937 9.75017 1.81954 9.75017H7.68574C8.87074 9.75017 9.96178 9.1054 10.5331 8.06712C11.1044 7.02898 11.0653 5.76227 10.4316 4.76131L8.68265 2",
    ho: den("dau", TAMT, 'stroke="#000" stroke-width="2.6" stroke-linejoin="round"'),
  }, (c, s) => (/fill/.test(s) ? dac(c) : net3(c))),
};
