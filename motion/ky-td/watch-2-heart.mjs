import { spec } from "./_td.mjs";
import goc, { day } from "../ky/watch-2-heart.mjs";
export default {
  y: "Tim đập hai nhịp như đang đo nhịp tim, nhịp sau mạnh hơn hẳn; mỗi nhịp vỏ phồng căng, dây hai đầu bị kéo vươn dài ra khỏi vỏ rồi chùng rút sâu vào",
  spec: spec(1060, {
    than: { o: "12 12", s: "160O .9, 190L .9, 325O 1.05, 445G .89, 475L .89, 625O 1.1, 685L 1.1, 845G .97, 990G 1" },
    tim: { o: "12 12.4", up: "than", s: "150O .82, 175L .82, 300O 1.2, 430G .82, 455L .82, 605O 1.42, 665L 1.42, 825G .94, 975G 1" },
    ...day("160O -.8, 195L -.8, 345O 1.1, 460G -.9, 490L -.9, 650O 2.4, 700L 2.4, 860G -.5, 1000G 0"),
  }, { tron: true }),
  ve: goc.ve,
};
