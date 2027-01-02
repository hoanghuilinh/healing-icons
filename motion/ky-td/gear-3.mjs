import { lucLan, veLuc } from "../ky/gear-3.mjs";
// Tới 600 ms bánh lăn thật trên sàn (không trượt), sau đó rời sàn.
export default {
  y: "Bánh lục lăn bản tự do: bánh lăn thật sang phải, kiễng chênh vênh trên một cánh chực đổ, rùng mình rồi bật ngược lên không, lộn hai cánh về chỗ cũ và rơi phịch xuống, trục xóc trễ theo",
  spec: lucLan(1050, {
    r: "133.333S -.12, 300S .42, 383.333S .27, 466.667S .42, 533.333S .3, 783.333S -2.02, 866.667S -1.97, 950S -2",
    tx: "133.333S -.6, 333.333L 0", truot: 1, tua: (t) => (t < 500 ? 1 : t > 620 ? 0 : (620 - t) / 120),
    ty: "516.667L 0, 650O -3.3, 783.333F .9, 866.667S -.3, 950S 0",
    truc: { tx: "133.333S .6, 300S -1.3, 383.333S .9, 466.667S -.3, 600S .9, 783.333S 0", ty: "516.667L 0, 616.667O 1.4, 766.667F -1.2, 833.333O 1.7, 933.333S 0" },
  }),
  ve: veLuc,
};
