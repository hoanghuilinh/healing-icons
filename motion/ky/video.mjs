import { spec, net, mang, khoet, den } from "./_dung.mjs";
const THAN = "M5 5h8.6667a2.6667 2.6667 0 0 1 2.6667 2.6667v8.6667a2.6667 2.6667 0 0 1-2.6667 2.6667h-8.6667a2.6667 2.6667 0 0 1-2.6667-2.6667v-8.6667a2.6667 2.6667 0 0 1 2.6667-2.6667z";
const THANF = "M13 4H5c-2.0227 0-3.6667 1.644-3.6667 3.6667v8.6667c0 2.0227 1.644 3.6667 3.6667 3.6667h8c2.0227 0 3.6667-1.644 3.6667-3.6667V7.6667c0-2.0227-1.644-3.6667-3.6667-3.6667Z", THAND = "M13.6667 4H5C2.9773 4 1.3333 5.644 1.3333 7.6667V16.3333C1.3333 18.356 2.9773 20 5 20H13.6667C15.6893 20 17.3333 18.356 17.3333 16.3333V7.6667C17.3333 5.644 15.6893 4 13.6667 4Z";
// Hai cạnh ống kính vẽ dài thêm vào trong thân, phần trong thân bị che: thụt vào hay bật ra đều liền với thân.
const KINH = "M14.6667 11.5827L16.3333 10.6667L22.012 7.544c.444-.244.988.0773.988.584v7.7453c0 .5067-.544.828-.988.584L16.3333 13.3347L14.6667 12.4187";
const KINHF = "M23.1813 6.692c-.5133-.3027-1.1307-.312-1.6507-.0253L16 9.708v4.5827l5.5293 3.0413c.2533.14.5293.2093.8053.2093.292 0 .584-.0787.8467-.2333.5133-.304.8187-.84.8187-1.436V8.128c0-.596-.3053-1.132-.8187-1.436Z", KINHD = "M14.6667 10.4427L21.5317 6.6676C22.6412 6.0579 24.0013 6.8597 24.0013 8.128V15.8733C24.0013 17.1415 22.6412 17.9435 21.5317 17.3337L14.6667 13.5587Z";
const che = (x) => den("than", `M-8-8H${x}V32H-8z`), tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const kinh = "180O -2.6667, 210L -2.6667, 360O .56, 430L .56, 600G -.6, 760G";
const den1 = "70G 1, 170O .45, 210L .45, 330O 1.5, 420L 1.5, 640G 1";
export default {
  y: "Máy quay lấy hơi: ống kính thụt vào thân, đèn tắt, rồi ống kính bật mạnh ra, thân giật lùi ngóc lên và đèn nháy sáng một nhịp",
  spec: spec(800, {
    root: { o: "1.3333 12", tx: "180O .9333, 210L .9333, 360O -.9867, 430L -.9867, 640G 0", r: "180O 1.5, 210L 1.5, 360O -3, 430L -3, 640G .6, 760G 0" },
    than: { o: "9.3333 12", s: "0L 1" },
    // Ống kính sát mép 24: lắng ở chỗ lùi vào 0,17 (Fill 0,3) tới khung cuối, để nét làm tròn của trình duyệt không lem ra ngoài khung.
    kinh: { o: "16 12", tx: `${kinh} -.2267, 798L -.2267, 799L 0` },
    kinhf: { o: "16 12", tx: `${kinh} -.4, 798L -.4, 799L 0` },
    den: { o: "6.3333 9", s: den1 },
    denf: { o: "6.6667 9.3333", s: den1 },
  }, { tron: true }),
  ve: {
    outline: khoet(che(16.3333), net("kinh", KINH, 2)) + net("than", THAN) + mang("den", tron(6.3333, 9, 1), 2),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + khoet(che(16.3333), net("kinh", KINH)) + net("than", THAN) + mang("den", tron(6.3333, 9, 1)),
    fill: khoet(che(18.6667), mang("kinhf", KINHF, 2)) + khoet(den("denf", tron(6.6667, 9.3333, 1.3333)), mang("than", THANF), "d"),
    "fill-duo": mang("than", THAND, 2, 'opacity=".4"') + khoet(che(17.3333), mang("kinh", KINHD)) + mang("denf", tron(6.6667, 9.3333, 1.3333)),
  },
};
