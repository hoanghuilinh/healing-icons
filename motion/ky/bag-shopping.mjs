import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TUI = "M5.334 4.75H12.667C13.704 4.75 14.57 5.543 14.659 6.577L15.311 14.077C15.413 15.246 14.491 16.25 13.319 16.25H4.681C3.508 16.25 2.587 15.245 2.689 14.077L3.341 6.577C3.431 5.543 4.297 4.75 5.334 4.75Z";
// Hai chân quai vẽ dài thêm xuống trong lòng túi, phần sau miệng túi bị che: quai rút lên hay tụt xuống đều liền với túi.
const QUAI = "M6.75 10V3a2.25 2.25 0 0 1 4.5 0v7", QUAIK = "M7.5 3a1.5 1.5 0 0 1 3 0v7H12V3a3 3 0 0 0-6 0v7h1.5z";
const che = (y) => den("tui", `M4 ${y}h10V17H4z`);
export default {
  y: "Quai tụt xuống lấy đà rồi bị xách giật lên trước, túi nhấc theo sau, đu lệch quanh quai rồi đặt xuống, đáy bẹp nhẹ và quai chùng lại",
  spec: spec(920, {
    root: { o: "9 .75", ty: "160O .7, 350O .12, 600G .1, 690G 0", r: "190G 0, 400G 9.5, 570G -4.5, 690G 0", tx: "190G 0, 400G .45, 570G -.3, 690G 0" },
    tui: { o: "9 17", ty: "220L 0, 400O -.55, 580G -.45, 690F 0", sy: "160O .88, 220L .88, 380O 1.01, 600G 1, 720O .92, 900G 1", sx: "160O 1.04, 220L 1.04, 380O .99, 600G 1, 720O 1.03, 900G 1" },
    quai: { o: "9 4.75", ty: "160O 3.1, 310O 0, 590G 0, 730G 1.9, 900G 0" },
  }, { tron: true }),
  ve: {
    outline: khoet(che(5), net("quai", QUAI, 2)) + net("tui", TUI),
    "outline-duo": mang("tui", TUI, 2, 'opacity=".3"') + khoet(che(5), net("quai", QUAI)) + net("tui", TUI),
    fill: mang("quai", QUAIK, 2) + mang("tui", "M15.406,6.512c-.125-1.432-1.302-2.512-2.739-2.512H5.333c-1.437,0-2.615,1.08-2.739,2.512l-.652,7.5c-.067,.766,.193,1.53,.712,2.097s1.258,.892,2.027,.892H13.318c.769,0,1.508-.325,2.027-.892s.779-1.331,.712-2.097l-.652-7.5Z"),
    "fill-duo": mang("tui", "M15.4065 6.512C15.2815 5.08 14.1045 4 12.6675 4H5.3335C3.8965 4 2.7185 5.08 2.5945 6.512L1.9425 14.012C1.8755 14.778 2.1355 15.542 2.6545 16.109C3.1735 16.676 3.9125 17.001 4.6815 17.001H13.3185C14.0875 17.001 14.8265 16.676 15.3455 16.109C15.8645 15.542 16.1245 14.778 16.0575 14.012L15.4055 6.512H15.4065Z", 2, 'opacity=".4"') + khoet(che(4), mang("quai", QUAIK)),
  },
};
