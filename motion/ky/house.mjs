import { spec, net, mang, mo } from "./_dung.mjs";
const MAI = "M2.75 6.746c0-.313.146-.607.395-.796l5.25-3.99a1 1 0 0 1 1.21 0l5.25 3.99a1 1 0 0 1 .395.796";
const TUONG = "M2.75 6.746v7.504a2 2 0 0 0 2 2h8.5a2 2 0 0 0 2-2V6.746";
// Bản tô: mái và tường chồng mép 1,1 đơn vị nên lúc nghỉ liền một khối, góc trong đều bo.
const KM = "M10.06 1.363a1.75 1.75 0 0 0-2.119 0l-5.25 3.99A1.75 1.75 0 0 0 2 6.746V7.6a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5V6.746a1.75 1.75 0 0 0-.691-1.393z";
const KT = "M2 7.5v6.75A2.75 2.75 0 0 0 4.75 17h8.5A2.75 2.75 0 0 0 16 14.25V7.5a.5.5 0 0 0-.5-.5h-13a.5.5 0 0 0-.5.5";
export default {
  y: "Mái nhà nhấc lên như ngả mũ chào, nghiêng một cái rồi úp xuống, tường lún và phình ra đỡ",
  spec: spec(1040, {
    tuong: { o: "9 17", sy: "150O .8, 350G .84, 560G .84, 690F .75, 1000P 1", sx: "150O 1.05, 350G .97, 560G .98, 690F 1.08, 1000P 1" },
    mai: { o: "9 6.746", ty: "150O 2.05, 370O -.35, 560G -.2, 690F 2.56, 1000P 0", sx: "150O 1.05, 350G 1, 560G 1, 690F 1.08, 1000P 1", r: "170G 0, 390O -9, 560G 5, 690F 0" },
  }),
  ve: {
    outline: net("mai", MAI) + net("tuong", TUONG),
    "outline-duo": mo(0.3, mang("mai", MAI + "z", 2), mang("tuong", "M2.75 6.6v7.65a2 2 0 0 0 2 2h8.5a2 2 0 0 0 2-2V6.6z", 2)) + net("mai", MAI) + net("tuong", TUONG),
    fill: mang("mai", KM) + mang("tuong", KT),
    "fill-duo": mo(0.4, mang("mai", KM, 2), mang("tuong", KT, 2)),
  },
};
