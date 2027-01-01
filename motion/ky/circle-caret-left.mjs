import { tamTron, nhipTam, veTamTron } from "./circle-caret-down.mjs";
import { doc } from "../ky-td/_td.mjs";
/** Tam giác lăn trên vành chảo: goc là hướng từ tâm (độ, 0 phải, 90 đáy, 180 trái), xa là cách tâm bao nhiêu. Trả { x, y } cho nhipTam. Đổi góc chỉ khi xa khác 0. Vòng dạt ngang (h: 0) thì đưa cùng dãy `dat` vào đây, nếu không tam giác ở lại theo khung và lệch khỏi chảo. */
export const lanChao = (dur, { goc, xa, dat = "1L 0" }) => { const [G, A, D] = [goc, xa, dat].map((m) => doc("x", m, dur)); return { x: (t) => A(t) * Math.cos((G(t) * Math.PI) / 180) + D(t), y: (t) => A(t) * Math.sin((G(t) * Math.PI) / 180) }; };
export const T = tamTron(90);
export default {
  y: "Như viên bi trong chảo: tam giác trượt ngược lên vách phải, tuột vòng qua đáy rồi lao vút lên vách trái, mũi ngóc theo dốc, chững lại một nhịp rồi trôi về giữa, vòng nghiêng theo sức nặng của nó",
  spec: nhipTam(T, 940, {
    ...lanChao(940, { goc: "0L -28, 190L -28, 205L -28, 495S 197", xa: "190S 3.7, 205L 3.7, 350S 3.4, 495S 4.4, 525L 4.4, 800S -.4, 920G 0" }),
    r: "190S -7, 205L -7, 350S 0, 495S 8, 525L 8, 790S -3, 920G 0",
    h: 0,
    dat: "60L 0, 215S .7, 240L .7, 520S -1.25, 560L -1.25, 800S .2, 920G 0",
  }),
  ve: veTamTron(T, { net: "m9.124 12.828 3.9827 2.696c.664.4493 1.56-.0267 1.56-.828V9.304c0-.8013-.896-1.2773-1.56-.828l-3.9827 2.696c-.5853.396-.5853 1.26 0 1.656Z", to: "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Zm2.6667 13.3627c0 .8027-.896 1.2773-1.56.828l-3.9827-2.696c-.5853-.3973-.5853-1.26 0-1.656l3.9827-2.696c.664-.4493 1.56.0267 1.56.828v5.392Z", toDuo: "M12.44 15.524 8.4573 12.828C7.872 12.432 7.872 11.5681 8.4573 11.1721L12.44 8.476C13.104 8.0267 14 8.5027 14 9.3041V14.696C14 15.4973 13.104 15.9733 12.44 15.524Z" }),
};
