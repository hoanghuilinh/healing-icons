import { spec, net, mang, AN } from "./_dung.mjs";
// Chữ A có bản lề ở đỉnh như chiếc com pa: nhún là hai chân xoạc ra, đỉnh hạ xuống; nhảy là hai chân khép lại. Nét chỉ xoay, không co giãn nên luôn đủ dày.
// Gạch ngang là một nét dài bám chân trái, vẽ bao nhiêu thì dài bấy nhiêu để luôn chạm chân phải; lúc nghỉ hiện nét gốc.
const TRAI = "M5.108 11.75L8.599 2.75", PHAI = "M14.25 15.25L9.401 2.75", DAI = 11.5;
const TREN = "M15.493,1.492l-.946-.315-.316-.947c-.102-.306-.609-.306-.711,0l-.316,.947-.946,.315c-.153,.051-.257,.194-.257,.356s.104,.305,.257,.356l.946,.315,.316,.947c.051,.153,.194,.256,.355,.256s.305-.104,.355-.256l.316-.947,.946-.315c.153-.051,.257-.194,.257-.356s-.104-.305-.257-.356Z", DUOI = "M4.658,13.526l-1.263-.421-.421-1.263c-.137-.408-.812-.408-.949,0l-.421,1.263-1.263,.421c-.204,.068-.342,.259-.342,.474s.138,.406,.342,.474l1.263,.421,.421,1.263c.068,.204,.26,.342,.475,.342s.406-.138,.475-.342l.421-1.263,1.263-.421c.204-.068,.342-.259,.342-.474s-.138-.406-.342-.474Z", CHAM = "M2.75 6a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const chu = net("trai", TRAI) + net("phai", PHAI) + net("dinh", "M8.599 2.75H9.401") + net("yen", "M5.108 11.75H12.892") + net("gach", `M5.108 11.75h${DAI}`, 1, AN), dom = (c) => mang("tren", TREN, c) + mang("duoi", DUOI, c) + mang("cham", CHAM, c);
const DUR = 920;
// xoac: góc mỗi chân xoạc ra; cao: đỉnh chữ lên xuống; nga: cả chữ nghiêng quanh đỉnh.
const M = [[0, "L", 0, 0], [150, "O", 8, 0.8], [185, "L", 8, 0.8], [340, "O", -5, -1.85], [370, "L", -5, -1.85], [500, "F", 0, 0], [570, "O", 3.2, 0.32], [710, "G", -0.6, -0.04], [830, "G", 0, 0]];
const g = (f) => M.map(([t, e, x, y]) => `${t}${e} ${f((x * Math.PI) / 180, y, x).toFixed(4)}`).join(", ");
const quay = (dx, dy, a) => [dx * Math.cos(a) - dy * Math.sin(a), dy * Math.cos(a) + dx * Math.sin(a)];
const loe = (a, b, to, c, nho = 0.5) => ({ deu: 90, s: `${a}L 1, ${a + 130}O ${nho}, ${b}L ${nho}, ${c}O ${to}, ${c + 30}L ${to}, ${c + 150}G .94, ${c + 250}G 1`, r: `${a}L 0, ${a + 130}O -20, ${b}L -20, ${c + 40}S 95, ${c + 160}G 90` });
export default {
  y: "Chữ A xoạc hai chân nhún xuống rồi khép chân nhảy vọt lên, đốm sáng loé nối nhau theo đà nhảy từ chỗ chân trái lên tới đỉnh, rồi chữ đáp xuống, hai chân nhún nhẹ một cái",
  spec: spec(DUR, {
    trai: { o: "8.599 2.75", r: g((a, y, x) => x), ty: g((a, y) => y) },
    phai: { o: "9.401 2.75", r: g((a, y, x) => -x), ty: g((a, y) => y) },
    gach: { o: "5.108 11.75", tx: g((a) => quay(-3.491, 9, a)[0] + 3.491), ty: g((a, y) => quay(-3.491, 9, a)[1] - 9 + y), d: g((a) => 1 - (0.802 - 2 * quay(-3.491, 9, a)[0]) / DAI), op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` },
    dinh: { o: "9 2.75", ty: g((a, y) => y) }, yen: { o: "9 11.75", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    duoi: { o: "2.5 14", ...loe(0, 215, 1.12, 350, 0.45), tx: "0L 0, 60O .13, 215L .13, 350O .45, 380L .45, 530G .13, 918L .13, 919L 0" },
    cham: { o: "2.75 5.25", ...loe(50, 290, 1.5, 415) },
    tren: { o: "13.875 1.848", ...loe(20, 345, 1.25, 480), ty: "0L 0, 80O .13, 345L .13, 480O .65, 510L .65, 650G .13, 918L .13, 919L 0" },
  }, { tron: true }),
  ve: { outline: chu + dom(2), "outline-duo": chu + dom(1), fill: chu + dom(2), "fill-duo": chu + mang("tren", TREN, 2, 'opacity=".4"') + mang("duoi", DUOI, 2, 'opacity=".4"') + mang("cham", CHAM, 2, 'opacity=".4"') },
};
