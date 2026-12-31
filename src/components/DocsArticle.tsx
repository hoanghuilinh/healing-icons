import Link from "next/link";
import { cn } from "@/lib/utils";
import { CONTAINER, TOTAL_ICONS } from "@/lib/site";
import { getIcon } from "@/lib/icons.server";
import { CodeCopy } from "@/components/CodeCopy";
import { PackagesDemo, type DemoIcon } from "@/components/PackagesDemo";

// Nội dung trang Docs, hai ngôn ngữ (/docs/ tiếng Anh, /docs/vi/ tiếng Việt). Sửa nội dung thì sửa cả hai.
export type DocsLang = "en" | "vi";

const C = ({ children }: { children: React.ReactNode }) => <code className="font-mono text-sm text-foreground">{children}</code>;

const Code = ({ children, vi }: { children: string; vi?: boolean }) => <CodeCopy code={children} lang={vi ? "vi" : "en"} />;

const total = TOTAL_ICONS.toLocaleString("en-US");
const SPRITE = `<!-- once, right after <body> -->\n<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n  <symbol id="hi-star" viewBox="0 0 24 24">...</symbol>\n  <symbol id="hi-heart" viewBox="0 0 24 24">...</symbol>\n</svg>\n\n<!-- anywhere -->\n<svg width="24" height="24" class="icon"><use href="#hi-star" /></svg>`;
const CSS = `.icon {\n  color: #059669;      /* main color */\n  --hi-c2: #34D399;    /* second tone in Duo styles */\n}`;
const REACT = `<StarIcon className="size-5 text-amber-500" aria-label="Favorite" />`;
const INSTALL = `npm i @healing-icons/react    # React 18+\nnpm i @healing-icons/vue      # Vue 3.3+\nnpm i @healing-icons/svelte   # Svelte 5`;
const PKG_REACT = `import { BellIcon } from "@healing-icons/react";            // Outline\nimport { HeartIcon } from "@healing-icons/react/fill-duo";\n\n<BellIcon size={24} animate="hover" title="Notifications" />\n<HeartIcon color="#059669" secondaryColor="#34D399" />`;
const PKG_VUE = `<script setup>\nimport { BellIcon } from "@healing-icons/vue";\n</script>\n\n<template>\n  <BellIcon :size="24" animate="hover" />\n</template>`;
const PKG_SVELTE = `<script>\n  import { BellIcon } from "@healing-icons/svelte";\n</script>\n\n<BellIcon size={24} animate="hover" />`;
const DEMO: DemoIcon[] = (
  [
    ["bell", "hover"],
    ["heart", "click"],
    ["circle-check", "mount"],
    ["refresh", "loop"],
  ] as const
).flatMap(([name, mode]) => {
  const b = getIcon(name)?.b;
  const body = b?.["outline-duo"] ?? b?.outline;
  return body ? [{ name, mode, body }] : [];
});
const PROPS: Record<DocsLang, [string, string, string][]> = {
  en: [
    ["size", "24", "Width and height in px"],
    ["color", "currentColor", "Main color"],
    ["secondaryColor", "color", "Second tone in Duo styles (--hi-c2)"],
    ["strokeWidth", "2", "Stroke width, Outline styles"],
    ["title", "", "Accessible name; without it the icon is hidden from screen readers"],
    ["animate", "\"none\"", "\"hover\", \"click\", \"mount\", \"loop\" or \"none\""],
  ],
  vi: [
    ["size", "24", "Rộng và cao (px)"],
    ["color", "currentColor", "Màu chính"],
    ["secondaryColor", "color", "Tông thứ hai ở style Duo (--hi-c2)"],
    ["strokeWidth", "2", "Độ dày nét, style Outline"],
    ["title", "", "Tên cho trình đọc màn hình; không có thì icon bị ẩn khỏi trình đọc"],
    ["animate", "\"none\"", "\"hover\", \"click\", \"mount\", \"loop\" hoặc \"none\""],
  ],
};
// Version đang có trên npm (shields.io đọc trực tiếp từ npm, luôn mới).
function NpmBadges() {
  return (
    <ul className="flex flex-wrap gap-2">
      {(["react", "vue", "svelte"] as const).map((f) => (
        <li key={f}>
          <a href={`https://www.npmjs.com/package/@healing-icons/${f}`} className="block rounded outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://img.shields.io/npm/v/@healing-icons/${f}?label=%40healing-icons%2F${f}&color=059669`}
              alt={`@healing-icons/${f} version on npm`}
              height={20}
              className="h-5 w-auto"
              loading="lazy"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
function PropsTable({ lang }: { lang: DocsLang }) {
  const head = lang === "vi" ? ["Prop", "Mặc định", "Ý nghĩa"] : ["Prop", "Default", "Description"];
  return (
    <div tabIndex={0} aria-label={lang === "vi" ? "Bảng props" : "Props table"} className="overflow-x-auto rounded-xl border border-border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <table className="w-full min-w-[34rem] text-left text-sm">
        <thead className="bg-muted/40">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-3 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {PROPS[lang].map(([p, d, desc]) => (
            <tr key={p} className="border-t border-border">
              <td className="px-3 py-2 align-top">
                <C>{p}</C>
              </td>
              <td className="px-3 py-2 align-top font-mono text-xs whitespace-nowrap text-muted-foreground">{d}</td>
              <td className="px-3 py-2 text-muted-foreground">{desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
const UPGRADE: Record<DocsLang, { head: [string, string]; rows: [React.ReactNode, React.ReactNode][] }> = {
  en: {
    head: ["0.x", "1.0"],
    rows: [
      [<>Component names, e.g. <C>BellIcon</C></>, "Unchanged, in all 4 styles"],
      [<C key="a">/glyph-duo</C>, <><C>/fill-duo</C> (the old path still works)</>],
      [<><C>animations.css</C> and classes like <C>hi-spin</C></>, <>The <C>animate</C> prop: <C>hover</C>, <C>click</C>, <C>mount</C>, <C>loop</C></>],
      [<C key="a">@healing-icons/react/outline/BellIcon</C>, <C key="b">@healing-icons/react/outline/bell</C>],
      [<><C>HealingIconsProvider</C>, <C>createHealingIcons</C></>, "Removed: pass props, or wrap the icon in your own component"],
      [<><C>DynamicIcon</C>, <C>/dynamic</C></>, <>Removed: import icons by name, or fetch <C>/svg/&lt;style&gt;/&lt;name&gt;.svg</C></>],
      [<C key="a">absoluteStrokeWidth</C>, <>Removed: <C>strokeWidth</C> is in viewBox units (24), so use <C>px × 24 / size</C></>],
      [<><C>strokeWidth=&quot;2&quot;</C> (string)</>, <><C>strokeWidth={2}</C> (number)</>],
      [<>Types <C>Icon</C>, <C>IconName</C>, <C>IconStyle</C></>, <><C>HealingIcon</C>; the name list is in <C>/icons.json</C></>],
    ],
  },
  vi: {
    head: ["0.x", "1.0"],
    rows: [
      [<>Tên component, ví dụ <C>BellIcon</C></>, "Giữ nguyên, đủ 4 style"],
      [<C key="a">/glyph-duo</C>, <><C>/fill-duo</C> (đường dẫn cũ vẫn chạy)</>],
      [<><C>animations.css</C> và class như <C>hi-spin</C></>, <>Prop <C>animate</C>: <C>hover</C>, <C>click</C>, <C>mount</C>, <C>loop</C></>],
      [<C key="a">@healing-icons/react/outline/BellIcon</C>, <C key="b">@healing-icons/react/outline/bell</C>],
      [<><C>HealingIconsProvider</C>, <C>createHealingIcons</C></>, "Đã bỏ: truyền props, hoặc bọc icon trong component riêng của bạn"],
      [<><C>DynamicIcon</C>, <C>/dynamic</C></>, <>Đã bỏ: import icon theo tên, hoặc tải <C>/svg/&lt;style&gt;/&lt;tên&gt;.svg</C></>],
      [<C key="a">absoluteStrokeWidth</C>, <>Đã bỏ: <C>strokeWidth</C> tính theo viewBox (24), nên dùng <C>px × 24 / size</C></>],
      [<><C>strokeWidth=&quot;2&quot;</C> (chuỗi)</>, <><C>strokeWidth={2}</C> (số)</>],
      [<>Kiểu <C>Icon</C>, <C>IconName</C>, <C>IconStyle</C></>, <><C>HealingIcon</C>; danh sách tên ở <C>/icons.json</C></>],
    ],
  },
};
function UpgradeTable({ lang }: { lang: DocsLang }) {
  const t = UPGRADE[lang];
  return (
    <div tabIndex={0} aria-label={lang === "vi" ? "Bảng thay đổi từ 0.x lên 1.0" : "Changes from 0.x to 1.0"} className="overflow-x-auto rounded-xl border border-border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <table className="w-full table-fixed text-left text-sm [overflow-wrap:anywhere]">
        <thead className="bg-muted/40">
          <tr>
            {t.head.map((h) => (
              <th key={h} scope="col" className="px-3 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map(([a, b], i) => (
            <tr key={i} className="border-t border-border">
              <td className="px-3 py-2 align-top text-muted-foreground">{a}</td>
              <td className="px-3 py-2 align-top text-muted-foreground">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
const lib = (text: string) => (
  <Link href="/icons/" className="text-foreground underline underline-offset-4">
    {text}
  </Link>
);
const skill = (text: string) => (
  <Link href="/skill/" className="text-foreground underline underline-offset-4">
    {text}
  </Link>
);
const kbd = <kbd className="rounded bg-muted px-1.5 font-sans text-xs">/</kbd>;

type Section = { id: string; title: string; body: React.ReactNode };

const CONTENT: Record<DocsLang, { title: string; lead: string; onPage: string; sections: Section[] }> = {
  en: {
    title: "Docs",
    lead: "Everything you need to use Healing Icons in your product.",
    onPage: "On this page",
    sections: [
      {
        id: "start",
        title: "Getting started",
        body: (
          <>
            <p>
              Open {lib("the icon library")}, search by name or meaning, then click an icon. You can copy it as SVG or as a React
              component, or download SVG and PNG files. To take several icons at once, press <strong className="text-foreground">Select</strong>,
              pick the icons and download them as a ZIP file.
            </p>
            <p>Press {kbd} anywhere in the library to jump to search.</p>
          </>
        ),
      },
      {
        id: "styles",
        title: "Styles",
        body: (
          <p>
            Every one of the {total} icons is drawn in up to four styles with the same name: Outline for everyday interface, Fill
            for selected or active states, and Outline Duo and Fill Duo for larger, more expressive spots such as empty states and
            feature cards.
          </p>
        ),
      },
      {
        id: "size",
        title: "Size and stroke",
        body: (
          <p>
            Icons sit on a 24 × 24 grid with a 2px stroke, rounded caps and rounded joins. They work well from 16px and look sharpest
            at 36px and 48px. Change the size with the width and height attributes; the viewBox stays{" "}
            <C>0 0 24 24</C>.
          </p>
        ),
      },
      {
        id: "color",
        title: "Color",
        body: (
          <>
            <p>
              Icons use <C>currentColor</C>, so they follow the text color of their parent. In Duo styles the second layer reads the{" "}
              <C>--hi-c2</C> variable and falls back to the main color.
            </p>
            <Code>{CSS}</Code>
          </>
        ),
      },
      {
        id: "react",
        title: "React",
        body: (
          <>
            <p>
              The React tab in the icon dialog gives you a ready component. Paste it into your project and pass any SVG props, for
              example a class name or an aria label.
            </p>
            <Code>{REACT}</Code>
          </>
        ),
      },
      {
        id: "packages",
        title: "npm packages",
        body: (
          <>
            <p>
              One component per icon for React, Vue and Svelte, in all 4 styles, with motion built in. Import only what you use; the
              rest is left out of your bundle.
            </p>
            <NpmBadges />
            <Code>{INSTALL}</Code>
            <p>
              Outline is the default entry. Other styles have their own path: <C>/outline-duo</C>, <C>/fill</C>, <C>/fill-duo</C>.
              Component names are the icon name in PascalCase plus <C>Icon</C>.
            </p>
            <Code>{PKG_REACT}</Code>
            <Code>{PKG_VUE}</Code>
            <Code>{PKG_SVELTE}</Code>
            <p>
              Every icon page has an <C>npm</C> tab with the import line for that icon and style, for example{" "}
              <Link href="/icons/bell/?tab=npm" className="text-foreground underline underline-offset-4">
                bell
              </Link>
              .
            </p>
            <PropsTable lang="en" />
            <p>Every icon has the same motion as on this site. Try the 4 modes:</p>
            <PackagesDemo icons={DEMO} lang="en" />
            <p>Animation stays still when the device asks for reduced motion.</p>
          </>
        ),
      },
      {
        id: "upgrade",
        title: "Upgrading",
        body: (
          <>
            <p>
              <strong className="font-medium text-foreground">From 1.x to 2.0:</strong> every icon moves from an 18 × 18 grid to 24 × 24. Names, imports and rendered sizes stay the same. If you pass{" "}
              <C>strokeWidth</C>, multiply it by 4/3 (<C>1.5</C> becomes <C>2</C>). If you wrap our SVG markup yourself, change the viewBox to <C>0 0 24 24</C> and copy the markup again.
            </p>
            <p>
              <strong className="font-medium text-foreground">From 0.x:</strong> 1.0 is a new API with motion built in. Imports such as <C>{'import { BellIcon } from "@healing-icons/react"'}</C> keep working; the rest changes as below. Update the package
              with <C>npm i @healing-icons/react@latest</C> (or <C>vue</C>, <C>svelte</C>).
            </p>
            <UpgradeTable lang="en" />
          </>
        ),
      },
      {
        id: "sprite",
        title: "SVG sprite",
        body: (
          <>
            <p>
              On the icons page, press Select, pick the icons you need and choose Copy sprite. You get one SVG with a <C>&lt;symbol&gt;</C>{" "}
              for each icon. Paste it once near the top of your page, then reuse any icon by its id, which is the icon name with a{" "}
              <C>hi-</C> prefix.
            </p>
            <Code>{SPRITE}</Code>
            <p>
              Sprite icons keep <C>currentColor</C> and <C>--hi-c2</C>, so the color rules above still apply. Pick the Black color before
              copying if you want to recolor them with CSS.
            </p>
          </>
        ),
      },
      {
        id: "2-5d",
        title: "2.5D icons",
        body: (
          <>
            <p>
              The <Link href="/2-5d/" className="text-foreground underline underline-offset-4">2.5D set</Link> is a separate collection in full color, drawn in a 24 × 24 box. Colors are part of the
              drawing, so <C>currentColor</C>, styles and motion do not apply. Use it at 32px and up, for empty states, feature cards and
              onboarding.
            </p>
            <Code>{`<img src="https://healing-icons.vercel.app/svg-2-5d/rocket.svg" width="48" height="48" alt="" />`}</Code>
            <p>
              Every file lives at <C>/svg-2-5d/&lt;name&gt;.svg</C> and the full list at <C>/icons-2-5d.json</C>. Gradient ids start with the icon
              name, so several icons can be inlined on one page. The set is not in the npm packages yet.
            </p>
          </>
        ),
      },
      {
        id: "3d",
        title: "3D icons",
        body: (
          <>
            <p>
              The <Link href="/3d/" className="text-foreground underline underline-offset-4">3D set</Link> comes as images in two styles, Clay and Armor, with a transparent background. Open an icon to
              rotate it: the PNG you download keeps the angle on screen. Use it at 48px and up.
            </p>
            <Code>{`<img src="https://healing-icons.vercel.app/img-3d/clay/rocket.webp" width="96" height="96" alt="" />`}</Code>
            <p>
              Files live at <C>/img-3d/&lt;style&gt;/&lt;name&gt;.webp</C> (1024px) and <C>/img-3d/&lt;style&gt;/256/&lt;name&gt;.webp</C>, the full list at{" "}
              <C>/icons-3d.json</C>. Icons marked <C>front</C> in that list (symbols such as arrow, check mark and warning) also have a straight-on view at{" "}
              <C>/img-3d/&lt;style&gt;/front/&lt;name&gt;.webp</C>. The set is not in the npm packages.
            </p>
          </>
        ),
      },
      {
        id: "skill",
        title: "AI skill",
        body: (
          <p>
            Working with Claude or another coding agent? Install the {skill("Healing Icons skill")} and the agent will pick icons from this
            library, fetch the SVG from <C>/svg/&lt;style&gt;/&lt;name&gt;.svg</C> and inline it with <C>currentColor</C>. Animated versions
            (CSS only, looping) are at <C>/svg-animated/&lt;style&gt;/&lt;name&gt;.svg</C>, Lottie JSON for apps at{" "}
            <C>/lottie/&lt;style&gt;/&lt;name&gt;.json</C>. The full catalog is at <C>/icons.json</C>.
          </p>
        ),
      },
      {
        id: "license",
        title: "License",
        body: (
          <p>
            Healing Icons is released under the MIT License, for both the icon files and the code. You can use, copy, modify and
            distribute the icons in personal and commercial projects. Attribution is welcome but not required.
          </p>
        ),
      },
    ],
  },
  vi: {
    title: "Hướng dẫn",
    lead: "Mọi điều cần biết để dùng Healing Icons trong sản phẩm của bạn.",
    onPage: "Trong trang này",
    sections: [
      {
        id: "start",
        title: "Bắt đầu",
        body: (
          <>
            <p>
              Mở {lib("thư viện icon")}, tìm theo tên hoặc ý nghĩa (từ khoá tiếng Anh), rồi bấm vào một icon. Bạn có thể copy dạng SVG
              hoặc component React, hoặc tải file SVG và PNG. Muốn lấy nhiều icon một lúc, bấm <strong className="text-foreground">Select</strong>,
              chọn các icon rồi tải về dạng file ZIP.
            </p>
            <p>Bấm {kbd} ở bất kỳ đâu trong thư viện để nhảy tới ô tìm kiếm.</p>
          </>
        ),
      },
      {
        id: "styles",
        title: "Kiểu icon",
        body: (
          <p>
            Mỗi icon trong {total} icon có tối đa bốn kiểu, cùng một tên: Outline cho giao diện hằng ngày, Fill cho trạng thái đang
            chọn hoặc đang bật, còn Outline Duo và Fill Duo cho chỗ lớn, cần biểu cảm hơn như màn hình trống hay thẻ giới thiệu tính
            năng.
          </p>
        ),
      },
      {
        id: "size",
        title: "Kích thước và nét",
        body: (
          <p>
            Icon nằm trên lưới 24 × 24, nét 2px, đầu nét và góc nối bo tròn. Icon dùng tốt từ 16px và sắc nét nhất ở 36px và
            48px. Đổi kích thước bằng thuộc tính width và height; viewBox giữ nguyên <C>0 0 24 24</C>.
          </p>
        ),
      },
      {
        id: "color",
        title: "Màu",
        body: (
          <>
            <p>
              Icon dùng <C>currentColor</C> nên theo màu chữ của phần tử cha. Ở kiểu Duo, lớp thứ hai đọc biến <C>--hi-c2</C>, không có
              thì dùng màu chính.
            </p>
            <Code vi>{CSS}</Code>
          </>
        ),
      },
      {
        id: "react",
        title: "React",
        body: (
          <>
            <p>
              Tab React trong hộp thoại icon cho sẵn một component. Dán vào dự án rồi truyền bất kỳ thuộc tính SVG nào, ví dụ class
              hoặc aria-label.
            </p>
            <Code vi>{REACT}</Code>
          </>
        ),
      },
      {
        id: "packages",
        title: "npm packages",
        body: (
          <>
            <p>
              Mỗi icon là một component cho React, Vue và Svelte, đủ 4 style, có sẵn chuyển động. Chỉ import icon cần dùng; phần
              còn lại không vào bundle.
            </p>
            <NpmBadges />
            <Code vi>{INSTALL}</Code>
            <p>
              Outline là mặc định. Style khác có đường dẫn riêng: <C>/outline-duo</C>, <C>/fill</C>, <C>/fill-duo</C>. Tên
              component là tên icon dạng PascalCase thêm <C>Icon</C>.
            </p>
            <Code vi>{PKG_REACT}</Code>
            <Code vi>{PKG_VUE}</Code>
            <Code vi>{PKG_SVELTE}</Code>
            <p>
              Trang của mỗi icon có tab <C>npm</C> với dòng import đúng icon và style đó, ví dụ{" "}
              <Link href="/icons/bell/?tab=npm" className="text-foreground underline underline-offset-4">
                bell
              </Link>
              .
            </p>
            <PropsTable lang="vi" />
            <p>Mọi icon chuyển động giống hệt trên website. Thử 4 kiểu:</p>
            <PackagesDemo icons={DEMO} lang="vi" />
            <p>Máy bật giảm chuyển động thì icon đứng yên.</p>
          </>
        ),
      },
      {
        id: "upgrade",
        title: "Nâng cấp",
        body: (
          <>
            <p>
              <strong className="font-medium text-foreground">Từ 1.x lên 2.0:</strong> mọi icon chuyển từ lưới 18 × 18 sang 24 × 24. Tên, dòng import và cỡ hiển thị giữ nguyên. Nếu bạn truyền{" "}
              <C>strokeWidth</C>, hãy nhân 4/3 (<C>1.5</C> thành <C>2</C>). Nếu bạn tự bọc phần thân SVG, đổi viewBox thành <C>0 0 24 24</C> và chép lại phần thân.
            </p>
            <p>
              <strong className="font-medium text-foreground">Từ 0.x:</strong> 1.0 là API mới, có sẵn chuyển động. Dòng import như <C>{'import { BellIcon } from "@healing-icons/react"'}</C> vẫn chạy; phần còn lại đổi như bảng dưới. Cập nhật gói bằng{" "}
              <C>npm i @healing-icons/react@latest</C> (hoặc <C>vue</C>, <C>svelte</C>).
            </p>
            <UpgradeTable lang="vi" />
          </>
        ),
      },
      {
        id: "sprite",
        title: "SVG sprite",
        body: (
          <>
            <p>
              Ở trang icon, bấm Select, chọn các icon cần dùng rồi bấm Copy sprite. Bạn nhận một file SVG, mỗi icon là một <C>&lt;symbol&gt;</C>.
              Dán một lần ở đầu trang, rồi dùng lại icon bất kỳ theo id: tên icon thêm tiền tố <C>hi-</C>.
            </p>
            <Code vi>{SPRITE}</Code>
            <p>
              Icon trong sprite vẫn dùng <C>currentColor</C> và <C>--hi-c2</C> nên cách đổi màu ở trên vẫn đúng. Muốn đổi màu bằng CSS
              thì chọn màu Black trước khi copy.
            </p>
          </>
        ),
      },
      {
        id: "2-5d",
        title: "Icon 2.5D",
        body: (
          <>
            <p>
              <Link href="/2-5d/" className="text-foreground underline underline-offset-4">Bộ 2.5D</Link> là bộ riêng, nhiều màu, vẽ trong khung 24 × 24. Màu nằm sẵn trong hình nên không dùng{" "}
              <C>currentColor</C>, không có 4 style và chuyển động. Hợp với cỡ từ 32px trở lên: màn hình trống, thẻ tính năng, onboarding.
            </p>
            <Code vi>{`<img src="https://healing-icons.vercel.app/svg-2-5d/rocket.svg" width="48" height="48" alt="" />`}</Code>
            <p>
              Mỗi file ở <C>/svg-2-5d/&lt;tên&gt;.svg</C>, danh sách đầy đủ ở <C>/icons-2-5d.json</C>. Id của gradient có tên icon ở đầu, nên
              chèn nhiều icon vào cùng một trang không bị lẫn màu. Bộ này chưa có trong gói npm.
            </p>
          </>
        ),
      },
      {
        id: "3d",
        title: "Icon 3D",
        body: (
          <>
            <p>
              <Link href="/3d/" className="text-foreground underline underline-offset-4">Bộ 3D</Link> là ảnh nền trong suốt, có hai phong cách Clay (đất sét) và Armor (giáp máy). Mở một icon để xoay: file PNG
              tải về giữ đúng góc đang xem. Hợp với cỡ từ 48px trở lên.
            </p>
            <Code vi>{`<img src="https://healing-icons.vercel.app/img-3d/clay/rocket.webp" width="96" height="96" alt="" />`}</Code>
            <p>
              File ở <C>/img-3d/&lt;phong cách&gt;/&lt;tên&gt;.webp</C> (1024px) và <C>/img-3d/&lt;phong cách&gt;/256/&lt;tên&gt;.webp</C>, danh sách đầy đủ ở{" "}
              <C>/icons-3d.json</C>. Icon có <C>front</C> trong danh sách đó (các ký hiệu như mũi tên, dấu tích, cảnh báo) có thêm ảnh nhìn thẳng ở{" "}
              <C>/img-3d/&lt;phong cách&gt;/front/&lt;tên&gt;.webp</C>. Bộ này không có trong gói npm.
            </p>
          </>
        ),
      },
      {
        id: "skill",
        title: "Skill cho AI",
        body: (
          <p>
            Dùng Claude hoặc AI viết code khác? Cài {skill("skill Healing Icons")} để AI tự chọn icon trong bộ này, lấy SVG từ{" "}
            <C>/svg/&lt;style&gt;/&lt;tên&gt;.svg</C> và chèn thẳng vào code với <C>currentColor</C>. Bản có chuyển động (chỉ CSS, chạy lặp) ở{" "}
            <C>/svg-animated/&lt;style&gt;/&lt;tên&gt;.svg</C>, Lottie JSON cho app ở <C>/lottie/&lt;style&gt;/&lt;tên&gt;.json</C>. Danh sách đầy đủ ở{" "}
            <C>/icons.json</C>.
          </p>
        ),
      },
      {
        id: "license",
        title: "Giấy phép",
        body: (
          <p>
            Healing Icons phát hành theo giấy phép MIT, cho cả file icon lẫn code. Bạn được dùng, sao chép, chỉnh sửa và phân phối icon
            trong dự án cá nhân và thương mại. Ghi nguồn thì rất vui, nhưng không bắt buộc.
          </p>
        ),
      },
    ],
  },
};

/** Trang Docs: mục lục bên trái, nút đổi ngôn ngữ, nội dung theo `lang`. */
export function DocsArticle({ lang }: { lang: DocsLang }) {
  const t = CONTENT[lang];
  return (
    <main lang={lang} className={cn(CONTAINER, "grid gap-10 py-10 lg:grid-cols-[14rem_minmax(0,1fr)]")}>
      <nav aria-label={t.onPage} className="hidden lg:block">
        <ul className="sticky top-20 space-y-1 text-sm">
          {t.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="block rounded-lg px-2.5 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <article className="min-w-0 max-w-2xl space-y-12 [&_h2]:scroll-mt-20 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_p]:leading-7 [&_p]:text-muted-foreground [&_section]:space-y-4">
        <header className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-4xl font-semibold tracking-tight">{t.title}</h1>
            <nav aria-label="Language" className="flex rounded-xl bg-muted p-1 text-[13px] font-medium">
              {(
                [
                  ["en", "English", "/docs/"],
                  ["vi", "Tiếng Việt", "/docs/vi/"],
                ] as const
              ).map(([code, label, href]) => (
                <Link
                  key={code}
                  href={href}
                  lang={code}
                  hrefLang={code}
                  aria-current={lang === code ? "page" : undefined}
                  className="rounded-lg px-3 py-1.5 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          <p className="text-lg">{t.lead}</p>
        </header>
        {t.sections.map((s) => (
          <section key={s.id}>
            <h2 id={s.id}>{s.title}</h2>
            {s.body}
          </section>
        ))}
      </article>
    </main>
  );
}
