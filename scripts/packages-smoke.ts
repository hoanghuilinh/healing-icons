// Thử 3 gói npm như người dùng thật: cài vào một dự án trống, bundle bằng esbuild, chạy trong Chromium.
// Mặc định thử bản local (npm pack từ packages/<tên>/, cần chạy npm run packages:build trước): bắt lỗi đóng gói
// (exports, files, types) trước khi phát hành. --from npm: thử bản đã phát hành trên npm (đúng version ở package.json).
// Kiểm tra: dòng import mỗi kiểu (gốc, /glyph-duo, một icon theo đường dẫn), 4 kiểu animate chạy, title / color /
// secondaryColor / strokeWidth, tree-shaking (chỉ icon được import vào bundle), types (tsc cho React, Vue),
// ví dụ React trong SKILL.md mục 6 (tsc), code mẫu Docs mục packages và code tab npm
// (React: tsc; Vue, Svelte: chạy thật).
// Chạy: npm run packages:smoke [-- --from npm [--latest]] [-- react vue svelte]. Cần Playwright như motion:verify.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = path.resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const fromNpm = args.includes("--from") && args[args.indexOf("--from") + 1] === "npm";
// --latest (cùng --from npm): thử bản mới nhất trên npm thay vì version ở package.json (kiểm tra hằng tuần).
const latest = fromNpm && args.includes("--latest");
const KINDS = ["react", "vue", "svelte"].filter((k) => !args.some((a) => ["react", "vue", "svelte"].includes(a)) || args.includes(k));

const DEPS: Record<string, string[]> = {
  react: ["react@19", "react-dom@19", "@types/react@19", "@types/react-dom@19", "typescript@5"],
  vue: ["vue@3", "typescript@5"],
  svelte: ["svelte@5", "esbuild-svelte@0.9"],
};

// Cùng một màn hình cho cả 3 framework: id là kiểu animate.
const APP: Record<string, Record<string, string>> = {
  react: {
    "app.tsx": `import { createRoot } from "react-dom/client";
import { BellIcon, HeartIcon, LoaderIcon } from "@healing-icons/react";
import { BellIcon as BellFillDuo } from "@healing-icons/react/glyph-duo";
import TrashIcon from "@healing-icons/react/outline/trash";
createRoot(document.getElementById("r")!).render(
  <div>
    <BellIcon id="hover" animate="hover" size={64} />
    <HeartIcon id="mount" animate="mount" size={64} color="tomato" title="Favorite" />
    <BellFillDuo id="loop" animate="loop" size={64} color="#047857" secondaryColor="#6ee7b7" />
    <LoaderIcon id="spin" animate="loop" size={64} />
    <TrashIcon id="click" animate="click" size={64} strokeWidth={2} className="x" />
  </div>,
);
`,
    "tsconfig.json": JSON.stringify({ compilerOptions: { strict: true, noEmit: true, jsx: "react-jsx", module: "esnext", moduleResolution: "bundler", target: "es2022", lib: ["dom", "es2022"], skipLibCheck: false } }),
  },
  vue: {
    "app.ts": `import { createApp, h } from "vue";
import { BellIcon, HeartIcon, LoaderIcon } from "@healing-icons/vue";
import { BellIcon as BellFillDuo } from "@healing-icons/vue/glyph-duo";
import TrashIcon from "@healing-icons/vue/outline/trash";
createApp({ render: () => h("div", [
  h(BellIcon, { id: "hover", animate: "hover", size: 64 }),
  h(HeartIcon, { id: "mount", animate: "mount", size: 64, color: "tomato", title: "Favorite" }),
  h(BellFillDuo, { id: "loop", animate: "loop", size: 64, color: "#047857", secondaryColor: "#6ee7b7" }),
  h(LoaderIcon, { id: "spin", animate: "loop", size: 64 }),
  h(TrashIcon, { id: "click", animate: "click", size: 64, strokeWidth: 2, class: "x" }),
]) }).mount("#r");
import Docs from "./Docs.vue";
createApp(Docs).mount("#d");
import Tab from "./Tab.vue";
createApp(Tab).mount("#n");
`,
    "shims.d.ts": `declare module "*.vue" { const c: import("vue").Component; export default c; }\n`,
    "tsconfig.json": JSON.stringify({ compilerOptions: { strict: true, noEmit: true, module: "esnext", moduleResolution: "bundler", target: "es2022", lib: ["dom", "es2022"], skipLibCheck: false } }),
  },
  svelte: {
    "app.js": `import { mount } from "svelte";
import App from "./App.svelte";
mount(App, { target: document.getElementById("r") });
import Docs from "./Docs.svelte";
mount(Docs, { target: document.getElementById("d") });
import Tab from "./Tab.svelte";
mount(Tab, { target: document.getElementById("n") });
`,
    "App.svelte": `<script>
  import { BellIcon, HeartIcon, LoaderIcon } from "@healing-icons/svelte";
  import { BellIcon as BellFillDuo } from "@healing-icons/svelte/glyph-duo";
  import TrashIcon from "@healing-icons/svelte/outline/trash";
</script>
<div>
  <BellIcon id="hover" animate="hover" size={64} />
  <HeartIcon id="mount" animate="mount" size={64} color="tomato" title="Favorite" />
  <BellFillDuo id="loop" animate="loop" size={64} color="#047857" secondaryColor="#6ee7b7" />
  <LoaderIcon id="spin" animate="loop" size={64} />
  <TrashIcon id="click" animate="click" size={64} strokeWidth={2} class="x" />
</div>
`,
  },
};

// Code mẫu ở Docs mục packages (src/components/DocsArticle.tsx): React qua tsc, Vue / Svelte được biên dịch và chạy thật.
const docsSrc = readFileSync(path.join(ROOT, "src/components/DocsArticle.tsx"), "utf8");
const docsSnippet = (k: string) => (docsSrc.match(new RegExp(`const PKG_${k} = \`([\\s\\S]*?)\`;`))?.[1] ?? "").replace(/\\n/g, "\n");
const DOCS: Record<string, string> = { react: docsSnippet("REACT"), vue: docsSnippet("VUE"), svelte: docsSnippet("SVELTE") };
// Đoạn JSX rời (dòng import + các thẻ) thành file .tsx cho tsc kiểm tra.
const jsxModule = (code: string, extra: string[] = [], tags: string[] = []) => {
  const lines = code.split("\n").map((l) => l.replace(/\s*\/\/.*$/, ""));
  const imports = lines.filter((l) => l.startsWith("import "));
  const jsx = lines.filter((l) => l.trim() && !l.startsWith("import "));
  return { ok: imports.length > 0 && jsx.length > 0, text: [...imports, ...extra, "export const Example = (<>", ...jsx, ...tags, "</>);"].join("\n") };
};

// Code ở tab "npm" của chi tiết icon (packageSnippet, src/lib/svg-tools.ts): React với vài tên khó x 4 style qua tsc;
// Vue / Svelte chạy thật một icon (video-2, Fill Duo, có màu).
const { packageSnippet } = await import(path.join(ROOT, "src/lib/svg-tools.ts"));
const TAB_STYLES = ["outline", "outline-duo", "fill", "fill-duo"];
const TAB_NAMES = ["video-2", "rotation-360-2", "arrow-right"];
const TAB_COLOR = "#059669";

const run = (cmd: string, a: string[], cwd: string) => execFileSync(cmd, a, { cwd, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });
const fails: string[] = [];
const check = (kind: string, ok: boolean, what: string) => {
  console.log(`  ${ok ? "ok  " : "LỖI"} ${what}`);
  if (!ok) fails.push(`${kind}: ${what}`);
};

const work = mkdtempSync(path.join(tmpdir(), "hi-smoke-"));
const browser = await chromium.launch();
try {
  for (const kind of KINDS) {
    const pkgDir = path.join(ROOT, "packages", kind);
    const pkg = JSON.parse(readFileSync(path.join(pkgDir, "package.json"), "utf8"));
    const name: string = pkg.name;
    const version: string = latest ? run("npm", ["view", name, "version"], ROOT).trim() : pkg.version;
    console.log(`\n${name}@${version} (${fromNpm ? "npm" : "local"})`);
    const dir = path.join(work, kind);
    mkdirSync(dir);
    let spec = `${name}@${version}`;
    if (!fromNpm) {
      const tgz = run("npm", ["pack", "--ignore-scripts", "--pack-destination", work], pkgDir).trim().split("\n").pop()!;
      spec = path.join(work, tgz);
    }
    writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: `smoke-${kind}`, private: true, type: "module" }));
    run("npm", ["install", "--no-audit", "--no-fund", "--loglevel=error", spec, "esbuild@0.25", ...DEPS[kind]], dir);
    for (const [f, c] of Object.entries(APP[kind])) writeFileSync(path.join(dir, f), c);
    const installed = JSON.parse(readFileSync(path.join(dir, "node_modules", name, "package.json"), "utf8")).version;
    check(kind, installed === version, `cài được ${name}@${installed}`);
    // Repo GitHub đang private: link tới đó ra 404 trên trang npm. README phải có mục Changelog cho đúng version này.
    const instDir = path.join(dir, "node_modules", name);
    const readme = readFileSync(path.join(instDir, "README.md"), "utf8");
    const meta = readFileSync(path.join(instDir, "package.json"), "utf8");
    check(kind, !/github\.com\/hoanghuilinh/i.test(readme + meta), "README, package.json không link tới repo private");
    if (!fromNpm) check(kind, new RegExp(`^### ${version.replace(/\./g, "\\.")}\\b`, "m").test(readme.split(/^## Changelog/m)[1] ?? ""), `README có mục Changelog cho ${version}`);
    // React: mọi module có "use client" (từ 1.0.4) để import thẳng trong React Server Component của Next.js.
    const [maj, min, pat] = version.split(".").map(Number);
    if (kind === "react" && (maj > 1 || min > 0 || pat >= 4)) {
      const entries = ["dist/index.js", "dist/outline/index.js", "dist/fill/house.js", "dist/icon-component.js"];
      check(kind, entries.every((f) => readFileSync(path.join(instDir, f), "utf8").startsWith('"use client";')), `module mở đầu bằng "use client" (${entries.length} file mẫu)`);
    }

    // SKILL.md mục 6 (skill cho AI): ví dụ React và mọi đường dẫn style phải đúng với gói thật, tsc kiểm tra cùng app.tsx.
    if (kind === "react") {
      const sec = readFileSync(path.join(ROOT, "skill/healing-icons/SKILL.md"), "utf8").split(/^## 6\. /m)[1]?.split(/^## /m)[0] ?? "";
      const code = sec.match(/```jsx\n([\s\S]*?)```/)?.[1] ?? "";
      const styles = [...sec.matchAll(/`\/(outline-duo|fill-duo|fill)`/g)].map((m) => m[1]);
      const skill = jsxModule(code, styles.map((s, i) => `import { BellIcon as S${i} } from "${name}/${s}";`), styles.map((_, i) => `<S${i} />`));
      check(kind, skill.ok && styles.length === 3, `SKILL.md mục 6 có ví dụ jsx và 3 đường dẫn style (${styles.length})`);
      writeFileSync(path.join(dir, "skill.tsx"), skill.text);
      const docs = jsxModule(DOCS.react);
      check(kind, docs.ok, "Docs có code mẫu React");
      writeFileSync(path.join(dir, "docs.tsx"), docs.text);
      const tab = TAB_NAMES.flatMap((n) => TAB_STYLES.map((st) => (packageSnippet(kind, n, st, { size: 32, color: TAB_COLOR }) as string)
        .replace(/import \{ (\w+) \}/, `import { $1 as T_${n.replace(/\W/g, "_")}_${st.replace(/\W/g, "_")} }`)
        .replace(/<(\w+)( size)/, `<T_${n.replace(/\W/g, "_")}_${st.replace(/\W/g, "_")}$2`)));
      writeFileSync(path.join(dir, "npm-tab.tsx"), jsxModule(tab.join("\n")).text);
      // Tên cũ (data/renamed.json) vẫn import được: alias ở index style và đường dẫn từng icon.
      if (!fromNpm) {
        const renamed = Object.keys(JSON.parse(readFileSync(path.join(ROOT, "data/renamed.json"), "utf8")));
        writeFileSync(path.join(dir, "renamed.tsx"), renamed.map((n, i) => `import { ${n.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("")}Icon as R${i} } from "${name}/fill-duo";\nimport P${i} from "${name}/fill-duo/${n}";`).join("\n")
          + `\nexport const Renamed = (<>${renamed.map((_, i) => `<R${i} /><P${i} />`).join("")}</>);\n`);
      }
    } else {
      check(kind, DOCS[kind].includes(`from "${name}"`), `Docs có code mẫu ${kind}`);
      writeFileSync(path.join(dir, kind === "vue" ? "Docs.vue" : "Docs.svelte"), DOCS[kind]);
      writeFileSync(path.join(dir, kind === "vue" ? "Tab.vue" : "Tab.svelte"), packageSnippet(kind, "video-2", "fill-duo", { size: 32, color: TAB_COLOR }));
    }

    if (kind !== "svelte") {
      let out = "";
      try {
        run(path.join(dir, "node_modules/.bin/tsc"), ["-p", "."], dir);
      } catch (e) {
        out = String((e as { stdout?: string }).stdout ?? e);
      }
      check(kind, out === "", `types (tsc)${out ? "\n" + out.slice(0, 800) : ""}`);
    }

    const local = createRequire(path.join(dir, "package.json"));
    const esbuild = local("esbuild");
    const entry = Object.keys(APP[kind]).find((f) => /^app\.[jt]sx?$/.test(f))!;
    const plugins = kind === "svelte" ? [(await import(local.resolve("esbuild-svelte"))).default({ compilerOptions: { css: "injected" } })] : [];
    if (kind === "vue") {
      // Biên dịch SFC (<script setup> + template) như Vite, bằng vue/compiler-sfc có sẵn trong gói vue.
      const sfc = local("vue/compiler-sfc");
      plugins.push({ name: "vue-sfc", setup(b: { onLoad: (o: { filter: RegExp }, f: (a: { path: string }) => { contents: string; loader: string }) => void }) {
        b.onLoad({ filter: /\.vue$/ }, (a) => {
          const { descriptor } = sfc.parse(readFileSync(a.path, "utf8"));
          return { contents: sfc.compileScript(descriptor, { id: "docs", inlineTemplate: true }).content, loader: "js" };
        });
      } });
    }
    let r;
    try {
      r = await esbuild.build({
      entryPoints: [path.join(dir, entry)], bundle: true, format: "esm", minify: true, write: false, metafile: true, absWorkingDir: dir,
      jsx: "automatic", conditions: kind === "svelte" ? ["svelte", "browser"] : ["browser"], mainFields: kind === "svelte" ? ["svelte", "browser", "module", "main"] : undefined,
      define: { "process.env.NODE_ENV": '"production"', __VUE_OPTIONS_API__: "true", __VUE_PROD_DEVTOOLS__: "false", __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false" }, plugins, logLevel: "silent",
      });
    } catch (e) {
      check(kind, false, `bundle (esbuild): ${String((e as Error).message).split("\n").slice(0, 4).join(" ")}`);
      continue;
    }
    type Meta = { outputs: Record<string, { inputs: Record<string, { bytesInOutput: number }> }> };
    const used = Object.entries(Object.values((r.metafile as Meta).outputs)[0].inputs).filter(([, v]) => v.bytesInOutput > 0).map(([k]) => k);
    const iconModules = used.filter((k) => k.includes(`${name}/dist/`) && /\/dist\/(outline|outline-duo|fill|fill-duo)\/[^/]+\.(js|svelte)$/.test(k) && !k.endsWith("/index.js"));
    const want = kind === "react" ? 5 : 6; // Vue / Svelte thêm video-2 của tab npm
    check(kind, iconModules.length === want, `tree-shaking: ${iconModules.length} icon trong bundle (cần ${want}), ${(r.outputFiles[0].contents.length / 1024).toFixed(0)} KB`);

    const page = await browser.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e: Error) => errors.push(e.message));
    await page.setContent(`<!doctype html><body><div id="r"></div><div id="d"></div><div id="n"></div><script type="module">${r.outputFiles[0].text.replace(/<\/script/g, "<\\/script")}</script></body>`);
    await page.waitForSelector("svg#click");
    const anims = (id: string) => page.evaluate((i: string) => document.getElementById(i)!.getAnimations({ subtree: true }).length, id);
    const attr = (id: string, js: string) => page.evaluate(([i, f]: string[]) => new Function("el", `return ${f}`)(document.getElementById(i)), [id, js]);
    check(kind, (await anims("mount")) > 0, "mount: chạy khi hiện");
    check(kind, (await anims("loop")) > 0, "loop: chạy lượt đầu");
    check(kind, (await attr("spin", "el.getAnimations({ subtree: true }).every((a) => a.effect.getTiming().iterations === Infinity) && el.getAnimations({ subtree: true }).length > 0")) === true, "loop: loader quay liên tục, không nghỉ");
    check(kind, (await anims("hover")) === 0, "hover: đứng yên khi chưa rê chuột");
    await page.hover("#hover");
    check(kind, (await anims("hover")) > 0, "hover: chạy khi rê chuột");
    check(kind, (await anims("click")) === 0, "click: đứng yên khi chưa bấm");
    await page.click("#click");
    check(kind, (await anims("click")) > 0, "click: chạy khi bấm");
    check(kind, (await attr("mount", "el.getAttribute('role') + '|' + el.getAttribute('aria-label')")) === "img|Favorite", "title: role img + aria-label");
    check(kind, (await attr("hover", "el.getAttribute('aria-hidden')")) === "true", "không title: aria-hidden");
    check(kind, (await attr("mount", "el.style.color")) === "tomato", "color");
    check(kind, (await attr("loop", "el.style.getPropertyValue('--hi-c2')")) !== "", "secondaryColor (--hi-c2)");
    check(kind, (await attr("loop", "!!el.querySelector('[data-color=\"color-2\"], [fill*=\"--hi-c2\"], [stroke*=\"--hi-c2\"]')")) === true, "/glyph-duo là Fill Duo (có lớp màu 2)");
    check(kind, (await attr("click", "[...el.querySelectorAll('[stroke-width]')].every(n => n.getAttribute('stroke-width') === '2')")) === true, "strokeWidth");
    check(kind, (await attr("click", "el.getAttribute('class')")) === "x", "truyền class / thuộc tính SVG");
    check(kind, (await attr("hover", "el.getAttribute('width')")) === "64", "size");
    if (kind !== "react") {
      check(kind, (await attr("n", "(s => s && s.getAttribute('width') + '|' + s.style.color)(el.querySelector('svg'))")) === "32|rgb(5, 150, 105)", "tab npm: code chạy (size 32, màu)");
      check(kind, (await attr("n", "!!el.querySelector('svg [data-color=\"color-2\"], svg [style*=\"--hi-c2\"]')")) === true, "tab npm: đúng style Fill Duo");
      check(kind, (await attr("d", "el.querySelector('svg')?.getAttribute('width')")) === "24", "Docs: code mẫu chạy (size 24)");
      await page.hover("#d svg");
      check(kind, (await anims("d")) > 0, "Docs: animate=\"hover\" chạy khi rê chuột");
    }
    check(kind, errors.length === 0, `không lỗi JavaScript${errors.length ? ": " + errors.join("; ") : ""}`);
    await page.close();
  }
} finally {
  await browser.close();
  for (const f of readdirSync(work)) rmSync(path.join(work, f), { recursive: true, force: true });
  rmSync(work, { recursive: true, force: true });
}

if (fails.length) {
  console.log(`\nKhông đạt (${fails.length}):\n- ${fails.join("\n- ")}`);
  process.exit(1);
}
console.log("\nđạt");
