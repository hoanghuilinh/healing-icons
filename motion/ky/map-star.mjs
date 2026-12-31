import { spec, track, den } from "./_dung.mjs";
import { tai } from "./file.mjs";
import { nhaySao, veSao, hoSao } from "./file-star.mjs";
import { giay } from "./map-check.mjs";
import { tungCanh, tatNep, veHoYen } from "./map-refresh.mjs";
export const PHAI = 13.1488, DAY = 9.6823;
const X = 18, Y = 14.7573;
/** Tờ giấy như tấm bạt nhún: hai mép ngoài gần như giữ, hai nếp võng xuống rồi hất lên. moc: dãy mốc độ võng (dương là xuống); phan: mỗi cạnh ăn bao nhiêu phần. */
export const bat = (dur, moc, phan, them) => { const M = track("ty", moc, dur); return tatNep(giay(dur, { ...tungCanh(dur, (i, t) => phan[i] * tai(M, t - [40, 22, 0, 8][i])), keo: [0, 1], phai: PHAI, day: DAY, ...them }), dur); };
const DUR = 920, T = 555;
export default {
  y: "Sao nhún xuống làm tờ bản đồ võng theo như tấm bạt, tờ giấy bật căng lên hất sao nhảy vọt vào lòng bản đồ xoay đúng một cánh, sao rơi về đáp xuống thì tờ giấy võng nhẹ một cái rồi phẳng lại",
  spec: spec(DUR, {
    ...bat(DUR, `150O 1.3, 185L 1.3, 305O -2.3, 455G 0, ${T}L 0, ${T + 85}O 1.2, ${T + 215}G -.25, ${T + 310}G 0`, [0.12, 0.6, 1, 0.35], { rut: { phai: `165L 0, 265O 4.3, ${T - 30}L 4.3, ${T + 75}G 0`, day: `0L 0, 110O 1, 185L 1.5, ${T - 60}L 1.5, ${T + 60}O 1, ${T + 230}G 0` } }),
    cat: { o: "12 12", ty: `165L 0, 265O -5.6, ${T - 30}L -5.6, ${T + 75}G 0` },
    cho: { o: "12 12", tx: `160L 0, 250O -2.4, ${T - 60}L -2.4, ${T + 50}G 0` },
    ...nhaySao(DUR, X, Y, T, { cao: 5.6, ngang: -2.6, co: 1 }),
  }, { tron: true }),
  // Góc khuyết (cho) dời sang trái theo sao, tới trùng nếp gấp trái; tấm phải rút lên theo sao (cat) với góc dưới bo tròn.
  ve: veHoYen({
    phai: PHAI, day: DAY, cho: "cho", ho: hoSao(X, Y, "sao", 0.55) + den("bj", "M10.9 40V17.8L13.5 15.1H30V40Z"), hoT: hoSao(X, Y, "sao", 0.4) + den("cat", "M30 14.96H22.7A2.6 2.6 0 0 1 20.1 17.56H15.2V30H30Z"),
    khuyet: "M30 13.6111H20.7895L20.6904 13.43C20.1851 12.4057 19.1421 11.7573 18 11.7573C16.858 11.7573 15.8149 12.4057 15.3096 13.43L14.6691 14.7284L13.2357 14.9364C12.1056 15.1005 11.1666 15.892 10.8136 16.978C10.6958 17.3403 10.6406 17.7113 10.6567 18.0768V30H30Z",
    khuyetT: "M30 14.9227H22.6667L21.3307 14.728L20.6894 13.4253C20.1934 12.4239 19.1628 11.8026 18 11.8026C16.8373 11.8026 15.8067 12.424 15.308 13.4293L14.6693 14.728L13.236 14.936C12.096 15.1013 11.168 15.884 10.8147 16.9733C10.4881 17.9693 10.7387 19.064 11.4173 19.852V30H30Z",
  }, (c, s) => veSao(X, Y, c, s)),
};
