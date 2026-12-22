<!-- Component Svelte 5 cho gói @healing-icons/svelte: mỗi icon (dist/<style>/<tên>.svelte) truyền name, body, spec vào đây.
     Chuyển động dùng đúng playKeyframes của website (src/lib/motion-runtime.ts, biên dịch kèm gói). -->
<script>
  import { loopKeyframes, playKeyframes } from "./motion-runtime.js";

  let { name, body, spec, size = 24, color, secondaryColor, strokeWidth, title, animate = "none", ...rest } = $props();
  let el = $state();
  const html = $derived(strokeWidth === undefined ? body : body.replace(/stroke-width="[^"]*"/g, `stroke-width="${strokeWidth}"`));

  $effect(() => {
    const svg = el, a = animate;
    if (!svg || a === "none") return;
    const play = () => playKeyframes(svg, spec);
    if (a === "mount") {
      play();
      return;
    }
    if (a === "loop") return loopKeyframes(svg, spec);
    const type = a === "hover" ? "pointerenter" : "click";
    svg.addEventListener(type, play);
    return () => svg.removeEventListener(type, play);
  });
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  width={size}
  height={size}
  viewBox="0 0 18 18"
  data-icon={name}
  role={title ? "img" : undefined}
  aria-label={title}
  aria-hidden={title ? undefined : "true"}
  style:color={color}
  style:--hi-c2={secondaryColor}
  {...rest}
  bind:this={el}>{@html html}</svg>
