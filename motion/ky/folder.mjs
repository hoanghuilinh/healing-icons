// Icon chuẩn Linh đã duyệt 29/12/2026: không sửa số khi chưa hỏi.
import { spec } from "./_dung.mjs";
export default {
  y: "Mặt trước ngả ra mở túi hồ sơ rồi gập lại, bìa lún nhẹ",
  spec: spec(980, {
    root: { o: "9 16.5", sy: "0 1, 650G 1, 720F 0.9, 980P 1", sx: "0 1, 650G 1, 720F 1.05, 980P 1" },
    front: { o: "9 16", sy: "0 1, 130O 1.05, 400O 0.7, 580G 0.73, 700F 1.03, 850G 1", k: "0 0, 130O 2, 400O -9, 580G -7.5, 700F 0" },
    back: { o: "9 2", ty: "130 0, 400O -0.9, 580G -0.8, 700F 0", sy: "130 1, 400O 1.16, 580G 1.13, 700F 1" },
  }),
  ve: {
    "outline": `<path fill='none' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M2.25 8.75v-4a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2v2.844' data-color='color-2' data-part='back' style='stroke:var(--hi-c2,currentColor)'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M4.25 6.75h9.5a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2h-9.5a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2' data-part='front'/>`,
    "outline-duo": `<path fill-opacity='.3' d='M4.25 6.75h9.5a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2h-9.5a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2' data-color='color-2' data-part='front' data-stroke='none' style='fill:var(--hi-c2,currentColor)'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M2.25 8.75v-4a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2v2.844' data-part='back'/><path fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M4.25 6.75h9.5a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2h-9.5a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2' data-part='front'/>`,
    "fill": `<path d='M15.75 9.844a.75.75 0 0 1-.75-.75V6.25C15 5.561 14.439 5 13.75 5H8.364a.75.75 0 0 1-.585-.281l-.603-.752a1.24 1.24 0 0 0-.975-.467H4.25C3.561 3.5 3 4.061 3 4.75v4a.75.75 0 0 1-1.5 0v-4A2.753 2.753 0 0 1 4.25 2h1.951c.838 0 1.62.375 2.145 1.029l.378.471h5.026a2.753 2.753 0 0 1 2.75 2.75v2.844a.75.75 0 0 1-.75.75' data-color='color-2' data-part='back' style='fill:var(--hi-c2,currentColor)'/><rect width='15' height='10' x='1.5' y='6' fill='currentColor' data-part='front' rx='2.75' ry='2.75'/>`,
    "fill-duo": `<mask id='IDm' maskUnits='userSpaceOnUse' x='-9' y='-9' width='36' height='36'><rect x='-9' y='-9' width='36' height='36' fill='#fff'/><path data-part='front' d='M1.5 6.5h15v6.75A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75z' fill='#000'/></mask><path fill-opacity='.4' d='M1.5 6.5h15v6.75A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75z' data-color='color-2' data-part='front' style='fill:var(--hi-c2,currentColor)'/><g data-lop='' mask='url(#IDm)'><path fill='currentColor' d='M4.25 2A2.75 2.75 0 0 0 1.5 4.75V6.5H1.7V9.5H16.3V6.5H16.5V6.25A2.75 2.75 0 0 0 13.75 3.5H8.724l-.378-.472A2.75 2.75 0 0 0 6.201 2z' data-part='back'/></g>`,
  },
};
