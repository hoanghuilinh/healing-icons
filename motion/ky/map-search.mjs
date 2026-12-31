import { spec, track, net, mang, den } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { giay } from "./map-check.mjs";
import { tungCanh, tatNep, veHoYen } from "./map-refresh.mjs";
export const PHAI = 11.7019, DAY = 11.7588;
const TX = 18.6667, TY = 18, NEP = [2.3333, 8.3333, 15.6667, 21.6667];
const KINH = "M18.6667 21C20.324 21 21.6667 19.6573 21.6667 18C21.6667 16.3427 20.324 15 18.6667 15C17.0093 15 15.6667 16.3427 15.6667 18C15.6667 19.6573 17.0093 21 18.6667 21Z", CAN = "M20.7867 20.12L23 22.3333";
const KINHT = "M18.6667 14C16.4571 14 14.6667 15.7904 14.6667 18C14.6667 20.2096 16.4571 22 18.6667 22C19.4087 22 20.1033 21.7981 20.6988 21.4463L22.2929 23.0404C22.6835 23.4309 23.3165 23.4309 23.7071 23.0404C24.0976 22.6499 24.0976 22.0168 23.7071 21.6263L22.1129 20.0321C22.4648 19.4367 22.6667 18.742 22.6667 18C22.6667 15.7904 20.8763 14 18.6667 14ZM16.6667 18C16.6667 16.8949 17.5616 16 18.6667 16C19.7717 16 20.6667 16.8949 20.6667 18C20.6667 19.1051 19.7717 20 18.6667 20C17.5616 20 16.6667 19.1051 16.6667 18Z";
/** Kính lia một vòng vào lòng bản đồ rồi về, kèm tờ giấy phồng đúng chỗ kính đang soi.
 * xa: chỗ xa nhất so với lúc nghỉ; vong: lúc đi vồng lên bao nhiêu (vuông góc với đường đi), ra: phần của quãng đó lúc về (âm là vẫn đi phía trên); phong: [mép trái, nếp 1, nếp 2, mép phải] phồng lên mấy đơn vị khi kính ở ngay trên; rong: kính soi rộng bao nhiêu;
 * lui: [dãy mốc dời ngang, dọc] cộng thêm; r, s: kính nghiêng, phồng; ho: khoảng hở co giãn; cho: dãy mốc góc khuyết của hai bản tô khép lại rồi mở ra; them: tham số thêm cho giay. */
export const liaBanDo = (dur, { T0, T1, xa: [LX, LY], vong, ra = 0, phong, rong = 4.6, lui: [ux, uy], r, s, ho, cho, moc = [], them = {} }) => {
  const UX = track("tx", ux, dur), UY = track("ty", uy, dur), L = Math.hypot(LX, LY);
  const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = vong * (e < 0.5 ? 1 : ra) * Math.sin(2 * Math.PI * e); return { a, x: LX * a - (LY / L) * w, y: LY * a + (LX / L) * w }; };
  const kinh = khung(dur, `${TX} ${TY}`, undefined, (t) => { const k = tam(t); return { tx: k.x + tai(UX, t), ty: k.y + tai(UY, t) }; }, moc);
  delete kinh.up;
  // Chỉ phồng khi kính đã nằm trong tờ giấy (a từ 0,25 tới 0,8); giấy theo kính trễ một khung hình rưỡi.
  const soi = (i, t) => { const { a, x } = tam(t - 25), v = Math.min(1, Math.max(0, (a - 0.2) / 0.55)); return phong[i] * v * v * (3 - 2 * v) * Math.exp(-(((TX + x - NEP[i]) / rong) ** 2)); };
  return {
    ...tatNep(giay(dur, { ...tungCanh(dur, soi), keo: [0, -1], phai: PHAI, day: DAY, ...them }), dur),
    kinh: { ...kinh, r, s }, quang: { o: `${TX} ${TY}`, up: "kinh", s: ho }, cho: { o: "19 22.6", s: cho },
  };
};
const DUR = 940;
export default {
  y: "Kính lúp thu lại lấy đà rồi lia một vòng vào lòng bản đồ để dò, kính soi tới nếp gấp nào thì nếp đó phồng lên dưới kính, kính đi qua thì xẹp xuống, kính lùi về góc thì tờ giấy phẳng lại",
  spec: spec(DUR, {
    // Cán sát mép 24: lúc động giữ lùi vào 0,2.
    ...liaBanDo(DUR, { T0: 120, T1: 600, xa: [-8.2, -7.3], vong: 1.2, ra: -0.7, phong: [0.5, 1.5, 2.4, 0.4], lui: ["2L -.2, 938L -.2, 939L 0", "0L 0"], r: "120O -9, 340G 10, 600G 0, 700G -1.5, 830G 0", s: "120O .86, 320G 1.02, 470L 1.02, 620G .95, 760G 1", ho: "120L 1, 260G .92, 480L .92, 600G 1", cho: "165L 1, 290G .02, 400L .02, 525G 1", them: { rut: { day: "195L 0, 300O 2.2, 480L 2.2, 610G 0" } }, moc: [2, 938, 939] }),
  }, { tron: true }),
  ve: (() => {
    const lo = (R, w) => den("quang", `M${TX} ${TY - R}a${R} ${R} 0 1 0 0 ${2 * R}a${R} ${R} 0 1 0 0-${2 * R}`) + netDen("kinh", CAN, w);
    // Hai bản tô: kính đi vào giữa thì góc khuyết khép lại (bộ phận cho), tờ bản đồ thành nguyên vẹn dưới kính, không còn mẩu giấy nhọn kẹt giữa kính và góc khuyết.
    return veHoYen({
      phai: PHAI, day: DAY, nep: 12.8, rutDay: true, choT: "cho", ho: lo(5.5, 5), hoT: lo(5.6, 5.2),
      khuyet: "M30 12.5811H21.246C20.4645 12.2085 19.59 12 18.6667 12C15.3529 12 12.6667 14.6863 12.6667 18C12.6667 18.258 12.683 18.5123 12.7146 18.7617L12.298 19.1091L8.6987 17.8V30H30Z",
      khuyetT: "M30 13.56H22.6667C21.6027 12.6013 20.2094 12 18.6667 12C15.3587 12 12.6667 14.692 12.6667 18C12.6667 18.9014 12.88 19.748 13.2373 20.5147V30H30Z",
    }, (c, st) => (/fill/.test(st) ? mang("kinh", KINHT, c, 'fill-rule="evenodd"') : net("kinh", KINH, c) + net("kinh", CAN, c)));
  })(),
};
