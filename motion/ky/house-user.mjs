import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Nhà tách ba phần như house.mjs (mái, tường co ngắn quanh y 14, nền), nên nét không dày mỏng khi mái bị đội lên.
const MAI = "M3.6667 9.328c0-.4173.1947-.8093.5267-1.0613l7-5.32a1.3333 1.3333 0 0 1 1.6133 0l7 5.32a1.3333 1.3333 0 0 1 .5267 1.0613", COT = "M3.6667 9.328V18.6667M20.3333 9.328V18.6667", NEN = "M3.6667 18.6667v.3333a2.6667 2.6667 0 0 0 2.6667 2.6667h11.3333a2.6667 2.6667 0 0 0 2.6667-2.6667V18.6667";
const KM = "M13.4133 1.8173a2.3333 2.3333 0 0 0-2.8253 0l-7 5.32A2.3333 2.3333 0 0 0 2.6667 8.9947V10.1333h1.3333v2.6667h16v-2.6667h1.3333V8.9947a2.3333 2.3333 0 0 0-.9213-1.8573z", KC = "M2.6667 9.3333h18.6667v9.6H2.6667z", KN = "M2.6667 18.1333v.8667A3.6667 3.6667 0 0 0 6.3333 22.6667h11.3333A3.6667 3.6667 0 0 0 21.3333 19v-.8667h-1.3333V16H4v2.1333z";
const tron = (r) => `M12 ${10 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const VAI = "M14.8015 18.6667H9.1986C8.6564 18.6667 8.1446 18.4017 7.8289 17.9577C7.519 17.5209 7.4382 16.9609 7.6128 16.4604C8.2638 14.5907 10.0268 13.3335 12.0001 13.3335C13.9735 13.3335 15.7364 14.5907 16.3881 16.4611C16.562 16.9611 16.4812 17.5209 16.1713 17.9579C15.8556 18.4019 15.3437 18.6667 14.8015 18.6667Z";
// Vai luôn cách đầu 0,92 (đúng khe lúc nghỉ), nên cúi sâu vẫn thấy rõ đầu và vai; ở bản Fill khe đó là vành trắng trong mặt nạ.
const nguoi = (c) => khoet(den("dau", tron(3.2267)), mang("vai", VAI, c), "v") + mang("dau", tron(2), c);
const LO = den("vai", VAI) + `<path data-part="dau" fill="#fff" d="${tron(3.2267)}"/>` + den("dau", tron(2));
// cao: mái nhấc (âm) hay lún (dương) bao nhiêu; tường co giãn theo đúng quãng đó.
const CAO = [[262, "L", 0], [420, "S", -1.2667], [480, "L", -1.2667], [615, "F", 0], [680, "O", 1.0667], [805, "G", -0.1067], [865, "G", 0]];
export default {
  y: "Người trong nhà thụp xuống rồi bật nhảy lên, đầu đội mái nhà nhấc theo, người rơi về chỗ thì mái sập xuống lún một nhịp",
  spec: spec(880, {
    dau: { o: "12 10", ty: "165O 1.6667, 205L 1.6667, 400S -2.5333, 455L -2.5333, 580F .1333, 640O .9333, 800G 0" },
    vai: { o: "12 18.6667", ty: "165O .4, 205L .4, 400S -2, 455L -2, 580F .2667, 800G 0", sy: "165O .84, 205L .84, 360S 1.06, 470L 1.06, 580F 1, 640O .9, 800G 1", sx: "165O 1.06, 205L 1.06, 360S .97, 470L .97, 580F 1, 640O 1.05, 800G 1" },
    mai: { o: "12 9.3333", ty: CAO.map(([t, e, v]) => `${t}${e} ${v}`).join() },
    cot: { o: "12 18.6667", sy: CAO.map(([t, e, v]) => `${t}${e} ${+(1 - v / 9.3387).toFixed(4)}`).join() },
  }, { tron: true }),
  ve: {
    outline: net("cot", COT) + net("mai", MAI) + net("nen", NEN) + nguoi(2),
    "outline-duo": mo(0.3, mang("mai", MAI + "V12.6667H3.6667z", 2), mang("cot", "M3.6667 9.1333h16.6667v9.8H3.6667z", 2), mang("nen", NEN + "V16H3.6667z", 2)) + net("cot", COT) + net("mai", MAI) + net("nen", NEN) + nguoi(1),
    fill: khoet(LO, mang("cot", KC) + mang("mai", KM) + mang("nen", KN)),
    "fill-duo": mo(0.4, mang("cot", KC, 2), mang("mai", KM, 2), mang("nen", KN, 2)) + nguoi(1),
  },
};
