import { spec, net, mang, den } from "./_dung.mjs";
import { danh } from "./folder-bolt.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const SET = "M20.8893 19H17L19.6667 14.6667L18.444 18.3333H22.3333L19.6667 22.6667Z";
const SETT = "m23.2064,17.8457c-.1771-.3164-.5111-.5124-.8731-.5124h-2.502l.7839-2.3503c.1608-.4817-.0651-1.0079-.5253-1.2227-.4616-.2141-1.0084-.0501-1.2748.3821l-2.6667,4.3333c-.1901.3085-.1979.6953-.0215 1.0117.1771.3164.5111.5124.8731.5124h2.502l-.7839,2.3503c-.1608.4817.0651 1.0079.5253 1.2227.1367.0639.2805.0937.4225.0937.3379,0,.6647-.1712.8523-.4759l2.6667-4.3333c.1901-.3085.1979-.6953.0215-1.0117Z";
const TO = "m16.7441,21.9889c-.9851-.0847-1.8744-.6524-2.3627-1.5248-.53-.9505-.5052-2.1133.0644-3.0371l2.666-4.3327c.5508-.8939,1.5059-1.4277,2.5553-1.4277.4395,0,.8645.0944 1.2643.2793.4323.2019.7877.4997 1.0684.8503v-5.4629H2v11c0,2.0248,1.6409,3.6667,3.6667,3.6667h11.0759c.0008-.0036.0007-.0075.0016-.0111Z";
// Khoảng hở là tia sét lấp chỗ lõm bên phải, nới 1,5; thêm ba khoảng đi một, hai, ba phần tư đường, nối với góc khuyết của tờ lịch cho mép không gãy bậc, không để lại mũi nhọn.
const HO = [["set", 5.8667], ["set1", 5.7333], ["set2", 5.7333], ["set3", 5.7333]].map(([p, w]) => den(p, "M17 19L19.6667 14.6667L22.3333 18.3333L19.6667 22.6667L20.8893 19Z", `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("");
const DUR = 880, T = 335, B = T + 190;
export default {
  y: "Tia sét rút lên ngả ra sau rồi đánh xuống một nhát mạnh, thêm một nhát nhẹ, mỗi nhát hất cả tờ lịch văng ngang, hai khoen treo nghiêng theo rồi kéo về",
  spec: spec(DUR, {
    set: danh(DUR, 19.6667, 22.6667, T, { rx: -0.8, ry: -3.2, le: 0 }),
    set1: danh(DUR, 19.6667, 22.6667, T, { rx: -0.6, ry: -2.4, ng: -5.25, le: 0 }),
    set2: danh(DUR, 19.6667, 22.6667, T, { rx: -0.4, ry: -1.6, ng: -3.5, le: 0 }),
    set3: danh(DUR, 19.6667, 22.6667, T, { rx: -0.2, ry: -0.8, ng: -1.75, le: 0 }),
    ...treo(DUR, {
      ngang: `${T}L 0, ${T + 95}O -.9333, ${B}G -.0667, ${B + 85}O -.5333, ${B + 215}G .2, ${B + 310}G 0`,
      goc: `${T}L 0, ${T + 95}O -1.6, ${B}G 1, ${B + 85}O -.7, ${B + 215}G .4, ${B + 310}G 0`,
      xuong: `${T}L 0, ${T + 95}O -.2667, ${B}G 0`,
    }),
  }, { tron: true }),
  ve: lich({ canh: 10.8963, day: 13.5084, to: TO, ho: HO }, (c, s) => (s.startsWith("fill") ? mang("set", SETT, c) : mang("set", SET, c) + net("set", SET, c))),
};
