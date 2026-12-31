import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { xeTai, nhunXe } from "./truck-check.mjs";
const TAM = "M9.6667 10H10.244C11.2947 10 11.932 8.8413 11.3707 7.9533L7.46 1.7787C6.936 .952 5.7307 .952 5.2067 1.7787L1.296 7.9533C.7347 8.8413 1.372 10 2.4227 10H3", THAN = "M6.3333 5.3333V8", CHAM = "M6.3333 11.6667a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M12.2155 7.4183L8.3047 1.2438C7.8743 .5648 7.1373 .1585 6.3333 .1585C5.5293 .1585 4.7923 .5648 4.362 1.2438L.4512 7.4183C-.0039 8.1371 -.0319 9.0466 .3783 9.7921C.7884 10.5375 1.5716 11.0003 2.4225 11.0003H10.2441C11.0951 11.0003 11.8783 10.5374 12.2884 9.7921C12.6985 9.0467 12.6705 8.1371 12.2155 7.4183Z", THANT = "M6.3333 3.3333V5.6667", CHAMT = "M6.3333 9.6667a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const DUR = 900, T = 290;
// Tam giác đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân), cùng nhịp box-alert. Đỉnh và chân trái sát khung: lúc lắc cả biển chìm xuống theo nóc xe đang lún (CHIM) nên đỉnh không chạm mép trên.
const CHAN = 4.9333, NGHIENG = track("r", `130O 3, 180L 3, ${T}F 0, 410G -8, 455G -8, 600F 0`, DUR), LUI = track("tx", `2L .1867, 290G .1867, 410G .2933, 460G .2933, 610F .1867, ${DUR - 3}L .1867, ${DUR - 1}L 0`, DUR), CHIM = track("ty", `130O .1333, 180L .1333, ${T}F .32, 410G 1, 455G 1, 590G .16, ${DUR - 3}L .16, ${DUR - 1}L 0`, DUR), NEN = track("sy", `130O .92, 180L .92, ${T}F 1, 410G .93, 600G .94, 800G 1`, DUR);
const net3 = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c), dac = (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t");
export default {
  y: "Biển tam giác rụt thấp, dấu than rút lên rồi gõ mạnh xuống, biển lắc nhấc một chân, thùng xe giật lún trên giảm xóc, buồng lái lún trễ, rồi xe nẩy lên và đứng yên",
  spec: spec(DUR, {
    dau: khung(DUR, "6.3333 11", undefined, (t) => { const r = tai(NGHIENG, t); return { r, sy: tai(NEN, t), tx: tai(LUI, t), ty: tai(CHIM, t) - CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }, [2, DUR - 3, DUR - 1]),
    than2: { o: "6.3333 11.1333", up: "dau", ty: `130O -1.4667, 180L -1.4667, ${T}F 0`, s: `130O .84, 180L .84, ${T}F 1.07, 370L 1.07, 530G 1` },
    ...nhunXe(T + 45, { lun: 1.6, chui: .6, nay: .56, dai: 120, giu: 10, ve: 160, het: DUR }),
  }, { tron: true }),
  ve: xeTai({
    noc: 13.3901, vai: 13.8057,
    nen: [1.2427, "M1.2427 12.8385C2.1609 13.0937 3.2877 13.1401 4.1823 12.7552C4.7275 13.3166 5.489 13.6667 6.3333 13.6667C7.178 13.6667 7.9392 13.3157 8.4844 12.7539C8.8474 12.9102 9.2461 13 9.6667 13H10.2435C13.5556 13 15.5999 9.4646 14.0599 6.6146L12.5404 4.207", 4.2067],
    to: "M0 12.2576C.7044 12.7334 1.5458 13.0002 2.4261 13.0002H10.2477C11.8277 13.0002 13.2824 12.1405 14.0441 10.7562C14.8059 9.372 14.7537 7.683 13.9088 6.3484L11.5769 2.6667",
    ho: den("dau", TAMT, 'stroke="#000" stroke-width="3.4667" stroke-linejoin="round"'),
  }, (c, s) => (/fill/.test(s) ? dac(c) : net3(c))),
};
