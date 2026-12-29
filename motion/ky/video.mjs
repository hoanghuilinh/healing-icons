import { spec, net, mang, khoet, den } from "./_dung.mjs";
const THAN = "M3.75 3.75h6.5a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2h-6.5a2 2 0 0 1-2-2v-6.5a2 2 0 0 1 2-2z";
const THANF = "M9.75 3H3.75c-1.517 0-2.75 1.233-2.75 2.75v6.5c0 1.517 1.233 2.75 2.75 2.75h6c1.517 0 2.75-1.233 2.75-2.75V5.75c0-1.517-1.233-2.75-2.75-2.75Z", THAND = "M10.25 3H3.75C2.233 3 1 4.233 1 5.75V12.25C1 13.767 2.233 15 3.75 15H10.25C11.767 15 13 13.767 13 12.25V5.75C13 4.233 11.767 3 10.25 3Z";
// Hai cạnh ống kính vẽ dài thêm vào trong thân, phần trong thân bị che: thụt vào hay bật ra đều liền với thân.
const KINH = "M11 8.687L12.25 8L16.509 5.658c.333-.183.741.058.741.438v5.809c0 .38-.408.621-.741.438L12.25 10.001L11 9.314";
const KINHF = "M17.386 5.019c-.385-.227-.848-.234-1.238-.019L12 7.281v3.437l4.147 2.281c.19.105.397.157.604.157.219 0 .438-.059.635-.175.385-.228.614-.63.614-1.077V6.096c0-.447-.229-.849-.614-1.077Z", KINHD = "M11 7.832L16.1488 5.00073C16.9809 4.54345 18.001 5.1448 18.001 6.09599V11.905C18.001 12.8561 16.9809 13.4576 16.1488 13.0003L11 10.169Z";
const che = (x) => den("than", `M-6-6H${x}V24H-6z`), tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const kinh = "180O -2, 210L -2, 360O .42, 430L .42, 600G -.45, 760G";
const den1 = "70G 1, 170O .45, 210L .45, 330O 1.5, 420L 1.5, 640G 1";
export default {
  y: "Máy quay lấy hơi: ống kính thụt vào thân, đèn tắt, rồi ống kính bật mạnh ra, thân giật lùi ngóc lên và đèn nháy sáng một nhịp",
  spec: spec(800, {
    root: { o: "1 9", tx: "180O .7, 210L .7, 360O -.74, 430L -.74, 640G 0", r: "180O 1.5, 210L 1.5, 360O -3, 430L -3, 640G .6, 760G 0" },
    than: { o: "7 9", s: "0L 1" },
    // Ống kính sát mép 18: lắng ở chỗ lùi vào 0,17 (Fill 0,3 rồi 0,2) tới khung cuối, để nét làm tròn của trình duyệt không lem ra ngoài khung.
    kinh: { o: "12 9", tx: `${kinh} -.17, 798L -.17, 799L 0` },
    kinhf: { o: "12 9", tx: `${kinh} -.3, 797S -.2, 798L -.2, 799L 0` },
    den: { o: "4.75 6.75", s: den1 },
    denf: { o: "5 7", s: den1 },
  }, { tron: true }),
  ve: {
    outline: khoet(che(12.25), net("kinh", KINH, 2)) + net("than", THAN) + mang("den", tron(4.75, 6.75, 0.75), 2),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + khoet(che(12.25), net("kinh", KINH)) + net("than", THAN) + mang("den", tron(4.75, 6.75, 0.75)),
    fill: khoet(che(14), mang("kinhf", KINHF, 2)) + khoet(den("denf", tron(5, 7, 1)), mang("than", THANF), "d"),
    "fill-duo": mang("than", THAND, 2, 'opacity=".4"') + khoet(che(13), mang("kinh", KINHD)) + mang("denf", tron(5, 7, 1)),
  },
};
