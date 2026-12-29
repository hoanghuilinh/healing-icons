import { spec, net, mang, den } from "./_dung.mjs";
import { danh } from "./folder-bolt.mjs";
import { lich, treo } from "./calendar-alert.mjs";
const SET = "M15.667 14.25H12.75L14.75 11L13.833 13.75H16.75L14.75 17Z";
const SETT = "m17.4048,13.3843c-.1328-.2373-.3833-.3843-.6548-.3843h-1.8765l.5879-1.7627c.1206-.3613-.0488-.7559-.394-.917-.3462-.1606-.7563-.0376-.9561.2866l-2,3.25c-.1426.2314-.1484.5215-.0161.7588.1328.2373.3833.3843.6548.3843h1.8765l-.5879,1.7627c-.1206.3613.0488.7559.394.917.1025.0479.2104.0703.3169.0703.2534,0,.4985-.1284.6392-.3569l2-3.25c.1426-.2314.1484-.5215.0161-.7588Z";
const TO = "m12.5581,16.4917c-.7388-.0635-1.4058-.4893-1.772-1.1436-.3975-.7129-.3789-1.585.0483-2.2778l1.9995-3.2495c.4131-.6704,1.1294-1.0708,1.9165-1.0708.3296,0,.6484.0708.9482.2095.3242.1514.5908.3748.8013.6377v-4.0972H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h8.3069c.0006-.0027.0005-.0056.0012-.0083Z";
// Khoảng hở là tia sét lấp chỗ lõm bên phải, nới 1,5; thêm ba khoảng đi một, hai, ba phần tư đường, nối với góc khuyết của tờ lịch cho mép không gãy bậc, không để lại mũi nhọn.
const HO = [["set", 4.4], ["set1", 4.3], ["set2", 4.3], ["set3", 4.3]].map(([p, w]) => den(p, "M12.75 14.25L14.75 11L16.75 13.75L14.75 17L15.667 14.25Z", `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`)).join("");
const DUR = 880, T = 335, B = T + 190;
export default {
  y: "Tia sét rút lên ngả ra sau rồi đánh xuống một nhát mạnh, thêm một nhát nhẹ, mỗi nhát hất cả tờ lịch văng ngang, hai khoen treo nghiêng theo rồi kéo về",
  spec: spec(DUR, {
    set: danh(DUR, 14.75, 17, T, { rx: -0.6, ry: -2.4, le: 0 }),
    set1: danh(DUR, 14.75, 17, T, { rx: -0.45, ry: -1.8, ng: -5.25, le: 0 }),
    set2: danh(DUR, 14.75, 17, T, { rx: -0.3, ry: -1.2, ng: -3.5, le: 0 }),
    set3: danh(DUR, 14.75, 17, T, { rx: -0.15, ry: -0.6, ng: -1.75, le: 0 }),
    ...treo(DUR, {
      ngang: `${T}L 0, ${T + 95}O -.7, ${B}G -.05, ${B + 85}O -.4, ${B + 215}G .15, ${B + 310}G 0`,
      goc: `${T}L 0, ${T + 95}O -1.6, ${B}G 1, ${B + 85}O -.7, ${B + 215}G .4, ${B + 310}G 0`,
      xuong: `${T}L 0, ${T + 95}O -.2, ${B}G 0`,
    }),
  }, { tron: true }),
  ve: lich({ canh: 8.1722, day: 10.1313, to: TO, ho: HO }, (c, s) => (s.startsWith("fill") ? mang("set", SETT, c) : mang("set", SET, c) + net("set", SET, c))),
};
