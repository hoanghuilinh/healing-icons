import { spec, net, mang, mo } from "./_dung.mjs";
// Vỏ hở miệng bên phải và ngăn kín, cao bằng nhau nên hai cạnh ngang lồng trùng nhau khi ngăn thụt vào. Vỏ và ngăn lại gần nhau tối đa khoảng 6,2, quá nữa thì đầu vỏ thò khỏi góc bo của ngăn.
const V = "M12 3.6667H5C3.5267 3.6667 2.3333 4.86 2.3333 6.3333V17.6667C2.3333 19.14 3.5267 20.3333 5 20.3333H12";
const N = "M15.6667 20.3333H19C20.4733 20.3333 21.6667 19.14 21.6667 17.6667V6.3333C21.6667 4.86 20.4733 3.6667 19 3.6667H15.6667V20.3333Z";
/** vo, ngan: mốc từng mảnh; ca: cả hai, tâm `o`. */
export const baoDiem = (dur, { vo, ngan, ca: { o = "12 20.3333", ...ca } = {} }) => ({
  spec: spec(dur, { ...(Object.keys(ca).length ? { root: { o, ...ca } } : {}), vo: { o: "12 20.3333", ...vo }, ngan: { o: "15.6667 20.3333", ...ngan } }, { tron: true }),
  ve: {
    outline: net("vo", V) + net("ngan", N, 2), "outline-duo": mo(0.3, mang("ngan", N, 2)) + net("vo", V) + net("ngan", N),
    fill: net("vo", V, 2) + mang("ngan", N) + net("ngan", N), "fill-duo": mo(0.4, net("vo", V, 2)) + mang("ngan", N) + net("ngan", N),
  },
});
export default {
  y: "Bao diêm: vỏ và ngăn nhích ra xa nhau một chút, rồi ngăn bên phải thụt tọt vào trong vỏ, hai mảnh lồng khít làm hộp hẹp hẳn lại, giữ một nhịp rồi ngăn bật trở ra quá cỡ một chút và dừng đúng khe cũ",
  ...baoDiem(860, {
    vo: { tx: "120S -.9, 145L -.9, 330G 3.1, 445L 3.1, 590G -.7, 720S .15, 820S 0" },
    ngan: { tx: "120S .9, 145L .9, 330G -3.1, 445L -3.1, 575G 1, 705S -.25, 820S 0" },
  }),
};
