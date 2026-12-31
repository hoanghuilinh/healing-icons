import { spec, net, mang, khoet, mo } from "./_dung.mjs";
// Vỏ cắt ngang giữa hai cạnh đứng: nửa trên và nửa đáy trượt vào nhau, hai cạnh đứng ngắn lại nên nét không dày mỏng. Nửa đáy không bao giờ thấp hơn nửa trên so với lúc nghỉ, nên chỗ nối không hở; hai miếng lót che đường nối.
const TREN = "M20.3333 12.0267V8.7027c0-.9507-.5067-1.8293-1.3293-2.3067l-5.6667-3.2867c-.828-.48-1.848-.48-2.676 0L4.996 6.396c-.8227.4773-1.3293 1.356-1.3293 2.3067V12.0267", DAY = "M3.6667 11.9733v3.324c0 .9507.5067 1.8293 1.3293 2.3067l5.6667 3.2867c.828.48 1.848.48 2.676 0l5.6667-3.2867c.8227-.4773 1.3293-1.356 1.3293-2.3067V11.9733";
// Bản tô: hai nửa chồng nhau 2,5, phần chồng lùi vào trong 0,2.
const TTREN = "M19.5067 5.5307L13.84 2.244c-1.136-.6573-2.544-.6573-3.68 0L4.492 5.5307C3.3653 6.1853 2.6667 7.4 2.6667 8.7013V12.0267H2.9333V13.6667H21.0667V12.0267H21.3333V8.7027c0-1.3027-.6987-2.5173-1.8267-3.172Z", TDAY = "M2.6667 11.9733v3.3227c0 1.3027.6987 2.5173 1.8267 3.172l5.6667 3.2867c.568.3293 1.2027.4933 1.84.4933s1.272-.164 1.84-.4933l5.668-3.2867c1.1267-.6547 1.8253-1.8693 1.8253-3.1707V11.9733H21.0667V10.3333H2.9333V11.9733Z";
const TICH = "M7.6667 12.3333L10.6667 15.6667L16.3333 8.3333", PHANG = 'style="stroke-linecap:butt"';
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const vo = net("tren", TREN, 1, PHANG) + net("day", DAY, 1, PHANG) + mang("day", "M2.8667 10.6667h1.6v2.6667h-1.6zM19.5333 10.6667h1.6v2.6667h-1.6z"), khoi = (c) => mang("tren", TTREN, c) + mang("day", TDAY, c);
export default {
  y: "Nét tích nhấc lên rút đuôi, ấn khuỷu xuống làm lục giác nhún nén lên hai cạnh đáy, đuôi tích quất ra tới đích thì lục giác bật cao lên rồi đứng yên",
  spec: spec(820, {
    tich: { o: "10.6667 15.6667", d: "140O .27, 215L .27, 350S 0", r: "140O -9, 215F 3, 350S 3, 430O 5, 610G -1, 750G 0", tx: "140O .2667, 215F 0, 420O -.4, 610G 0", ty: "140O -.9333, 215F 1.2, 328L 1.5333, 445O -1.0667, 600G .1333, 740G 0" },
    tren: { o: "12 12", ty: "205L 0, 262O 2.1333, 325L 2.1333, 442O -1.4, 475L -1.4, 620G .1067, 750G 0" },
    day: { o: "12 12", ty: "205L 0, 262O .8, 325L .8, 442O -1.4, 475L -1.4, 620G .1067, 750G 0" },
  }, { tron: true }),
  ve: {
    outline: vo + net("tich", TICH, 2),
    "outline-duo": mo(".3", khoi(2)) + vo + net("tich", TICH),
    fill: khoet(RANH, khoi(1)),
    "fill-duo": mo(".4", khoi(2)) + net("tich", TICH),
  },
};
