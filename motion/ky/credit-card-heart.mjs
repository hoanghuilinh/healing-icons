import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Thẻ dùng chung cho họ credit-card-*: thân (khung, dải từ, nền) là một tấm cứng mỏng, vạch số là phần duy nhất trượt trên thẻ.
const DAI = "M2.3333 9.6667H21.6667", SO = "M5.6667 15H9.6667", DAIT = "M22.6667 7.6667C22.6667 5.644 21.0227 4 19 4H5C2.9773 4 1.3333 5.644 1.3333 7.6667V8.6667H22.6667Z", DAID = "M22.6667 8.6667H1.3333V10.6667H22.6667Z";
export const HO_TRON = { tron: true };
/** Thẻ bị dấu hích lúc t (ms), tới đỉnh sau dai ms, giữ giu ms: bật chéo 8 độ quanh góc dưới trái, rơi đập xuống, quá lo độ rồi yên.
 *  Vạch số ở lại phía sau (trượt về phải trên mặt thẻ), trễ 30 ms, thẻ đập xuống thì văng về, nảy lại một chút. so: quãng trượt; sot: quãng trượt ở Fill, nơi mặt thẻ giữa vạch số và lỗ quanh dấu hẹp hơn. */
export const batThe = (t, { dai = 150, giu = 50, goc = 8, lo = 1.1, so = 1.4667, sot = so } = {}) => {
  const dinh = t + dai, roi = dinh + giu, cham = roi + 150;
  const truot = (k) => ({ o: "7.6667 15", up: "than", tx: `${t + 30}L 0, ${dinh + 30}S ${k}, ${roi + 40}G ${+(k * 0.9).toFixed(2)}, ${cham + 20}F 0, ${cham + 80}O ${+(k * 0.16).toFixed(2)}, ${cham + 170}G 0` });
  return {
    than: { o: "5 20", r: `${t}L 0, ${dinh}S ${-goc}, ${roi}G ${+(-goc * 0.95).toFixed(2)}, ${cham}F ${lo}, ${cham + 130}G 0`, tx: `${t}L 0, ${dinh}S .5333, ${roi}G .5067, ${cham}F 0` },
    so: truot(so), sot: truot(sot),
  };
};
/** Bốn style. khung: viền bản nét; nen: nền đã khoét sẵn của Outline Duo; mat, matd: mặt thẻ đã khoét quanh dấu ở Fill, Fill Duo (không có lỗ vạch số); daid: dải từ Fill Duo; x: đầu phải vạch số bản Fill.
 *  ho, hoD: lỗ đi theo dấu; phu, phut, phutD: dấu ở bản nét, Fill, Fill Duo. */
export const the = ({ khung, nen, mat, matd, daid = DAID, x = 9.6667, ho, hoD = ho, phu, phut = phu, phutD = phut }) => {
  const so = (part, a, c) => `<path data-part="${part}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" d="M5.6667 15H${a}"/>`;
  return {
    outline: net("than", DAI) + net("so", SO) + net("than", khung) + phu(2),
    "outline-duo": mang("than", nen, 2, 'opacity=".3"') + net("than", DAI) + net("so", SO) + net("than", khung) + phu(1),
    fill: mang("than", DAIT) + khoet(ho + so("sot", x, "#000"), mang("than", mat)) + phut(2),
    "fill-duo": khoet(hoD, mang("than", matd, 2, 'opacity=".4"')) + mang("than", daid) + so("so", 9.6667, "currentColor") + phutD(1),
  };
};
const TIM = "M18.3747 21.2627C18.5587 21.3573 18.7733 21.3573 18.9573 21.2627C19.9293 20.764 22.9987 18.956 22.9987 16.0173C23.004 14.7267 21.944 13.6747 20.6293 13.6667C19.8387 13.676 19.104 14.068 18.6653 14.7147C18.2267 14.0693 17.4907 13.6773 16.7013 13.6667C15.388 13.6747 14.328 14.7253 14.332 16.0173C14.332 18.9573 17.404 20.764 18.3747 21.2627Z";
const TIMT = "M18.3081 22.2441C18.5345 22.3631 18.7989 22.3631 19.0253 22.2441C20.2216 21.6155 24 19.3361 24 15.6299C24.0059 14.0021 22.7017 12.6765 21.0845 12.6667C20.1116 12.6792 19.2072 13.1733 18.6667 13.9876C18.1261 13.1733 17.2217 12.6792 16.2488 12.6667C14.6316 12.6765 13.3275 14.0021 13.3333 15.6299C13.3333 19.3361 17.1119 21.6153 18.3081 22.2441Z";
// Tim phồng cao nhiều hơn ngang; mép phải chạm 24 nên giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Tim bóp lại rồi đập thình một nhịp thật mạnh, hích tấm thẻ bật chéo quanh góc dưới trái, vạch số trượt trễ theo quán tính, rồi thẻ đập xuống nằm yên",
  spec: spec(880, {
    dau: { o: "18.6667 17.4667", sx: "150O .86, 180L .86, 345S .97, 400G .97, 550G .96, 700G 1", sy: "150O .8, 180L .8, 345S 1.17, 400G 1.17, 550G .94, 700G 1", r: "150O -9, 180L -9, 345S 3, 400G 3, 550G -1, 700G 0", tx: "150O -.1333, 180L -.1333, 345S -.2667, 400G -.2667, 550G -.16, 874L -.1333, 879L 0", ty: "150O .4, 180L .4, 345S -.4, 400G -.4, 550G .1333, 700G 0" },
    ...batThe(230, { so: 0.5333, sot: 0.5333 }),
  }, HO_TRON),
  ve: the({
    khung: "M21.6667 9.6667V7.6667C21.6667 6.1947 20.4733 5 19 5H5C3.5267 5 2.3333 6.1947 2.3333 7.6667V16.3333C2.3333 17.8053 3.5267 19 5 19H10.902",
    nen: "M16.6667 10.6687V9.6667H2.3333V16.3333C2.3333 17.8067 3.5267 19 5 19H11.5608C11.7725 19 11.8661 18.7329 11.8133 18.5955C11.5149 17.8204 11.3321 16.9627 11.3321 16.0176C11.3243 13.0931 13.7149 10.6953 16.6667 10.6687Z",
    mat: "M11.3333 15.6296C11.3235 13.0508 13.7139 11.0247 16.2369 10.8V10.6667H1.3333V16.3333C1.3333 18.3575 2.974 20 5 20H12.7343C11.92 18.7975 11.3333 17.3437 11.3333 15.6296Z",
    matd: "m16.3333,10.6667h6.3333v-3c0-2.0253-1.6413-3.6667-3.6667-3.6667H5c-2.0253,0-3.6667,1.6413-3.6667,3.6667v8.6667c0,2.0253,1.6413,3.6667,3.6667,3.6667h7.7336c-.814-1.2025-1.4003-2.6556-1.4003-4.3692-.0091-2.7168,2.1915-4.9467,4.9036-4.9641.0325.0003.0964,0,.0964,0Z",
    x: 9,
    ho: den("dau", TIMT, 'stroke="#000" stroke-width="3.4667" stroke-linejoin="round"'),
    phu: (c) => (c === 1 ? mang("dau", TIM, 2, 'opacity=".3"') : "") + net("dau", TIM, c),
    phut: (c) => mang("dau", TIMT, c),
  }),
};
