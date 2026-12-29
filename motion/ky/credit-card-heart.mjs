import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Thẻ dùng chung cho họ credit-card-*: thân (khung, dải từ, nền) là một tấm cứng mỏng, vạch số là phần duy nhất trượt trên thẻ.
const DAI = "M1.75 7.25H16.25", SO = "M4.25 11.25H7.25", DAIT = "M17 5.75C17 4.233 15.767 3 14.25 3H3.75C2.233 3 1 4.233 1 5.75V6.5H17Z", DAID = "M17 6.5H1V8H17Z";
export const HO_TRON = { tron: true };
/** Thẻ bị dấu hích lúc t (ms), tới đỉnh sau dai ms, giữ giu ms: bật chéo 8 độ quanh góc dưới trái, rơi đập xuống, quá lo độ rồi yên.
 *  Vạch số ở lại phía sau (trượt về phải trên mặt thẻ), trễ 30 ms, thẻ đập xuống thì văng về, nảy lại một chút. so: quãng trượt; sot: quãng trượt ở Fill, nơi mặt thẻ giữa vạch số và lỗ quanh dấu hẹp hơn. */
export const batThe = (t, { dai = 150, giu = 50, goc = 8, lo = 1.1, so = 1.1, sot = so } = {}) => {
  const dinh = t + dai, roi = dinh + giu, cham = roi + 150;
  const truot = (k) => ({ o: "5.75 11.25", up: "than", tx: `${t + 30}L 0, ${dinh + 30}S ${k}, ${roi + 40}G ${+(k * 0.9).toFixed(2)}, ${cham + 20}F 0, ${cham + 80}O ${+(k * 0.16).toFixed(2)}, ${cham + 170}G 0` });
  return {
    than: { o: "3.75 15", r: `${t}L 0, ${dinh}S ${-goc}, ${roi}G ${+(-goc * 0.95).toFixed(2)}, ${cham}F ${lo}, ${cham + 130}G 0`, tx: `${t}L 0, ${dinh}S .4, ${roi}G .38, ${cham}F 0` },
    so: truot(so), sot: truot(sot),
  };
};
/** Bốn style. khung: viền bản nét; nen: nền đã khoét sẵn của Outline Duo; mat, matd: mặt thẻ đã khoét quanh dấu ở Fill, Fill Duo (không có lỗ vạch số); daid: dải từ Fill Duo; x: đầu phải vạch số bản Fill.
 *  ho, hoD: lỗ đi theo dấu; phu, phut, phutD: dấu ở bản nét, Fill, Fill Duo. */
export const the = ({ khung, nen, mat, matd, daid = DAID, x = 7.25, ho, hoD = ho, phu, phut = phu, phutD = phut }) => {
  const so = (part, a, c) => `<path data-part="${part}" fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round" d="M4.25 11.25H${a}"/>`;
  return {
    outline: net("than", DAI) + net("so", SO) + net("than", khung) + phu(2),
    "outline-duo": mang("than", nen, 2, 'opacity=".3"') + net("than", DAI) + net("so", SO) + net("than", khung) + phu(1),
    fill: mang("than", DAIT) + khoet(ho + so("sot", x, "#000"), mang("than", mat)) + phut(2),
    "fill-duo": khoet(hoD, mang("than", matd, 2, 'opacity=".4"')) + mang("than", daid) + so("so", 7.25, "currentColor") + phutD(1),
  };
};
const TIM = "M13.781 15.947C13.919 16.018 14.08 16.018 14.218 15.947C14.947 15.573 17.249 14.217 17.249 12.013C17.253 11.045 16.458 10.256 15.472 10.25C14.879 10.257 14.328 10.551 13.999 11.036C13.67 10.552 13.118 10.258 12.526 10.25C11.541 10.256 10.746 11.044 10.749 12.013C10.749 14.218 13.053 15.573 13.781 15.947Z";
const TIMT = "M13.7311 16.6831C13.9009 16.7723 14.0992 16.7723 14.269 16.6831C15.1662 16.2116 18 14.5021 18 11.7224C18.0044 10.5016 17.0263 9.5074 15.8134 9.5C15.0837 9.5094 14.4054 9.88 14 10.4907C13.5946 9.88 12.9163 9.5094 12.1866 9.5C10.9737 9.5074 9.99561 10.5016 10 11.7224C10 14.5021 12.8339 16.2115 13.7311 16.6831Z";
// Tim phồng cao nhiều hơn ngang; mép phải chạm 18 nên giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Tim bóp lại rồi đập thình một nhịp thật mạnh, hích tấm thẻ bật chéo quanh góc dưới trái, vạch số trượt trễ theo quán tính, rồi thẻ đập xuống nằm yên",
  spec: spec(880, {
    dau: { o: "14 13.1", sx: "150O .86, 180L .86, 345S .97, 400G .97, 550G .96, 700G 1", sy: "150O .8, 180L .8, 345S 1.17, 400G 1.17, 550G .94, 700G 1", r: "150O -9, 180L -9, 345S 3, 400G 3, 550G -1, 700G 0", tx: "150O -.1, 180L -.1, 345S -.2, 400G -.2, 550G -.12, 874L -.1, 879L 0", ty: "150O .3, 180L .3, 345S -.3, 400G -.3, 550G .1, 700G 0" },
    ...batThe(230, { so: 0.7, sot: 0.5 }),
  }, HO_TRON),
  ve: the({
    khung: "M16.25 7.25V5.75C16.25 4.646 15.355 3.75 14.25 3.75H3.75C2.645 3.75 1.75 4.646 1.75 5.75V12.25C1.75 13.354 2.645 14.25 3.75 14.25H8.1765",
    nen: "M12.5 8.0015V7.25H1.75V12.25C1.75 13.355 2.645 14.25 3.75 14.25H8.67059C8.82939 14.25 8.89959 14.0497 8.85999 13.9466C8.63619 13.3653 8.49911 12.722 8.49911 12.0132C8.49321 9.8198 10.2862 8.0215 12.5 8.0015Z",
    mat: "M8.5 11.7222C8.4926 9.7881 10.2854 8.2685 12.1777 8.1V8H1V12.25C1 13.7681 2.2305 15 3.75 15H9.5507C8.94 14.0981 8.5 13.0078 8.5 11.7222Z",
    matd: "m12.25,8h4.75v-2.25c0-1.519-1.231-2.75-2.75-2.75H3.75c-1.519,0-2.75,1.231-2.75,2.75v6.5c0,1.519,1.231,2.75,2.75,2.75h5.8002c-.6105-.9019-1.0502-1.9917-1.0502-3.2769-.0068-2.0376,1.6436-3.71,3.6777-3.7231.0244.0002.0723,0,.0723,0Z",
    x: 6.75,
    ho: den("dau", TIMT, 'stroke="#000" stroke-width="2.6" stroke-linejoin="round"'),
    phu: (c) => (c === 1 ? mang("dau", TIM, 2, 'opacity=".3"') : "") + net("dau", TIM, c),
    phut: (c) => mang("dau", TIMT, c),
  }),
};
