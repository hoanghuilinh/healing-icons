import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { VACH } from "./link-2-slash.mjs";
import { CHAN } from "./smoking-ban.mjs";
import { doc } from "./bug-slash.mjs";
// "tren": nửa trên, vẽ đủ cả giọt rồi chặn ngay dưới vạch. "duoi": nửa dưới. "sang": vệt sáng, sóng sánh trong nửa dưới, đầu trong luôn chui dưới vạch.
const NGUOC = '<path fill="#000" d="M36-12L-12 36V-12Z"/>';
const GIOT = "M4.6667 14.3107C4.6667 8.7227 8.7773 6.3333 12 2.3333C15.2227 6.3333 19.3333 8.7227 19.3333 14.3107C19.3333 18.3733 16.0507 21.6667 12 21.6667C7.9493 21.6667 4.6667 18.3733 4.6667 14.3107Z";
const GIOTT = "M3.6667 14.3107C3.6667 9.736 6.132 7.168 8.7413 4.448C9.572 3.5813 10.432 2.684 11.2213 1.7053C11.6 1.2333 12.4 1.2333 12.7787 1.7053C13.5667 2.6853 14.4267 3.5813 15.2587 4.448C17.868 7.168 20.3333 9.736 20.3333 14.3107C20.3333 18.9187 16.5947 22.6667 12 22.6667C7.4053 22.6667 3.6667 18.9187 3.6667 14.3107Z";
const DAY = "M8.7515 20.9075C9.7306 21.3935 10.8335 21.6667 12 21.6667C16.0507 21.6667 19.3333 18.3734 19.3333 14.3107C19.3333 13.0287 19.1169 11.9151 18.7446 10.9118", DAYN = "M7.9667 20.4528C9.145 21.2627 10.4636 21.6667 12 21.6667C16.0507 21.6667 19.3333 18.3734 19.3333 14.3107C19.3333 12.5946 18.9868 11.3355 18.3562 10.0834L18.0318 10.2111L8.0526 20.2175Z", DAYT = "M7.1501 21.0921C8.5181 22.0788 10.1901 22.6667 12.0001 22.6667C16.5952 22.6667 20.3335 18.918 20.3335 14.3105C20.3335 12.2649 19.8241 10.6325 19.0461 9.1963Z";
const SANG = "M12 17.6667A3.3333 3.3333 0 0 1 10.86 11.2011", RANH = '<path data-part="sang" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="M12 18.3333A4 4 0 0 1 10.6319 10.5745"/>';
const vien = khoet(CHAN, net("tren", GIOT), "a") + net("duoi", DAY);
const TRIU = { sy: "150G .9, 185L .9, 350F 1.045, 470O 1, 660G .97, 800G 1", sx: "150G 1.05, 185L 1.05, 350F .95, 470O 1, 660G 1.02, 800G 1" };
export default {
  y: "Giọt nước co lại rồi trĩu xuống kéo dài sắp rơi thì vạch hất ngược từ dưới lên chém ngang, nửa trên bị vạch kéo lên, nửa dưới rớt xuống, vệt sáng sóng sánh, rồi hai nửa hút về khớp lại",
  spec: spec(920, {
    vach: { o: "12 12", ...doc("40L 0, 205G -1.5, 270L -1.5, 362F .85, 410O 1.4, 640G -.15, 780G 0") },
    tren: { o: "12 2.3333", ...TRIU, ...doc("350L 0, 465O 1.15, 515L 1.15, 670G -.2, 810G 0") },
    // tx2, ty2: lúc giọt co lại nửa dưới lùi ra một chút để khe dưới vạch không khép.
    duoi: { o: "12 2.3333", ...TRIU, tx2: "150G .45, 185L .45, 350F 0", ty2: "150G .45, 185L .45, 350F 0", tx: "350L 0, 475O .7, 520L .7, 680G -.1, 820G 0", ty: "350L 0, 475O .65, 520L .65, 680G -.15, 820G 0", r: "350L 0, 475O -3, 520L -3, 680G .4, 820G 0" },
    sang: { o: "12 14.3333", up: "duoi", r: "150G 6, 350G -4, 490O -24, 540L -24, 710G 7, 870G 0" },
  }, { tron: true }),
  ve: {
    outline: vien + khoet(NGUOC, net("sang", SANG, 2), "b") + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(CHAN, mang("tren", GIOT, 2), "n"), mang("duoi", DAYN, 2)) + vien + net("vach", VACH),
    fill: khoet(CHAN, mang("tren", GIOTT), "a") + khoet(RANH, mang("duoi", DAYT), "b") + net("vach", VACH, 2),
    "fill-duo": mo(0.4, khoet(CHAN, mang("tren", GIOTT, 2), "a"), mang("duoi", DAYT, 2)) + net("vach", VACH),
  },
};
