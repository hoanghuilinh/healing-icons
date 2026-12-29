import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const NAP = "M1.75 6.75c0-.728.396-1.361 1.034-1.713L8.517 1.874c.301-.166.665-.166.966 0l5.733 3.163c.638.352 1.034.984 1.034 1.713", THAN = "M16.25 6.754v6.496c0 1.105-.895 2-2 2H3.75c-1.105 0-2-.895-2-2V6.75l6.815 3.29c.275.133.595.133.869 0l6.815-3.29z";
const THANT = "M1 6.75v6.5C1 14.767 2.233 16 3.75 16h10.5c1.517 0 2.75-1.233 2.75-2.75v-6.5l-1.59-.427-6.303 3.042a.25.25 0 0 1-.216 0L2.59 6.323z";
const NAPT = "M15.578 4.382 9.846 1.218a1.75 1.75 0 0 0-1.691 0L2.422 4.382C1.531 4.873 1 5.758 1 6.751v.6l1.59-1.028c.101-.258.286-.479.557-.628l5.733-3.163a.25.25 0 0 1 .242 0l5.732 3.163c.27.149.455.371.557.628L17 7.351v-.6c0-.993-.531-1.878-1.422-2.369";
const THAND = "M16.77 5.66 9.106 9.365a.25.25 0 0 1-.215 0L1.23 5.662A2.7 2.7 0 0 0 1 6.748v6.502A2.75 2.75 0 0 0 3.75 16h10.5A2.75 2.75 0 0 0 17 13.25v-6.5c0-.389-.082-.757-.23-1.09";
const NAPD = "M9.845 1.217a1.75 1.75 0 0 0-1.69 0L2.422 4.38A2.75 2.75 0 0 0 1.23 5.662l7.661 3.703a.25.25 0 0 0 .216 0L16.77 5.66a2.75 2.75 0 0 0-1.192-1.28z";
// Tờ thư chỉ có lúc chạy, lúc nghỉ nằm trọn dưới mép trước. Mặt nạ đi theo thân: từ mép trước trở xuống không thấy thư.
const THU = "M4.25 27V12.65a1.25 1.25 0 0 1 1.25-1.25h7a1.25 1.25 0 0 1 1.25 1.25V27", LONG = "M1.75 6.75 8.565 10.04c.275.133.595.133.869 0L16.25 6.75V45H1.75z", LONGD = "M1 5.55 8.891 9.365a.25.25 0 0 0 .215 0L17 5.55V45H1z";
const thu = (l = LONG) => khoet(den("than", l), net("thu", THU, 1, AN), "t");
// Nắp ở sau tờ thư: phần bị thư che thì ẩn, chỗ cắt nằm dưới viền thư nên không có đầu nét hở.
const sau = (k, them = "") => khoet(den("thu", THU + "z") + them, k, "n");
export default {
  y: "Phong bì thụp xuống, lá thư vọt lên khỏi miệng cao hơn cả nắp, dừng một nhịp rồi tụt vào làm phong bì lún",
  spec: spec(920, {
    than: { o: "9 16", ty: "130O .3, 310O 1.5, 440G 1.35, 590F 1.4, 740O -.15, 860G 0", sy: "130O .9, 310O 1, 580L 1, 650O .92, 780G 1.015, 880G 1", sx: "130O 1.04, 310O .99, 580L .99, 650O 1.04, 780G 1" },
    nap: { o: "9 6.75", up: "than", ty: "130O .5, 310O 1.5, 440G 1.5, 640G .2, 780G 0" },
    thu: { o: "9 12", ty: "90L 0, 310O -9.55, 440G -9.2, 590F 0", op: "0L 0, 89L 0, 90L 1, 600L 1, 601L 0" },
  }, { tron: true }),
  ve: {
    outline: sau(net("nap", NAP, 2)) + thu() + net("than", THAN),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + sau(net("nap", NAP)) + thu() + net("than", THAN),
    fill: sau(mang("nap", NAPT)) + thu() + mang("than", THANT),
    "fill-duo": mang("than", THAND, 2, 'opacity=".4"') + sau(mang("nap", NAPD), den("than", "M1 5.63 8.891 9.445a.25.25 0 0 0 .215 0L17 5.63V45H1z")) + thu(LONGD),
  },
};
