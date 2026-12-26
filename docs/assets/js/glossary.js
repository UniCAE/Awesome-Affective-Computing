/* Filter for the glossary. */
import { $, $$ } from "./core.js";
const q = $("#gq"), G = $$(".gloss .g"), L = $$(".gloss .gl"), none = document.createElement("p"); none.className = "none"; none.hidden = true; none.textContent = "No term matches. The search at the top of the page also looks through the text."; $(".gloss").after(none);
function run() { const t = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean); G.forEach(g => { const x = g.textContent.toLowerCase(); g.hidden = !t.every(w => x.includes(w)); }); L.forEach(l => { let n = l.nextElementSibling, on = false; while (n && !n.matches(".gl")) { on ||= !n.hidden; n = n.nextElementSibling; } l.hidden = !on; }); none.hidden = G.some(g => !g.hidden); }
q.addEventListener("input", run); run();
const to = () => { const g = location.hash && document.getElementById(location.hash.slice(1)); if (g && g.matches(".g")) { g.hidden = false; $$(".g.on").forEach(x => x.classList.remove("on")); g.classList.add("on"); g.scrollIntoView({ block: "center" }); } }; addEventListener("hashchange", to); to();
