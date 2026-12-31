import { spec } from "./_td.mjs";
import goc from "../ky/droplet-slash.mjs";
import { doc } from "../ky/bug-slash.mjs";
const TREO = { sy: "165G .86, 205L .86, 400F 1.16, 540O 1.02, 600L 1.02, 760G .95, 920G 1", sx: "165G 1.08, 205L 1.08, 400F .9, 540O 1, 600L 1, 760G 1.03, 920G 1" };
export default {
  y: "Giọt nước co mình rồi trĩu dài thượt xuống sắp đứt thì vạch vọt ngược từ ngoài góc dưới lên chém ngang, nửa trên bị hất theo vạch, nửa dưới rơi tõm xuống, vệt sáng sóng sánh mạnh, rồi hai nửa hút về nhập lại, rùng mình một cái",
  spec: spec(1040, {
    vach: { o: "12 12", ...doc("60L 0, 245G -2.5, 315L -2.5, 412F 1.2, 465O 2.1, 740G -.25, 890G 0") },
    tren: { o: "12 2.3333", ...TREO, ...doc("398L 0, 530O 2.5, 590L 2.5, 770G -.4, 930G 0") },
    duoi: { o: "12 2.3333", ...TREO, tx2: "165G .7, 205L .7, 400F .2, 560G 0", ty2: "165G .7, 205L .7, 400F .2, 560G 0", tx: "398L 0, 545O -.6, 600L -.6, 780G .1, 940G 0", ty: "398L 0, 545O 3.2, 600L 3.2, 780G -.4, 940G 0", r: "398L 0, 545O 4, 600L 4, 780G -1, 940G 0" },
    sang: { o: "12 14.3333", up: "duoi", r: "165G 10, 400G -8, 560O -36, 615L -36, 810G 12, 980G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
