import { spec, net, mang, khoet } from "./_dung.mjs";
const DUOI = "M11.75 10.2493L7.25 16.25L7.7531 14.4891", TREN = "M8.75 9.25H4.466C4.118 9.25 3.877 8.904 3.997 8.578L6.38 2.078C6.452 1.881 6.64 1.75 6.849 1.75H11.019C11.371 1.75 11.612 2.103 11.485 2.431L10 6.25H11.75", VACH = "M16 2L2 16";
const NEN = "M8.77715 9.25L11.7495 6.25H10L11.485 2.431C11.612 2.103 11.371 1.75 11.019 1.75H6.849C6.64 1.75 6.452 1.881 6.38 2.078L3.997 8.578C3.877 8.904 4.118 9.25 4.466 9.25H8.77715Z";
const TRENT = "M12.5 5.5H11.0963L12.1844 2.70181C12.5011 1.88388 11.8998 1 11.019 1H6.84901C6.32578 1 5.8563 1.32701 5.67585 1.81984L3.29298 8.31947C2.99323 9.13488 3.59645 10 4.46602 10H7.99997L12.5 5.5Z", DUOIT = "M14.9065 6.27548L7.08524 14.0968L6.52889 16.044C6.42953 16.3917 6.59252 16.7609 6.91647 16.9218C7.24042 17.0826 7.63302 16.9894 7.85003 16.7L14.7505 7.49943C15.0372 7.11638 15.0638 6.65717 14.9065 6.27548Z";
// Nửa trên luôn bị chặn ở vạch: phần chui quá vạch bị cắt ngay dưới thân vạch, nên không lòi sang khe hở.
const CHAN = '<path fill="#000" d="M20.45-2L-1.55 20H30V-2Z"/>';
const nua = (x) => khoet(CHAN, x);
// Vạch chỉ rút phần đuôi, lúc nào cũng còn cắt trọn thân sét.
export default {
  y: "Sét rướn lên lấy đà rồi phóng xuống, vạch chéo chém theo chặn đứng giữa đường, nửa trên khựng lại bật ngửa ra sau, nửa mũi văng trễ hơn rồi cả hai khớp về",
  spec: spec(840, {
    tren: { o: "10.25 7.75", tx: "165O .5, 215G .5, 335F -.85, 352L -.85, 445O .5, 485G .5, 640G -.08, 770G 0", ty: "165O -.5, 215G -.5, 335F .85, 352L .85, 445O -.6, 485G -.6, 640G .08, 770G 0", r: "165O 2, 215G 2, 335F -1, 352L -1, 445O -11, 485G -11, 640G 1.5, 770G 0" },
    duoi: { o: "10.25 7.75", tx: "165O .5, 215G .5, 335F -.8, 365L -.8, 475O .95, 510G .95, 665G -.08, 790G 0", ty: "165O -.5, 215G -.5, 335F .8, 365L .8, 475O -.35, 510G -.35, 665G .08, 790G 0", r: "165O 2, 215G 2, 335F -1, 365L -1, 475O -7, 510G -7, 665G 1, 790G 0" },
    vach: { o: "9 9", d: "165O .36, 245L .36, 352F 0", tx: "165O .4, 245L .4, 352F -.4, 395O -.7, 600G .1, 720G 0", ty: "165O -.4, 245L -.4, 352F .4, 395O .7, 600G -.1, 720G 0" },
  }, { tron: true }),
  ve: {
    outline: net("duoi", DUOI) + nua(net("tren", TREN)) + net("vach", VACH, 2),
    "outline-duo": nua(mang("tren", NEN, 2, 'opacity=".3"') + net("tren", TREN)) + net("duoi", DUOI) + net("vach", VACH),
    fill: nua(mang("tren", TRENT)) + mang("duoi", DUOIT) + net("vach", VACH, 2),
    "fill-duo": nua(mang("tren", TRENT, 2, 'opacity=".4"')) + mang("duoi", DUOIT, 2, 'opacity=".4"') + net("vach", VACH),
  },
};
