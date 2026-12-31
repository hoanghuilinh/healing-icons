import { spec, net, mang, AN } from "./_dung.mjs";
// Chữ A có bản lề ở đỉnh như chiếc com pa: nhún là hai chân xoạc ra, đỉnh hạ xuống; nhảy là hai chân khép lại. Nét chỉ xoay, không co giãn nên luôn đủ dày.
// Gạch ngang là một nét dài bám chân trái, vẽ bao nhiêu thì dài bấy nhiêu để luôn chạm chân phải; lúc nghỉ hiện nét gốc.
const TRAI = "M6.8107 15.6667L11.4653 3.6667", PHAI = "M19 20.3333L12.5347 3.6667", DAI = 15.3333;
const TREN = "M20.6573,1.9893l-1.2613-.42-.4213-1.2627c-.136-.408-.812-.408-.948,0l-.4213,1.2627-1.2613,.42c-.204,.068-.3427,.2587-.3427,.4747s.1387,.4067,.3427,.4747l1.2613,.42,.4213,1.2627c.068,.204,.2587,.3413,.4733,.3413s.4067-.1387,.4733-.3413l.4213-1.2627,1.2613-.42c.204-.068,.3427-.2587,.3427-.4747s-.1387-.4067-.3427-.4747Z", DUOI = "M6.2107,18.0347l-1.684-.5613-.5613-1.684c-.1827-.544-1.0827-.544-1.2653,0l-.5613,1.684-1.684,.5613c-.272,.0907-.456,.3453-.456,.632s.184,.5413,.456,.632l1.684,.5613,.5613,1.684c.0907,.272,.3467,.456,.6333,.456s.5413-.184,.6333-.456l.5613-1.684,1.684-.5613c.272-.0907,.456-.3453,.456-.632s-.184-.5413-.456-.632Z", CHAM = "M3.6667 8a1 1 0 1 0 0-2a1 1 0 0 0 0 2Z";
const chu = net("trai", TRAI) + net("phai", PHAI) + net("dinh", "M11.4653 3.6667H12.5347") + net("yen", "M6.8107 15.6667H17.1893") + net("gach", `M6.8107 15.6667h${DAI}`, 1, AN), dom = (c) => mang("tren", TREN, c) + mang("duoi", DUOI, c) + mang("cham", CHAM, c);
const DUR = 920;
// xoac: góc mỗi chân xoạc ra; cao: đỉnh chữ lên xuống; nga: cả chữ nghiêng quanh đỉnh.
const M = [[0, "L", 0, 0], [150, "O", 6, 0.7733], [185, "L", 6, 0.7733], [340, "O", -5, -2.4667], [370, "L", -5, -2.4667], [500, "F", 0, 0], [570, "O", 3.2, 0.4267], [710, "G", -0.6, -0.0533], [830, "G", 0, 0]];
const g = (f) => M.map(([t, e, x, y]) => `${t}${e} ${f((x * Math.PI) / 180, y, x).toFixed(4)}`).join(", ");
const quay = (dx, dy, a) => [dx * Math.cos(a) - dy * Math.sin(a), dy * Math.cos(a) + dx * Math.sin(a)];
const loe = (a, b, to, c, nho = 0.5) => ({ deu: 90, s: `${a}L 1, ${a + 130}O ${nho}, ${b}L ${nho}, ${c}O ${to}, ${c + 30}L ${to}, ${c + 150}G .94, ${c + 250}G 1`, r: `${a}L 0, ${a + 130}O -20, ${b}L -20, ${c + 40}S 95, ${c + 160}G 90` });
export default {
  y: "Chữ A xoạc hai chân nhún xuống rồi khép chân nhảy vọt lên, đốm sáng loé nối nhau theo đà nhảy từ chỗ chân trái lên tới đỉnh, rồi chữ đáp xuống, hai chân nhún nhẹ một cái",
  spec: spec(DUR, {
    trai: { o: "11.4653 3.6667", r: g((a, y, x) => x), ty: g((a, y) => y) },
    phai: { o: "12.5347 3.6667", r: g((a, y, x) => -x), ty: g((a, y) => y) },
    gach: { o: "6.8107 15.6667", tx: g((a) => quay(-4.6547, 12, a)[0] + 4.6547), ty: g((a, y) => quay(-4.6547, 12, a)[1] - 12 + y), d: g((a) => 1 - (1.0693 - 2 * quay(-4.6547, 12, a)[0]) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    dinh: { o: "12 3.6667", ty: g((a, y) => y) }, yen: { o: "12 15.6667", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    duoi: { o: "3.3333 18.6667", ...loe(0, 215, 1.12, 350), tx: "0L 0, 60O .1733, 215L .1733, 350O .6, 380L .6, 530G .1733, 918L .1733, 919L 0" },
    cham: { o: "3.6667 7", ...loe(50, 290, 1.5, 415) },
    tren: { o: "18.5 2.464", ...loe(20, 345, 1.25, 480), ty: "0L 0, 80O .1733, 345L .1733, 480O .8667, 510L .8667, 650G .1733, 918L .1733, 919L 0" },
  }, { tron: true }),
  ve: { outline: chu + dom(2), "outline-duo": chu + dom(1), fill: chu + dom(2), "fill-duo": chu + mang("tren", TREN, 2, 'opacity=".4"') + mang("duoi", DUOI, 2, 'opacity=".4"') + mang("cham", CHAM, 2, 'opacity=".4"') },
};
