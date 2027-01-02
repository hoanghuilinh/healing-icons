import { doiHang, VE } from "../ky/sort-bottom-to-top.mjs";
export default {
  y: "Mũi tên quất đuôi hất dòng dưới cùng văng vòng ra ngoài mép phải, lộn nửa vòng bay lên quá nóc, rồi rơi nện xuống đầu hàng như búa đóng cọc: dòng trên bị đóng tụt xuống hàng giữa, dòng giữa bị đóng tụt xuống đáy",
  spec: doiHang(1050, {
    ten: { r: "8S -23, 10L -23, 20S 6, 31L 6, 37O -6, 50S 1, 58S 0", tx: "8S .15, 10L .15, 20S -1.8, 31L -1.8, 46S 0", ty: "31L 0, 37O 1.4, 50S -.2, 58S 0" },
    d3: { r: "7L 0, 15S -90, 17L -94, 27S -178, 33L -180", tx: "7L 0, 15S 5.7, 19L 5.7, 28S 0", ty: "13L 0, 27O -2.85h, 28L -2.85h, 35F -1.85h, 38L -1.85h, 48S -2.06h, 56S -2h" },
    d1: { ty: "32.5L 0, 35.5L .62h, 37.5L .98h, 41S 1.14h, 51S .95h, 58S 1h" },
    d2: { ty: "35.3L 0, 38L .55h, 40.3L .98h, 44S 1.15h, 53S .96h, 59S 1h" },
  }),
  ve: VE,
};
