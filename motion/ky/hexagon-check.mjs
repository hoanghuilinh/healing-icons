import { spec, net, mang, khoet, mo } from "./_dung.mjs";
// Vỏ cắt ngang giữa hai cạnh đứng: nửa trên và nửa đáy trượt vào nhau, hai cạnh đứng ngắn lại nên nét không dày mỏng. Nửa đáy không bao giờ thấp hơn nửa trên so với lúc nghỉ, nên chỗ nối không hở; hai miếng lót che đường nối.
const TREN = "M15.25 9.02V6.527c0-.713-.38-1.372-.997-1.73l-4.25-2.465c-.621-.36-1.386-.36-2.007 0L3.747 4.797c-.617.358-.997 1.017-.997 1.73V9.02", DAY = "M2.75 8.98v2.493c0 .713.38 1.372.997 1.73l4.25 2.465c.621.36 1.386.36 2.007 0l4.25-2.465c.617-.358.997-1.017.997-1.73V8.98";
// Bản tô: hai nửa chồng nhau 2,5, phần chồng lùi vào trong 0,2.
const TTREN = "M14.63 4.148L10.38 1.683c-.852-.493-1.908-.493-2.76 0L3.369 4.148C2.524 4.639 2 5.55 2 6.526V9.02H2.2V10.25H15.8V9.02H16V6.527c0-.977-.524-1.888-1.37-2.379Z", TDAY = "M2 8.98v2.492c0 .977.524 1.888 1.37 2.379l4.25 2.465c.426.247.902.37 1.38.37s.954-.123 1.38-.37l4.251-2.465c.845-.491 1.369-1.402 1.369-2.378V8.98H15.8V7.75H2.2V8.98Z";
const TICH = "M5.75 9.25L8 11.75L12.25 6.25", PHANG = 'style="stroke-linecap:butt"';
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const vo = net("tren", TREN, 1, PHANG) + net("day", DAY, 1, PHANG) + mang("day", "M2.15 8h1.2v2h-1.2zM14.65 8h1.2v2h-1.2z"), khoi = (c) => mang("tren", TTREN, c) + mang("day", TDAY, c);
export default {
  y: "Nét tích nhấc lên rút đuôi, ấn khuỷu xuống làm lục giác nhún nén lên hai cạnh đáy, đuôi tích quất ra tới đích thì lục giác bật cao lên rồi đứng yên",
  spec: spec(820, {
    tich: { o: "8 11.75", d: "140O .27, 215L .27, 350S 0", r: "140O -9, 215F 3, 350S 3, 430O 5, 610G -1, 750G 0", tx: "140O .2, 215F 0, 420O -.3, 610G 0", ty: "140O -.7, 215F .9, 328L 1.15, 445O -.8, 600G .1, 740G 0" },
    tren: { o: "9 9", ty: "205L 0, 262O 1.6, 325L 1.6, 442O -1.05, 475L -1.05, 620G .08, 750G 0" },
    day: { o: "9 9", ty: "205L 0, 262O .6, 325L .6, 442O -1.05, 475L -1.05, 620G .08, 750G 0" },
  }, { tron: true }),
  ve: {
    outline: vo + net("tich", TICH, 2),
    "outline-duo": mo(".3", khoi(2)) + vo + net("tich", TICH),
    fill: khoet(RANH, khoi(1)),
    "fill-duo": mo(".4", khoi(2)) + net("tich", TICH),
  },
};
