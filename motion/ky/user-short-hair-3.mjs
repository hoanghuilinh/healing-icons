import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { VONG, VAI, VAIT, VAID, DAUD } from "./user-short-hair-2.mjs";
const CAM = "M17 8.6667C17 11.428 14.7613 13.6667 12 13.6667C9.2387 13.6667 7 11.428 7 8.6667";
// Khối tóc vẽ dài xuống dưới rồi cắt theo đường chân tóc: tóc thụt xuống, vọt lên mà cạnh tóc không co giãn, chân tóc đứng yên.
const KHOI = "M6 14V3.6667A2.3333 2.3333 0 0 1 8.3333 1.3333H15.6667A2.3333 2.3333 0 0 1 18 3.6667V14Z", CHAN = "M4 8.9H8V8.3333A1.6667 1.6667 0 0 1 9.6667 6.6667H14.3333A1.6667 1.6667 0 0 1 16 8.3333V8.9H20V20H4Z";
const KHOID = "M6.6667 14V4.0003C6.6667 2.5275 7.8606 1.3336 9.3335 1.3336L14.6668 1.3339C16.1395 1.3339 17.3333 2.5278 17.3333 4.0005V14Z", CHAND = "M4 8.334H6.6667C8 8.334 7.4123 6.6673 8.3333 6.6673H15.6667C16.5877 6.6673 16 8.334 17.3333 8.334H20V20H4Z";
const toc = khoet(den("dau", CHAN), mang("toc", KHOI), "t");
export default {
  y: "Mái tóc vuông bị ấn bẹp dí xuống đầu, cổ rụt vai lún, vừa buông tay thì khối tóc bật vọt lên cao như cột lò xo, tụt xuống hơi bẹp một cái rồi đứng vuông vức lại",
  spec: spec(880, {
    dau: { o: "12 14.6667", ty: "190G 1.5, 235L 1.5, 370O 1.25, 475L 1.25, 640G .5, 760G 0" },
    toc: { o: "12 8", up: "dau", ty: "190G 1.95, 235L 1.95, 370O -2.32, 475L -2.25, 620G .9, 735G -.3, 840G 0" },
    vai: { o: "12 22.3333", ty: "190G .9, 235L .9, 370O .7, 475L .7, 640G .2, 760G 0", sy: "190G .84, 235L .84, 370O .92, 475L .92, 640G .95, 770G 1" },
  }, { tron: true }),
  ve: {
    outline: net("dau", CAM) + toc + net("vai", VAI, 2),
    "outline-duo": mang("dau", VONG, 2, 'opacity=".3"') + net("dau", CAM) + toc + net("vai", VAI),
    fill: net("dau", CAM) + toc + mang("vai", VAIT, 2),
    "fill-duo": mang("dau", DAUD, 2, 'opacity=".4"') + mang("vai", VAID, 2, 'opacity=".4"') + khoet(den("dau", CHAND), mang("toc", KHOID), "t"),
  },
};
