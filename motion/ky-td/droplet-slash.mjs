import { spec } from "./_td.mjs";
import goc from "../ky/droplet-slash.mjs";
import { doc } from "../ky/bug-slash.mjs";
const TREO = { sy: "165G .9, 205L .9, 400F 1.12, 540O 1.02, 600L 1.02, 760G .95, 920G 1", sx: "165G 1.05, 205L 1.05, 400F .93, 540O 1, 600L 1, 760G 1.03, 920G 1" };
export default {
  y: "Giọt nước co mình rồi trĩu dài thượt xuống sắp đứt thì vạch vọt ngược từ ngoài góc dưới lên chém ngang, nửa trên bị hất theo vạch, nửa dưới rơi tõm xuống, vệt sáng sóng sánh mạnh, rồi hai nửa hút về nhập lại, rùng mình một cái",
  spec: spec(1040, {
    vach: { o: "12 12", ...doc("60L 0, 245G -2.5, 315L -2.5, 412F 1.2, 465O 2.1, 740G -.25, 890G 0") },
    tren: { o: "12 2.3333", ...TREO, ...doc("398L 0, 530O 2.5, 590L 2.5, 770G -.4, 930G 0") },
    duoi: { o: "12 2.3333", ...TREO, tx2: "165G .7, 205L .7, 400F .2, 560G 0", ty2: "165G .7, 205L .7, 400F .2, 560G 0", tx: "165G -.65, 205L -.65, 398F .7, 545O 0", ty: "398L 0, 545O 2.4, 600L 2.4, 780G -.4, 940G 0", r: "165G -4, 205L -4, 398F 5, 545O 1, 600L 1, 780G -2, 940G 0" },
    sang: { o: "12 14.3333", up: "duoi", r: "165G 10, 400G -8, 560O -16, 615L -16, 810G 6, 980G 0", tx: "398L 0, 552O 1.8, 607L 1.8, 795G -.2, 955G 0", ty: "398L 0, 552O -1.6, 607L -1.6, 795G .2, 955G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
