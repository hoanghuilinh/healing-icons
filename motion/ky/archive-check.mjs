import { spec, mang, khoet, den } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
const DIA = "M13 0a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICH = "M11.25 4L12.5 5.25L14.75 2.75";
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const HO = den("dau", "M13-1.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11");
// Dấu chạm mép trên khung: lấy chỗ bằng cách thu nhẹ và lùi ra góc phải, rồi đóng chéo vào lòng hộp. Lúc động giữ lùi vào 0,12 vì trình duyệt vẽ hình đang chạy nhoè thêm 0,1.
export default {
  y: "Con dấu tích lùi ra góc rồi đóng mạnh xuống miệng hộp, khay lún, nắp bị hích hé ra, nét tích vẽ dài ra ngay khi chạm",
  spec: spec(880, {
    dau: { o: "13 4", s: "170O .88, 225G .88, 350F .97, 440O 1, 645G .97, 800G 1", r: "170O -20, 225G -20, 350F 0", tx: "170O 1.2, 225G 1.2, 350F -.4, 440O -.7, 485G -.7, 645G .1, 800G 0", ty: "2L .12, 170O -.3, 225G -.3, 350F .85, 440O 2.25, 485G 2.25, 645G .05, 800G .12, 877L .12, 879L 0" },
    tich: { o: "12.6 4.2", up: "dau", d: "230L 0, 340G .16, 350L .16, 460O 0", s: "230L 1, 340G .86, 350L .86, 470O 1.18, 650G 1" },
    ...hop(350),
  }, { tron: true }),
  ve: ghep(than(nap(6.8756), HO), (c) => khoet(RANH, mang("dau", DIA, c), "t")),
};
