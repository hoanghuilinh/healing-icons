// Icon chuẩn Linh đã duyệt 29/12/2026: không sửa số khi chưa hỏi.
import { spec } from "./_dung.mjs";
export default {
  y: "Thùng nén xuống lấy đà, nắp bật mở rồi sập lại, thùng lún theo",
  spec: spec(980, {
    can: { o: "9 17", sy: "0 1, 150O 0.8, 330G 0.84, 560G 0.84, 690F 0.76, 980P 1", sx: "0 1, 150O 1.05, 330G 0.98, 560G 1, 690F 1.08, 980P 1" },
    lid: { o: "15.25 4.75", ty: "0 0, 150O 2.45, 330G 1.96, 560G 1.96, 690F 2.94, 980P 0", r: "0 0, 110O -1, 360O 20, 560G 18, 690F 0, 790P 1.5, 900G 0" },
  }),
  ve: {
    "outline": `<path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m13.698 7.75-.348 6.6a2 2 0 0 1-1.997 1.9H6.648a2 2 0 0 1-1.997-1.9l-.348-6.6' data-part='can'/><path fill='none' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M2.75 4.75h12.5' data-color='color-2' data-part='lid' style='stroke:var(--hi-c2,currentColor)'/><path fill='none' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6.75 4.75v-2c0-.55.448-1 1-1h2.5c.552 0 1 .45 1 1v2' data-color='color-2' data-part='lid' style='stroke:var(--hi-c2,currentColor)'/>`,
    "outline-duo": `<path d='m13.605 4.75-.506 9.6a2 2 0 0 1-1.997 1.9H6.897a2 2 0 0 1-1.997-1.9l-.506-9.6' data-color='color-2' data-part='can' data-stroke='none' opacity='.3' style='fill:var(--hi-c2,currentColor)'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M2.75 4.75h12.5' data-part='lid'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6.75 4.75v-2c0-.55.448-1 1-1h2.5c.552 0 1 .45 1 1v2' data-part='lid'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m13.856 4.75-.506 9.6a2 2 0 0 1-1.997 1.9H6.648a2 2 0 0 1-1.997-1.9l-.506-9.6' data-part='can'/>`,
    "fill": `<path fill='currentColor' d='m3.408 5 .495 9.39A2.75 2.75 0 0 0 6.649 17h4.704a2.75 2.75 0 0 0 2.746-2.61L14.594 5z' data-part='can'/><path d='M15.25 4H12V2.75C12 1.785 11.215 1 10.25 1h-2.5C6.785 1 6 1.785 6 2.75V4H2.75a.75.75 0 0 0 0 1.5h12.5a.75.75 0 0 0 0-1.5M7.5 2.75c0-.136.114-.25.25-.25h2.5c.136 0 .25.114.25.25V4h-3z' data-color='color-2' data-part='lid' style='fill:var(--hi-c2,currentColor)'/>`,
    "fill-duo": `<path d='m3.408 5 .495 9.39A2.75 2.75 0 0 0 6.649 17h4.704a2.75 2.75 0 0 0 2.746-2.61L14.594 5z' data-color='color-2' data-part='can' opacity='.4' style='fill:var(--hi-c2,currentColor)'/><path fill='currentColor' d='M15.25 4H12V2.75C12 1.785 11.215 1 10.25 1h-2.5C6.785 1 6 1.785 6 2.75V4H2.75a.75.75 0 0 0 0 1.5h12.5a.75.75 0 0 0 0-1.5M7.5 2.75c0-.136.114-.25.25-.25h2.5c.136 0 .25.114.25.25V4h-3z' data-part='lid'/>`,
  },
};
