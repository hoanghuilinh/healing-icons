import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TIM = "M11.7306 15.932C11.9 16.0227 12.0986 16.0227 12.268 15.932 13.1653 15.4547 15.9987 13.7253 15.9987 10.9147 16.0027 9.68 15.0253 8.6747 13.812 8.6667 13.0826 8.676 12.404 9.0507 11.9986 9.6693 11.5933 9.052 10.9146 8.6773 10.1853 8.6667 8.972 8.6747 7.9946 9.68 7.9986 10.9147 7.9986 13.7267 10.832 15.456 11.7293 15.932H11.7306Z";
const VO = "M17 4.3333H7C5.5272 4.3333 4.3333 5.5272 4.3333 7V17C4.3333 18.4728 5.5272 19.6667 7 19.6667H17C18.4728 19.6667 19.6667 18.4728 19.6667 17V7C19.6667 5.5272 18.4728 4.3333 17 4.3333Z", VOD = "M3.3333 7C3.3333 4.9749 4.9749 3.3333 7 3.3333H17C19.0251 3.3333 20.6667 4.9749 20.6667 7V17C20.6667 19.0251 19.0251 20.6667 17 20.6667H7C4.9749 20.6667 3.3333 19.0251 3.3333 17V7Z";
// Dây sát vỏ nên nhìn như một dải đặc: vẽ dải đặc chui xuống dưới vỏ, phần chui vào bị khoét, nên dây căng hay chùng đều không hở sọc.
const DAIT = "M8.5205 1.3333C7.7558 1.3333 7.0892 1.8537 6.9036 2.5955L5.8 7H18.2L17.0964 2.5957C16.9109 1.8534 16.244 1.3333 15.4795 1.3333H8.5205Z", DAID = "M8.5205 22.6667C7.756 22.6667 7.089 22.1463 6.9035 21.404L5.8 17H18.2L17.0963 21.4044C16.9107 22.1463 16.2441 22.6667 15.4795 22.6667H8.5205Z";
const doi = (s, f) => s.split(",").map((x) => x.replace(/(-?[\d.]+)\s*$/, (v) => +f(+v).toFixed(4))).join(", ");
/** Dây căng ra bao nhiêu đơn vị so với vỏ (số dương là ra xa), dùng cho cả hai đầu. */
export const day = (cang) => ({
  tren: { o: "12 2.3333", up: "than", ty: doi(cang, (v) => -v) }, duoi: { o: "12 21.6667", up: "than", ty: cang },
});
const veDay = (vo) => khoet(den("than", vo), mang("tren", DAIT) + mang("duoi", DAID));
export default {
  y: "Tim trên mặt đồng hồ đập hai nhịp như đang đo nhịp tim, nhịp sau mạnh hơn; mỗi nhịp vỏ phồng lên kéo dây hai đầu căng ra rồi chùng rút vào",
  spec: spec(920, {
    than: { o: "12 12", s: "140O .93, 165L .93, 285O 1.03, 390G .92, 415L .92, 545O 1.04, 595L 1.04, 735G .985, 860G 1" },
    tim: { o: "12 12.4", up: "than", s: "130O .84, 150L .84, 260O 1.2, 375G .84, 395L .84, 525O 1.4, 575L 1.4, 720G .94, 850G 1" },
    ...day("140O -.7, 170L -.7, 300O .5, 400G -.9, 425L -.9, 565O .6, 605L .6, 745G -.3, 870G 0"),
  }, { tron: true }),
  ve: {
    outline: mang("tim", TIM, 2) + veDay(VO) + net("than", VO),
    "outline-duo": mang("than", VO, 2, 'opacity=".3"') + mang("tim", TIM) + veDay(VO) + net("than", VO),
    fill: veDay(VO) + mang("tim", TIM, 2) + net("than", VO),
    "fill-duo": mang("than", VOD, 2, 'opacity=".4"') + veDay(VOD) + mang("tim", TIM),
  },
};
