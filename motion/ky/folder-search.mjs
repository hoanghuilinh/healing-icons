import { spec, net, mang, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { thuMuc } from "./folder-bookmark.mjs";
const KINH = "M14 16.25C15.2426 16.25 16.25 15.2426 16.25 14C16.25 12.7574 15.2426 11.75 14 11.75C12.7574 11.75 11.75 12.7574 11.75 14C11.75 15.2426 12.7574 16.25 14 16.25Z", CAN = "M15.59 15.59L17.25 17.25";
// Vành kính của hai bản tô: đường cong của hình gốc, cán vẽ bằng nét.
const VANH = "M14 11C12.3457 11 11 12.3457 11 14C11 15.6543 12.3457 17 14 17C14.5547 17 15.0682 16.8384 15.5144 16.575L16.7 17.76L17.76 16.7L16.575 15.5144C16.8384 15.0682 17 14.5547 17 14C17 12.3457 15.6543 11 14 11ZM12.5 14C12.5 13.1729 13.1729 12.5 14 12.5C14.8271 12.5 15.5 13.1729 15.5 14C15.5 14.8271 14.8271 15.5 14 15.5C13.1729 15.5 12.5 14.8271 12.5 14Z";
const dia = (r) => `M14 ${14 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
// Khoảng hở đi theo kính (quang). Hai bản tô: góc khuyết vốn có của thư mục luôn để mở như hai bản nét, cán kính nằm trong đó; giua là khoảng hở đi nửa đường, nối vòng hở với góc khuyết cho mép không gãy nhọn.
// Outline Duo: vat đi theo kính, gọt nền nhạt bên phải kính từ đỉnh vòng hở trở xuống, để không sót mẩu nào dưới vai phải.
const HO = den("quang", dia(4.42)) + netDen("quang", CAN, 4.4);
const DUR = 940, T0 = 130, T1 = 590, [DX, DY] = [-3.6, -3.45], L = Math.hypot(DX, DY), RONG = 0.45;
// Kính đi chéo vào lòng thư mục qua khoảng trống giữa hai đầu nét viền, lượn một vòng hẹp rồi ra lại đúng khoảng trống đó. Đầu cán chạm 18: lúc động giữ lùi vào 0,18, 110 ms cuối nhả dần còn 0,12.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a * Math.sin(2 * Math.PI * e) + 2.2 * a * (1 - a), lui = t < 937 ? Math.min(0.18, 0.06 * t, 0.12 + Math.max(0, 0.06 * (937 - t) / 110)) : 0; return { tx: DX * a - (DY / L) * w - lui, ty: DY * a + (DX / L) * w - lui }; };
const lia = khung(DUR, "14 14", undefined, tam, [3, 937, 939]);
delete lia.up;
const nua = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${(x / 2).toFixed(4)}`);
export default {
  y: "Kính lúp lia một vòng vào giữa lòng thư mục để tìm, thư mục nhấc góc hé nắp ra cho xem, kính lùi về thì nắp khép lại",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 14, 590G 0, 680G -3, 820G 0", s: "130O .88, 280G .94, 470L .94, 590G 1, 680G .94, 820G 1" },
    quang: { o: "14 14", up: "kinh", s: "130L 1, 250G .93, 470L .93, 600G 1" },
    giua: { ...lia, tx: nua(lia.tx), ty: nua(lia.ty) },
    vat: { ...lia, s: "130O .88, 250G .865, 470L .875, 590G 1, 680G .94, 820G 1" },
    than: { o: "2.25 16", r: "190L 0, 345O -5.4, 455L -5.4, 650G .9, 800G 0" },
    lung: { o: "9 9", up: "than", sy: "205L 1, 370O 1.13, 465L 1.13, 665G .98, 810G 1" },
    truoc: { o: "9 16", up: "than" },
  }, { tron: true }),
  ve: thuMuc({
    lung: 8.75, vai: "M15.75 8.75C15.75 7.646 14.855 6.75 13.75 6.75", day: 8.9019, ho: HO + den("vat", "M14 9.58V20H24V9.58z"), hoT: HO + den("giua", dia(4.2)) + den("than", dia(4.5)), khuyet: "M20 20",
    nen: "M13.75 6.75H4.25C3.145 6.75 2.25 7.645 2.25 8.75V13.25C2.25 14.355 3.145 15.25 4.25 15.25H9.1818C9.32809 15.25 9.48263 15.2311 9.59452 15.1368C9.61898 15.1162 9.63446 15.0963 9.63059 15.0806C9.54526 14.7344 9.5 14.3725 9.5 14C9.5 11.5147 11.5147 9.5 14 9.5C14.6207 9.5 15.0625 9.5 15.75 9.5V8.75C15.75 7.645 14.855 6.75 13.75 6.75Z",
  }, (c, s) => (/fill/.test(s) ? mang("kinh", VANH, c, 'fill-rule="evenodd"') : net("kinh", KINH, c)) + net("kinh", CAN, c)),
};
