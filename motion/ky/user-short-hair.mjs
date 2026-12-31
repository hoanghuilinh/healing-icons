import { spec, net, mang, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
const VONG = "M12 13.6667C14.7615 13.6667 17 11.4281 17 8.6667C17 5.9052 14.7615 3.6667 12 3.6667C9.2386 3.6667 7 5.9052 7 8.6667C7 11.4281 9.2386 13.6667 12 13.6667Z", VAI = "M3.9373 21.3333C5.668 18.7227 8.6333 17 12 17C15.3667 17 18.332 18.7213 20.0627 21.3333";
const VAIT = "M20.2667 19.9427c-2.0373-2.5053-5.0507-3.9427-8.2667-3.9427s-6.2293 1.4373-8.2667 3.9427c-.408.5013-.4867 1.1773-.208 1.764.2827.592.8627.96 1.516.96H18.9587c.6533 0 1.2333-.368 1.516-.96.2787-.5867.2-1.2627-.208-1.764Z", VAID = "M12 16C8.2838 16 5.0118 17.9028 3.1039 20.7808 2.9003 21.0877 2.8821 21.4819 3.0563 21.8064 3.2305 22.1308 3.569 22.3333 3.9373 22.3333H20.0627C20.4309 22.3333 20.7695 22.1309 20.9437 21.8064 21.1179 21.482 21.0997 21.088 20.8963 20.7809 18.9883 17.9012 15.716 16 12 16Z";
const DAUD = "M6.6667 8.6667C6.6667 5.7212 9.0544 3.3333 12 3.3333 14.9456 3.3333 17.3333 5.7212 17.3333 8.6667 17.3333 11.6121 14.9456 14 12 14 9.0544 14 6.6667 11.6121 6.6667 8.6667Z";
// Lúc nghỉ là mảng tóc liền của hình gốc. Lúc động đổi sang hai mái rẽ ngôi và phần tóc bám da đầu.
const TOC = { outline: "M17 8.6667c0-2.7613-2.2387-5-5-5s-5 2.2387-5 5c0 .1133.0253.22.0333.332 2.0733-.012 3.8973-1.0813 4.9667-2.6933 1.0693 1.6133 2.8933 2.6813 4.9667 2.6933.008-.112.0333-.2187.0333-.332Z", fill: "M12 3A5.6667 5.6667 0 0 0 6.6 8.95L8.024 8.9C9.6787 8.612 11.1053 7.6533 12 6.304C12.8947 7.6533 14.3213 8.612 15.976 8.9L17.4 8.95A5.6667 5.6667 0 0 0 12 3Z", "fill-duo": "M17.3319 8.7916C17.3325 8.7597 17.3331 8.7277 17.3332 8.6957 17.3312 8.3336 17.2935 7.9601 17.2232 7.5833 16.7225 5.1573 14.5743 3.3333 11.9999 3.3333 9.4255 3.3333 7.2773 5.1573 6.7767 7.5833 6.7064 7.9601 6.6686 8.3336 6.6667 8.6957 6.6668 8.7269 6.6673 8.758 6.668 8.789 7.2519 8.7408 8.0081 8.6768 8.0074 8.6667 9.6711 8.3834 11.1017 7.4122 11.9999 6.0582 12.8981 7.4133 14.3288 8.3837 15.9924 8.6667 15.9913 8.6835 16.748 8.7456 17.3319 8.7916Z" };
TOC["outline-duo"] = TOC.outline;
const guong = (d) => d.replace(/A[^A-Z]*|(-?[\d.]+) (-?[\d.]+)/g, (m, x, y) => (m[0] === "A" ? m.replace(/ 0 0 0 (-?[\d.]+) /, (_, a) => ` 0 0 1 ${+(24 - a).toFixed(4)} `) : `${+(24 - x).toFixed(4)} ${y}`));
// Mỗi mái là hai khúc: khúc gốc xoay quanh đỉnh rẽ ngôi, khúc ngọn xoay thêm quanh khớp giữa mái nên lọn tóc cong ngược lên. Ở ba bản có viền đầu, ngọn tóc thon nhọn (chỗ vát nằm khuất dưới viền lúc nghỉ).
const KHOP = "M8.3 5.15a1.65 1.65 0 1 0 0 3.3a1.65 1.65 0 1 0 0-3.3Z";
const GOCM = { outline: "M12 2.6667C9.8 2.6667 7.9 3.8 6.9 5.55L9.6 7.95C10.6 7.6 11.45 7.05 12 6.3053Z", "fill-duo": "M12 3.3333C10.1 3.3333 8.4 4.35 7.45 5.95L9.6 7.95C10.6 7.55 11.45 6.9 12 6.0582Z" };
const NGON = { outline: "M6.9 5.55C6 7.1 6 8.2 7.1 9C8 9 8.9 8.4 9.6 7.95L9.2 6.6Z", "fill-duo": "M7.45 5.95C6.9 6.8 6.6667 7.75 6.6667 8.6667L6.668 8.789L8.0074 8.6667C8.6 8.55 9.15 8.27 9.6 7.95L9.2 6.6Z" };
// Tóc bám da đầu: lấp phần giữa hai gốc mái, đường chân tóc vẫn nhọn ở chỗ rẽ ngôi.
const CHAN = { outline: "M12 6.3053L7.6 5.6A5.4 5.4 0 0 1 16.4 5.6Z", "fill-duo": "M12 6.0582L7.75 5.45A5.3333 5.3333 0 0 1 16.25 5.45Z" };
const toc = (s) => { const k = s === "fill-duo" ? s : "outline", an = (p, d) => mang(p, d, 1, AN); return mang("yen", TOC[s]) + an("chan", CHAN[k]) + an("trai", GOCM[k]) + an("ngont", NGON[k]) + an("ngont", KHOP) + an("phai", guong(GOCM[k])) + an("ngonp", guong(NGON[k])) + an("ngonp", "M15.7 5.15a1.65 1.65 0 1 0 0 3.3a1.65 1.65 0 1 0 0-3.3Z"); };
/** Hai mái tóc. trai, phai: góc hất của gốc mái theo mốc (dương là tốc lên); congT, congP: ngọn cong thêm. Người dùng ghi riêng từng bên để hai mái lệch nhau. */
export const mai = (dur, { trai, phai, congT, congP }, [t1, t2] = [9, dur - 11]) => {
  const op = `0L 0, ${t1}L 0, ${t1 + 1}L 1, ${t2}L 1, ${t2 + 1}L 0`, D = Math.PI / 180, G = "12 6.3053";
  const [gT, gP, cT, cP] = [trai, phai, congT, congP].map((m) => doc("r", m, dur));
  // Khớp đi theo khúc gốc (up chỉ một cấp nên tính sẵn).
  const ngon = (g, c, h) => khung(dur, `${12 - h * 3.7} 6.8`, "dau", (t) => { const a = h * g(t) * D, x = -h * 3.7, y = 0.4947; return { r: h * (g(t) + c(t)), tx: x * Math.cos(a) - y * Math.sin(a) - x, ty: x * Math.sin(a) + y * Math.cos(a) - y }; });
  return {
    yen: { o: G, up: "dau", op: `0L 1, ${t1}L 1, ${t1 + 1}L 0, ${t2}L 0, ${t2 + 1}L 1` },
    chan: { o: G, up: "dau", op },
    trai: { ...khung(dur, G, "dau", (t) => ({ r: gT(t) })), op }, phai: { ...khung(dur, G, "dau", (t) => ({ r: -gP(t) })), op },
    ngont: { ...ngon(gT, cT, 1), op }, ngonp: { ...ngon(gP, cP, -1), op },
  };
};
export default {
  y: "Hít một hơi rụt cổ, rồi ngửa mặt thổi phù, hai mái rẽ ngôi lần lượt bị thổi tốc lên cong ngược, phấp phới so le, hết hơi thì từng mái rơi về trán, rẽ ngôi gọn lại",
  spec: spec(920, {
    dau: { o: "12 14.6667", ty: "170G .5, 215L .5, 370O -.6, 545L -.6, 700G .4, 850G 0" },
    ...mai(920, {
      trai: "170G -2, 205L -2, 350G 50, 420S 36, 480S 50, 540S 40, 672F -3, 780G 4, 880G 0",
      phai: "170G -2, 235L -2, 390G 32, 450S 46, 510S 28, 565S 36, 700F -3, 800G 4, 890G 0",
      congT: "205L 0, 370G 52, 430S 26, 495S 54, 555S 34, 690G -2, 790G 3, 880G 0",
      congP: "235L 0, 410G 40, 465S 58, 525S 24, 580S 42, 715G -2, 810G 3, 890G 0",
    }),
    vai: { o: "12 22.3333", sy: "170G .93, 215L .93, 390O 1.08, 545L 1.08, 720G .95, 860G 1" },
  }, { tron: true }),
  ve: {
    outline: net("dau", VONG) + toc("outline") + net("vai", VAI, 2),
    "outline-duo": mang("dau", VONG, 2, 'opacity=".3"') + net("dau", VONG) + toc("outline-duo") + net("vai", VAI),
    fill: net("dau", VONG) + toc("fill") + mang("vai", VAIT, 2),
    "fill-duo": mang("vai", VAID, 2, 'opacity=".4"') + mang("dau", DAUD, 2, 'opacity=".4"') + toc("fill-duo"),
  },
};
