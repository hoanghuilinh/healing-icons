// Component Vue cho gói @healing-icons/vue (scripts/packages-build.ts sinh mỗi icon một module gọi createIcon).
// Chuyển động dùng đúng playKeyframes của website (src/lib/motion-runtime.ts, biên dịch kèm gói).
import { computed, defineComponent, h, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { loopKeyframes, playKeyframes } from "./motion-runtime.js";

export function createIcon(name, body, spec, displayName) {
  return defineComponent({
    name: displayName,
    props: {
      size: { type: [Number, String], default: 24 },
      color: String,
      secondaryColor: String,
      strokeWidth: Number,
      title: String,
      animate: { type: String, default: "none" },
    },
    setup(props, { expose }) {
      const el = ref(null);
      let off = null;
      const play = () => (el.value ? playKeyframes(el.value, spec) : false);
      const bind = () => {
        off?.();
        off = null;
        const svg = el.value, a = props.animate;
        if (!svg || a === "none") return;
        if (a === "mount") play();
        else if (a === "loop") off = loopKeyframes(svg, spec);
        else if (a === "hover" || a === "click") {
          const type = a === "hover" ? "pointerenter" : "click";
          svg.addEventListener(type, play);
          off = () => svg.removeEventListener(type, play);
        }
      };
      onMounted(bind);
      watch(() => props.animate, bind);
      onBeforeUnmount(() => off?.());
      expose({ play });
      const html = computed(() => (props.strokeWidth === undefined ? body : body.replace(/stroke-width="[^"]*"/g, `stroke-width="${props.strokeWidth}"`)));
      return () =>
        h("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: props.size,
          height: props.size,
          viewBox: "0 0 18 18",
          "data-icon": name,
          ...(props.title ? { role: "img", "aria-label": props.title } : { "aria-hidden": "true" }),
          style: { ...(props.color ? { color: props.color } : {}), ...(props.secondaryColor ? { "--hi-c2": props.secondaryColor } : {}) },
          ref: el,
          innerHTML: html.value,
        });
    },
  });
}
