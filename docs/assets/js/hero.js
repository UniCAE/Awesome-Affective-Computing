/* The panorama at the top of a page. */
import { $ } from "./core.js";
import { stage } from "./gl/scene.js";
const h = $(".hero"), cv = $("canvas.sc", h); export const scene = h && stage(cv, [h.dataset.scene], { drop: .16 });
if (!scene) cv?.remove(); else { scene.ready.then(() => setTimeout(() => $(".fall", h)?.remove(), 700)); addEventListener("scroll", () => (scene.st.dolly = Math.min(1, scrollY / innerHeight) * .12), { passive: true }); }
