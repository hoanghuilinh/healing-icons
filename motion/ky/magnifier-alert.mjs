import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { vanhHo, CAN, CAND, MAT } from "./magnifier-check.mjs";
const TAM = "M19.6667 11H20.244C21.2948 11 21.9327 9.8411 21.3704 8.9532L17.4597 2.7785C16.9363 1.952 15.7304 1.952 15.2069 2.7785L11.2963 8.9532C10.734 9.8409 11.3719 11 12.4227 11H13", THAN = "M16.3333 6.3333V9", CHAM = "M16.3333 12.6667a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const TAMT = "M22.2155 8.4183L18.3047 2.2437C17.8743 1.5647 17.1373 1.1584 16.3333 1.1584C15.5293 1.1584 14.7923 1.5647 14.362 2.2437L10.4512 8.4183C9.9961 9.1371 9.9681 10.0465 10.3783 10.792C10.7884 11.5375 11.5716 12.0003 12.4225 12.0003H20.2441C21.0951 12.0003 21.8783 11.5373 22.2884 10.792C22.6985 10.0467 22.6705 9.1371 22.2155 8.4183Z", THANT = "M16.3333 4.3333V6.6667", CHAMT = "M16.3333 10.6667a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
// Nền của outline-duo: mảng gốc đã khuyết sẵn, đi cứng theo kính nên hai đầu vành không sót mẩu nền; khoảng hở quanh biển chỉ ăn thêm khi biển ngả vào.
const NEND = "M11.1966 3.5013L8.7617 7.3477C6.9346 10.2329 9.0082 14 12.4232 14H13C13.0337 14 13.0679 13.9991 13.1016 13.9973L13.2044 13.9921C13.2383 13.9904 13.2722 13.9879 13.306 13.9844C13.6144 13.9529 13.9075 13.8713 14.1809 13.7539C14.5872 14.1727 15.1139 14.4717 15.7055 14.5971C15.7611 14.6089 15.8175 14.6192 15.8743 14.6279C16.0315 14.6519 16.1192 14.8357 16.0188 14.9592C14.6749 16.6105 12.6286 17.6667 10.3333 17.6667C6.2833 17.6667 3 14.3833 3 10.3333C3 6.2833 6.2833 3 10.3333 3C10.6114 3.1703 10.9011 3.3357 11.1966 3.5013Z";
const GOC = "M10.3333 2a8.3333 8.3333 0 1 0 5.1427 14.8907l4.8173 4.816a1 1 0 1 0 1.4133-1.4133l-5.4813-5.4827a1 1 0 0 0-1.4133 0A6.4 6.4 0 0 1 10.3333 16.6667a6.3333 6.3333 0 0 1 0-12.6667 1 1 0 0 0 0-2";
const DUR = 880, CHAN = 4.9333;
// Khoảng hở 1,5 quanh biển đi theo biển.
const HO = den("dau", TAMT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"'), HON = den("dau", TAMT, 'stroke="#000" stroke-width="3.6" stroke-linejoin="round"');
// Tam giác đứng trên cạnh đáy, lắc là đổi chân: góc bên này chống xuống thì góc bên kia nhấc lên.
const NGHIENG = track("r", "150O -5, 215L -5, 320F 0, 430O 12, 455L 12, 590S -4.5, 710S 1.5, 810S 0", DUR), NGANG = track("tx", "320L 0, 430O .4, 455L .4, 600G 0", DUR);
const lac = (c) => net("dau", TAM, c) + net("than", THAN, c) + mang("than", CHAM, c), dac = (c) => khoet(netDen("than", THANT) + den("than", CHAMT), mang("dau", TAMT, c), "t");
// Đầu vành phía biển giật lùi lại lúc dấu than gõ, vành há rộng ra, rồi khép về. Đầu kia gắn cứng vào cán.
const MO = "326L 0, 440O 13, 470L 13, 640G -3, 780G 0", V = vanhHo(DUR, "vanh", 45, 270, "0L 0", MO), LUI = track("r", MO, DUR);
// Outline Duo: nền lùi theo đầu vành, không thò ra ngoài khi vành há.
const CAT = den("cat", "M10.3333 10.3333L11.8173 -.2293L24 -2.6667V10.3333Z");
export default {
  y: "Dấu than rút lên rồi gõ mạnh xuống, biển lắc từ chân này sang chân kia, kính lúp bị giật văng ra quanh tay cầm, miệng vành há rộng rồi khép về",
  spec: spec(DUR, {
    kinh: { o: "21 21", r: "326L 0, 445O -7.5, 470L -7.5, 650G 1.2, 790G 0" },
    ...V.bp,
    cat: khung(DUR, "10.3333 10.3333", "kinh", (t) => ({ r: -tai(LUI, t) })),
    dau: khung(DUR, "16.3333 12", undefined, (t) => { const r = tai(NGHIENG, t); return { r, tx: tai(NGANG, t), ty: -CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }),
    than: { o: "16.3333 12.1333", up: "dau", ty: "150O -.8667, 215L -.8667, 320F .16, 400L .16, 560G 0", s: "150O .93, 215L .93, 320F 1" },
  }, { tron: true }),
  ve: {
    outline: net("kinh", CAN) + V.ve(1) + lac(2),
    "outline-duo": khoet(HON + CAT, mang("kinh", NEND, 2, 'opacity=".3"'), "n") + net("kinh", CAN) + V.ve(1) + lac(1),
    fill: V.ve(1, GOC) + V.can(1) + dac(2),
    "fill-duo": khoet(HO, mang("kinh", MAT, 2, 'opacity=".4"'), "d") + mang("kinh", CAND) + dac(1),
  },
};
