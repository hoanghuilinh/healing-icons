import { spec, mang, khoet, den } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
const DIA = "M17.3333 0a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", TICH = "M15 5.3333L16.6667 7L19.6667 3.6667";
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
const HO = den("dau", "M17.3333-2a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667");
// Dấu chạm mép trên khung: lấy chỗ bằng cách thu nhẹ và lùi ra góc phải, rồi đóng chéo vào lòng hộp. Lúc động giữ lùi vào 0,12 vì trình duyệt vẽ hình đang chạy nhoè thêm 0,1.
export default {
  y: "Con dấu tích lùi ra góc rồi đóng mạnh xuống miệng hộp, khay lún, nắp bị hích hé ra, nét tích vẽ dài ra ngay khi chạm",
  spec: spec(880, {
    dau: { o: "17.3333 5.3333", s: "170O .88, 225G .88, 350F .97, 440O 1, 645G .97, 800G 1", r: "170O -20, 225G -20, 350F 0", tx: "170O 1.6, 225G 1.6, 350F -.5333, 440O -.9333, 485G -.9333, 645G .1333, 800G 0", ty: "2L .16, 170O -.4, 225G -.4, 350F 1.1333, 440O 3, 485G 3, 645G .0667, 800G .16, 877L .16, 879L 0" },
    tich: { o: "16.8 5.6", up: "dau", d: "230L 0, 340G .16, 350L .16, 460O 0", s: "230L 1, 340G .86, 350L .86, 470O 1.18, 650G 1" },
    ...hop(350),
  }, { tron: true }),
  ve: ghep(than(nap(9.1675), HO), (c) => khoet(RANH, mang("dau", DIA, c), "t")),
};
