/* ============ CONFIGURACIÓN (edita solo esto) ============ */
const PHONE   = "523320193044"; // 52 + lada + número, sin "+", espacios ni guiones.
const MESSAGE = "Hola, vi tu página y me gustaría información sobre mantenimiento o armado de PC.";
/* ========================================================= */

(() => {
  // Enlaces de WhatsApp
  const wa = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;
  document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa; a.target = "_blank"; a.rel = "noopener"; });
  document.getElementById("year").textContent = new Date().getFullYear();

  // Fallback: si una foto no existe se oculta y queda el placeholder
  document.querySelectorAll(".media img").forEach(img => {
    const fail = () => { img.hidden = true; };
    img.addEventListener("error", fail);
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) fail();
  });

  // Aparición suave al hacer scroll
  const items = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(el => io.observe(el));
  } else items.forEach(el => el.classList.add("in"));

  // Botón flotante: aparece al salir del hero
  const fab = document.querySelector(".fab");
  const onScroll = () => fab.classList.toggle("show", window.scrollY > window.innerHeight * 0.6);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Comparador antes / después
  const ba = document.getElementById("ba");
  const range = ba.querySelector("input");
  const setPos = () => ba.style.setProperty("--pos", range.value + "%");
  range.addEventListener("input", setPos); setPos();

  // Lightbox
  const lb = document.getElementById("lb");
  const lbImg = document.getElementById("lb-img");
  const lbCount = document.getElementById("lb-count");
  const lbCaption = document.getElementById("lb-caption");
  let list = [], idx = 0;

  const show = (i) => {
    idx = (i + list.length) % list.length;
    const shot = list[idx];
    const img = shot.querySelector("img");
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCaption.querySelector("strong").textContent = shot.dataset.title || "";
    lbCaption.querySelector("span").textContent = shot.dataset.description || "";
    lbCaption.hidden = !shot.dataset.title && !shot.dataset.description;
    lbCount.textContent = `${idx + 1} / ${list.length}`;
  };
  const open = (btn) => {
    list = [...document.querySelectorAll(".shot")].filter(s => !s.querySelector("img").hidden);
    if (!list.includes(btn)) return; // la foto aún no existe
    show(list.indexOf(btn));
    lb.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  document.querySelectorAll(".shot").forEach(b => b.addEventListener("click", () => open(b)));
  lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
  lb.querySelector(".lb-prev").addEventListener("click", () => show(idx - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", () => { document.documentElement.style.overflow = ""; });
  lb.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  let x0 = null;
  lb.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  });
})();
