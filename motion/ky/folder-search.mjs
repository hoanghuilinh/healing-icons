import { spec, net, mang, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { thuMuc } from "./folder-bookmark.mjs";
const KINH = "M18.6667 21.6667C20.3235 21.6667 21.6667 20.3235 21.6667 18.6667C21.6667 17.0099 20.3235 15.6667 18.6667 15.6667C17.0099 15.6667 15.6667 17.0099 15.6667 18.6667C15.6667 20.3235 17.0099 21.6667 18.6667 21.6667Z", CAN = "M20.7867 20.7867L23 23";
// Vành kính của hai bản tô: đường cong của hình gốc, cán vẽ bằng nét.
const VANH = "M18.6667 14.6667C16.4609 14.6667 14.6667 16.4609 14.6667 18.6667C14.6667 20.8724 16.4609 22.6667 18.6667 22.6667C19.4063 22.6667 20.0909 22.4512 20.6859 22.1L22.2667 23.68L23.68 22.2667L22.1 20.6859C22.4512 20.0909 22.6667 19.4063 22.6667 18.6667C22.6667 16.4609 20.8724 14.6667 18.6667 14.6667ZM16.6667 18.6667C16.6667 17.5639 17.5639 16.6667 18.6667 16.6667C19.7695 16.6667 20.6667 17.5639 20.6667 18.6667C20.6667 19.7695 19.7695 20.6667 18.6667 20.6667C17.5639 20.6667 16.6667 19.7695 16.6667 18.6667Z";
const dia = (r) => `M18.6667 ${18.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
// Khoảng hở đi theo kính (quang). Hai bản tô: góc khuyết vốn có của thư mục luôn để mở như hai bản nét, cán kính nằm trong đó; giua là khoảng hở đi nửa đường, nối vòng hở với góc khuyết cho mép không gãy nhọn.
// Outline Duo: vat đi theo kính, gọt nền nhạt bên phải kính từ đỉnh vòng hở trở xuống, để không sót mẩu nào dưới vai phải.
const HO = den("quang", dia(5.8933)) + netDen("quang", CAN, 5.8667);
const DUR = 940, T0 = 130, T1 = 590, [DX, DY] = [-4.8, -4.6], L = Math.hypot(DX, DY), RONG = 0.6;
// Kính đi chéo vào lòng thư mục qua khoảng trống giữa hai đầu nét viền, lượn một vòng hẹp rồi ra lại đúng khoảng trống đó. Đầu cán chạm 24: lúc động giữ lùi vào 0,18, 110 ms cuối nhả dần còn 0,12.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a * Math.sin(2 * Math.PI * e) + 2.9333 * a * (1 - a), lui = t < 937 ? Math.min(0.24, 0.08 * t, 0.16 + Math.max(0, 0.08 * (937 - t) / 110)) : 0; return { tx: DX * a - (DY / L) * w - lui, ty: DY * a + (DX / L) * w - lui }; };
const lia = khung(DUR, "18.6667 18.6667", undefined, tam, [3, 937, 939]);
delete lia.up;
const nua = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${(x / 2).toFixed(4)}`);
export default {
  y: "Kính lúp lia một vòng vào giữa lòng thư mục để tìm, thư mục nhấc góc hé nắp ra cho xem, kính lùi về thì nắp khép lại",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 14, 590G 0, 680G -3, 820G 0", s: "130O .88, 280G .94, 470L .94, 590G 1, 680G .94, 820G 1" },
    quang: { o: "18.6667 18.6667", up: "kinh", s: "130L 1, 250G .93, 470L .93, 600G 1" },
    giua: { ...lia, tx: nua(lia.tx), ty: nua(lia.ty) },
    vat: { ...lia, s: "130O .88, 250G .865, 470L .875, 590G 1, 680G .94, 820G 1" },
    than: { o: "3 21.3333", r: "190L 0, 345O -5.4, 455L -5.4, 650G .9, 800G 0" },
    lung: { o: "12 12", up: "than", sy: "205L 1, 370O 1.13, 465L 1.13, 665G .98, 810G 1" },
    truoc: { o: "12 21.3333", up: "than" },
  }, { tron: true }),
  ve: thuMuc({
    lung: 11.6667, vai: "M21 11.6667C21 10.1947 19.8067 9 18.3333 9", day: 11.8692, ho: HO + den("vat", "M18.6667 12.7733V26.6667H32V12.7733z"), hoT: HO + den("giua", dia(5.6)) + den("than", dia(6)), khuyet: "M26.6667 26.6667",
    nen: "M18.3333 9H5.6667C4.1933 9 3 10.1933 3 11.6667V17.6667C3 19.14 4.1933 20.3333 5.6667 20.3333H12.2424C12.4375 20.3333 12.6435 20.3081 12.7927 20.1824C12.8253 20.1549 12.8459 20.1284 12.8408 20.1075C12.727 19.6459 12.6667 19.1633 12.6667 18.6667C12.6667 15.3529 15.3529 12.6667 18.6667 12.6667C19.4943 12.6667 20.0833 12.6667 21 12.6667V11.6667C21 10.1933 19.8067 9 18.3333 9Z",
  }, (c, s) => (/fill/.test(s) ? mang("kinh", VANH, c, 'fill-rule="evenodd"') : net("kinh", KINH, c)) + net("kinh", CAN, c)),
};
