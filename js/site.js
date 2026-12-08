/* =========================================================
   Atelier Criativo Anna Bornhausen — interações e animações
   ========================================================= */
(function () {
  "use strict";

  /* ---------- WhatsApp ----------
     Coloque o número com DDI + DDD + número, só dígitos. Ex.: "5547999998888".
     Enquanto estiver vazio, o botão abre o WhatsApp para a pessoa escolher o contato. */
  const WHATSAPP_NUMERO = "";
  const WHATSAPP_MENSAGEM = "Olá, Anna! Vi o site do Atelier Criativo e quero saber mais sobre as peças.";

  /* ---------- Peças da prévia ---------- */
  const PRODUCTS = [
    { id: "bandeja", cat: "croche", catLabel: "Crochê", tagClass: "terra", cls: "img-bandeja",
      name: "Bandeja Mandala em Crochê",
      desc: "Bandeja redonda tecida em crochê bege, com fundo de mandala vazada em madeira e alcinhas de couro. Linda para servir e decorar.",
      img: "img/bandeja-mandala-croche.jpg", alt: "Bandeja redonda de crochê bege com fundo de mandala vazada e alças de couro, ao lado de novelos de fio" },
    { id: "girafa", cat: "croche", catLabel: "Crochê", tagClass: "terra",
      name: "Girafa Amigurumi Lilás",
      desc: "Girafinha em amigurumi com lacinho e golinha lilás. Um presente encantador para quartos de bebê e para quem ama peças fofas.",
      img: "img/girafa-amigurumi.jpg", alt: "Girafa amigurumi amarela com laço e gola lilás sobre tapetinho de crochê" },
    { id: "urso", cat: "croche", catLabel: "Crochê", tagClass: "terra",
      name: "Ursinho Natalino Amigurumi",
      desc: "Ursinho em amigurumi com suéter natalino bordado e gorro de Papai Noel. Para decorar a casa ou presentear no fim de ano.",
      img: "img/ursinho-natalino.jpg", alt: "Urso amigurumi marrom com suéter branco, verde e vermelho e gorro de Papai Noel" },
    { id: "gnomos", cat: "croche", catLabel: "Crochê", tagClass: "terra",
      name: "Casal de Gnomos de Natal em Crochê",
      desc: "Casal de gnomos natalinos em crochê, de gorro vermelho, com coração e botõezinhos de madeira. Decoração cheia de charme, em casal.",
      img: "img/gnomos-de-natal.jpg", alt: "Dois duendes de Natal em crochê vermelho e verde sobre mesa de madeira, um segurando um coração verde" },
    { id: "quebra-nozes", cat: "croche", catLabel: "Crochê", tagClass: "terra",
      name: "Mini Quebra-Nozes Amigurumi",
      desc: "Quebra-nozes em amigurumi em tons de coral e verde-sálvia, com bigodinho branco. Um clássico de Natal em versão fofa e artesanal.",
      img: "img/quebra-nozes-amigurumi.jpg", alt: "Quebra-nozes em amigurumi coral e verde com bigode branco, em frente a parede de tijolinhos" },
    { id: "quadro-lavanda", cat: "bordado", catLabel: "Bordado", tagClass: "sage",
      name: "Quadro Bordado em Flor — Buquê de Lavanda",
      desc: "Buquê de lavanda bordado à mão, com lacinho, em moldura prateada trabalhada. Delicadeza que combina com qualquer ambiente.",
      img: "img/quadro-bordado-lavanda.jpg", alt: "Quadro com buquê de lavanda bordado à mão em moldura prateada, ao lado de meadas coloridas" },
    { id: "guirlanda", cat: "madeira", catLabel: "Pintura em madeira", tagClass: "", cls: "img-guirlanda",
      name: "Guirlanda de Porta Feliz Natal",
      desc: "Papai Noel e rena pintados à mão em madeira, com coraçõezinhos de tecido xadrez pendurados. Para receber o Natal na porta de casa.",
      img: "img/guirlanda-feliz-natal.jpg", alt: "Guirlanda de madeira pintada à mão com Papai Noel, rena e a frase Feliz Natal, pendurada em porta de madeira" },
    { id: "arvore", cat: "madeira", catLabel: "Pintura em madeira", tagClass: "",
      name: "Mini Árvore de Natal em Madeira",
      desc: "Arvorezinha de madeira pintada em verde, com estrela no topo, laço xadrez e bonequinho de gengibre. Decoração rústica e afetiva.",
      img: "img/arvore-de-natal-madeira.jpg", alt: "Árvore de Natal de madeira pintada de verde com estrela marrom, laço xadrez e bonequinho de gengibre" },
    { id: "enfeite-mesa", cat: "madeira", catLabel: "Pintura em madeira", tagClass: "",
      name: "Enfeite de Mesa com Colar de Natal",
      desc: "Enfeite de mesa com colar de contas de madeira coloridas, coração com boneco de neve pintado e plaquinha “Feliz Natal”. Cada colar é um enfeite cheio de aconchego.",
      img: "img/enfeite-colar-de-natal.jpg", alt: "Enfeites de mesa com colares de contas de madeira coloridas, coração verde com boneco de neve e plaquinhas escrito Feliz Natal, sobre uma mesa" },
    { id: "colar-porta", cat: "madeira", catLabel: "Pintura em madeira", tagClass: "", hideFromGrid: true,
      name: "Colar de Porta Coração de Natal",
      desc: "Colar de porta com contas de madeira coloridas, coração com boneco de neve pintado e plaquinha “Feliz Natal”. Um enfeite cheio de aconchego.",
      img: "img/enfeite-colar-de-natal.jpg", alt: "Colar de porta com contas de madeira, coração verde com boneco de neve e plaquinhas escrito Feliz Natal" }
  ];

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const animate = !!(gsap && ScrollTrigger) && !reduceMotion;
  if (animate) {
    gsap.registerPlugin(ScrollTrigger);
    root.classList.add("anim");
  }

  /* ---------- Links do WhatsApp ---------- */
  const waHref = "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(WHATSAPP_MENSAGEM);
  document.querySelectorAll("[data-whatsapp]").forEach(function (a) { a.href = waHref; });

  /* ---------- Rolagem suave (Lenis) ---------- */
  let lenis = null;
  if (animate && window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.2,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  const header = document.querySelector(".site-header");
  function headerOffset() { return -((header ? header.offsetHeight : 0) + 12); }

  function scrollToTarget(target) {
    if (!target) return;
    if (lenis) {
      // o Lenis já respeita o scroll-margin-top das seções (definido no CSS)
      lenis.scrollTo(target, { duration: 1.4 });
    } else {
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY + headerOffset());
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  /* ---------- Cabeçalho: some ao descer, volta ao subir ---------- */
  let menuOpen = false;
  let lastY = window.scrollY;
  function onScroll(y) {
    if (!header) return;
    header.classList.toggle("is-scrolled", y > 8);
    const delta = y - lastY;
    if (!menuOpen && Math.abs(delta) > 4) header.classList.toggle("is-hidden", delta > 0 && y > 280);
    lastY = y;
  }
  if (lenis) lenis.on("scroll", function (l) { onScroll(l.scroll); });
  else window.addEventListener("scroll", function () { onScroll(window.scrollY); }, { passive: true });
  if (header) header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });

  /* ---------- Menu do celular ---------- */
  const menuBtn = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu-mobile");
  const menuText = menuBtn ? menuBtn.querySelector(".menu-btn__text") : null;

  function openMenu() {
    if (!menu || menuOpen) return;
    menuOpen = true;
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    if (menuText) menuText.textContent = "Fechar";
    header.classList.add("menu-open");
    header.classList.remove("is-hidden");
    root.classList.add("menu-aberto");
    if (lenis) lenis.stop();
    if (animate) {
      gsap.fromTo(menu, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 0.75, ease: "power3.inOut" });
      gsap.fromTo(menu.querySelectorAll("a, .menu-mobile__foot"), { yPercent: 70, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.07, delay: 0.25, ease: "power3.out" });
    }
    const first = menu.querySelector("a");
    if (first) first.focus({ preventScroll: true });
  }

  function closeMenu(returnFocus, onClosed) {
    if (!menuOpen) return;
    menuOpen = false;
    menuBtn.setAttribute("aria-expanded", "false");
    if (menuText) menuText.textContent = "Menu";
    root.classList.remove("menu-aberto");
    const done = function () {
      menu.hidden = true;
      header.classList.remove("menu-open");
      if (lenis) lenis.start();
      if (onClosed) onClosed();
    };
    if (animate) gsap.to(menu, { clipPath: "circle(0% at 100% 0%)", duration: 0.5, ease: "power3.inOut", onComplete: done });
    else done();
    if (returnFocus !== false) menuBtn.focus();
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () { if (menuOpen) closeMenu(); else openMenu(); });
    menuBtn.addEventListener("keydown", function (e) {
      if (menuOpen && e.key === "Tab" && !e.shiftKey) { e.preventDefault(); menu.querySelector("a").focus(); }
    });
    menu.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      const links = menu.querySelectorAll("a");
      if (!e.shiftKey && document.activeElement === links[links.length - 1]) { e.preventDefault(); menuBtn.focus(); }
      if (e.shiftKey && document.activeElement === links[0]) { e.preventDefault(); menuBtn.focus(); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menuOpen) closeMenu(); });
    window.matchMedia("(min-width: 761px)").addEventListener("change", function (e) { if (e.matches) closeMenu(false); });
  }

  /* ---------- Links internos (#) ---------- */
  document.addEventListener("click", function (e) {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    const go = function () {
      scrollToTarget(target);
      if (history.replaceState) history.replaceState(null, "", "#" + id);
    };
    if (menuOpen) closeMenu(false, go); else go();
  });

  /* ---------- Prévia das peças ---------- */
  const grid = document.getElementById("product-grid");
  let currentFilter = "todas";
  let galleryBatch = [];

  function renderProducts(filter) {
    grid.innerHTML = "";
    const cards = [];
    PRODUCTS.forEach(function (p) {
      if (p.hideFromGrid) return;
      if (filter !== "todas" && p.cat !== filter) return;
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML =
        '<figure><img loading="lazy" decoding="async"' + (p.cls ? ' class="' + p.cls + '"' : "") + ' src="' + p.img + '" alt="' + p.alt + '" />' +
        '<span class="tag ' + p.tagClass + '">' + p.catLabel + "</span></figure>" +
        '<div class="card-body"><h3>' + p.name + "</h3><p>" + p.desc + "</p></div>";
      grid.appendChild(card);
      cards.push(card);
    });
    return cards;
  }

  function revealOnScroll(cards) {
    gsap.set(cards, { opacity: 0, y: 70, rotate: function (i) { return i % 2 ? 1.5 : -1.5; } });
    galleryBatch = ScrollTrigger.batch(cards, {
      start: "top 92%",
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, rotate: 0, duration: 0.95, stagger: 0.1, ease: "power3.out", clearProps: "transform,opacity" });
      }
    });
  }

  function setFilter(filter) {
    document.querySelectorAll(".filter-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-filter") === filter ? "true" : "false");
    });
    if (filter === currentFilter) return;
    currentFilter = filter;
    if (!animate) { renderProducts(filter); return; }

    const swap = function () {
      galleryBatch.forEach(function (t) { t.kill(); });
      galleryBatch = [];
      const cards = renderProducts(filter);
      gsap.fromTo(cards, { opacity: 0, y: 50, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity" });
      ScrollTrigger.refresh();
    };
    const old = grid.querySelectorAll(".card");
    if (!old.length) { swap(); return; }
    gsap.to(old, { opacity: 0, y: 24, scale: 0.97, duration: 0.25, stagger: 0.02, ease: "power2.in", overwrite: true, onComplete: swap });
  }

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setFilter(btn.getAttribute("data-filter")); });
  });
  document.querySelectorAll("[data-goto-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setFilter(btn.getAttribute("data-goto-filter"));
      scrollToTarget(document.getElementById("vitrine"));
    });
  });

  const firstCards = renderProducts("todas");

  /* ---------- Contagem regressiva: 5 de janeiro de 2027, 9h (São Paulo) ---------- */
  const launch = new Date("2027-01-05T09:00:00-03:00").getTime();
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    const diff = launch - Date.now();
    const d = document.getElementById("cd-dias"), h = document.getElementById("cd-horas"),
      m = document.getElementById("cd-min"), s = document.getElementById("cd-seg");
    if (diff <= 0) {
      d.textContent = "0"; h.textContent = "00"; m.textContent = "00"; s.textContent = "00";
      return;
    }
    d.textContent = Math.floor(diff / 86400000);
    h.textContent = pad(Math.floor(diff / 3600000) % 24);
    m.textContent = pad(Math.floor(diff / 60000) % 60);
    s.textContent = pad(Math.floor(diff / 1000) % 60);
  }
  tick();
  setInterval(tick, 1000);

  /* =========================================================
     Animações (só quando a pessoa não pediu menos movimento)
     ========================================================= */
  const intro = document.querySelector(".intro");
  if (!animate) {
    if (intro) intro.style.display = "none";
    return;
  }

  /* Quebra um texto em palavras, cada uma num <span>, mantendo <em>, <strong> etc. */
  function splitWords(el, cls) {
    const out = [];
    if (!el) return out;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const outer = document.createElement("span");
            outer.className = cls;
            const inner = document.createElement("span");
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
            out.push(inner);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    })(el);
    return out;
  }

  const inHero = function (el) { return !!el.closest(".hero-section"); };
  const writeFrom = { clipPath: "inset(-40% 100% -40% -12%)" };
  const writeTo = { clipPath: "inset(-40% -12% -40% -12%)" };

  /* Linha de progresso no topo */
  gsap.to(".scroll-thread span", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  /* ----- Abertura do site (hero) ----- */
  const heroWords = splitWords(document.querySelector(".hero h1"), "split-w");
  const wa = document.querySelector(".wa-float");
  if (wa) gsap.set(wa, { scale: 0, opacity: 0, transformOrigin: "100% 100%" });

  const heroTl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
  heroTl
    .fromTo(".hero-logo", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" }, 0)
    .from(".hero-logo img", { scale: 1.35, duration: 1.8 }, 0)
    .fromTo(".hero .script-accent", writeFrom, Object.assign({ duration: 1.1, ease: "power2.inOut" }, writeTo), 0.35)
    .from(heroWords, { yPercent: 115, rotate: 5, duration: 0.95, stagger: 0.055 }, 0.45)
    .from(".hero .lead", { y: 26, opacity: 0, duration: 0.8 }, 0.85)
    .from(".hero .chip", { scale: 0.5, opacity: 0, duration: 0.6, stagger: 0.08, ease: "back.out(2.2)" }, 1.0)
    .from(".hero .cta-row .btn", { y: 22, opacity: 0, duration: 0.6, stagger: 0.08, clearProps: "transform,opacity" }, 1.1)
    .from(".countdown", { y: 46, opacity: 0, duration: 0.9 }, 1.2)
    .from(".cd-cell", { rotateX: -100, opacity: 0, duration: 0.7, stagger: 0.08, transformPerspective: 400 }, 1.4)
    .from(".hero-section .deco__in", { scale: 0, rotate: -90, opacity: 0, duration: 1, stagger: 0.08, ease: "back.out(1.7)" }, 0.6);
  if (wa) {
    heroTl
      .to(wa, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(2)" }, 1.8)
      .add(function () {
        wa.classList.add("show-label");
        setTimeout(function () { wa.classList.remove("show-label"); }, 4000);
      }, 2.4);
  }

  /* ----- Vinheta de abertura (uma vez por visita) ----- */
  const showIntro = intro && getComputedStyle(intro).display !== "none";
  if (showIntro) {
    try { sessionStorage.setItem("atelier-intro", "1"); } catch (e) { /* navegação privada */ }
    intro.style.animation = "none";
    if (lenis) lenis.stop();
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .fromTo(".intro__script", writeFrom, Object.assign({ duration: 1.1, ease: "power2.inOut" }, writeTo))
      .from(".intro__name", { y: 14, opacity: 0, duration: 0.6 }, 0.55)
      .to(".intro__thread", { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, 0.7)
      .to(".intro__inner", { y: -40, opacity: 0, duration: 0.45, ease: "power2.in" }, "+=0.15")
      .to(intro, { yPercent: -100, borderBottomLeftRadius: "50% 18vh", borderBottomRightRadius: "50% 18vh", duration: 0.95, ease: "power4.inOut" }, "-=0.1")
      .add(function () { heroTl.play(); }, "-=0.55")
      .add(function () { intro.style.display = "none"; if (lenis) lenis.start(); });
  } else {
    if (intro) intro.style.display = "none";
    heroTl.play();
  }

  /* No computador, o texto do topo vai se afastando ao rolar */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 861px)", function () {
    gsap.to(".hero-text", { y: -70, opacity: 0.3, ease: "none", scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: true } });
  });

  /* ----- Enfeites e imagens em parallax (velocidades diferentes) ----- */
  gsap.utils.toArray("[data-speed]").forEach(function (el) {
    const speed = parseFloat(el.getAttribute("data-speed")) || 0;
    const rot = parseFloat(el.getAttribute("data-rotate")) || 0;
    const hero = inHero(el);
    const trigger = el.closest("section") || el;
    const dist = function () { return speed * window.innerHeight; };
    gsap.fromTo(el,
      { y: function () { return hero ? 0 : -dist() / 2; }, rotate: hero ? 0 : -rot / 2 },
      { y: function () { return hero ? dist() : dist() / 2; }, rotate: hero ? rot : rot / 2, ease: "none",
        scrollTrigger: { trigger: trigger, start: hero ? "top top" : "top bottom", end: "bottom top", scrub: 1.2, invalidateOnRefresh: true } });
  });
  /* Enfeites fora do topo também “brotam” quando aparecem */
  gsap.utils.toArray(".deco").forEach(function (el) {
    if (inHero(el)) return;
    gsap.from(el.querySelector(".deco__in"), { scale: 0, rotate: -120, duration: 1.1, ease: "back.out(1.7)", scrollTrigger: { trigger: el, start: "top 95%", once: true } });
  });

  /* ----- Linha de costura que se desenha ----- */
  const stitch = document.querySelector(".stitch-line__inner");
  if (stitch) {
    const path = stitch.querySelector(".stitch-line__path");
    const needle = stitch.querySelector(".needle");
    const st = { trigger: stitch, start: "top 95%", end: "top 35%", scrub: 0.8 };
    gsap.fromTo(path, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: st });
    gsap.fromTo(needle, { x: 0 }, { x: function () { return stitch.offsetWidth; }, ease: "none", scrollTrigger: Object.assign({ invalidateOnRefresh: true }, st) });
  }

  /* ----- Letreiros que andam e aceleram com a rolagem ----- */
  const marquees = gsap.utils.toArray(".marquee").map(function (m) {
    const track = m.querySelector(".marquee__track");
    const group = track.querySelector(".marquee__group");
    // repete o conteúdo até cobrir duas larguras de tela, para o loop não ter emenda
    let guard = 0;
    while (track.scrollWidth < window.innerWidth * 2.2 && guard++ < 12) track.appendChild(group.cloneNode(true));
    const half = track.innerHTML;
    track.innerHTML = half + half;
    return { el: m, track: track, dir: m.getAttribute("data-direction") === "right" ? 1 : -1, speed: parseFloat(m.getAttribute("data-marquee-speed")) || 60, x: 0, half: 0 };
  });
  function measureMarquees() { marquees.forEach(function (m) { m.half = m.track.scrollWidth / 2; }); }
  measureMarquees();
  window.addEventListener("resize", measureMarquees);
  let boost = 0;
  let scrollDir = 1;
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: function (self) {
      scrollDir = self.direction;
      boost = Math.min(Math.abs(self.getVelocity()) / 300, 7);
    }
  });
  const wrapX = function (m) { return gsap.utils.wrap(-m.half, 0, m.x); };
  gsap.ticker.add(function (time, deltaTime) {
    boost *= 0.93;
    const dt = Math.min(deltaTime, 50) / 1000;
    marquees.forEach(function (m) {
      if (!m.half) return;
      m.x += m.dir * scrollDir * (1 + boost) * m.speed * dt;
      m.x = wrapX(m);
      m.track.style.transform = "translate3d(" + m.x + "px,0,0)";
    });
  });

  /* ----- Títulos: letra cursiva “escrita” e palavras que sobem ----- */
  gsap.utils.toArray('[data-anim="write"]').forEach(function (el) {
    gsap.fromTo(el, writeFrom, Object.assign({ duration: 1.3, ease: "power2.inOut", scrollTrigger: { trigger: el, start: "top 88%", once: true } }, writeTo));
  });
  gsap.utils.toArray('[data-split="words"]').forEach(function (el) {
    const words = splitWords(el, "split-w");
    gsap.from(words, { yPercent: 115, rotate: 4, duration: 1, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
  gsap.utils.toArray('[data-anim="up"]').forEach(function (el) {
    gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  });

  /* ----- Texto do “Sobre” que acende palavra por palavra ----- */
  gsap.utils.toArray("[data-highlight]").forEach(function (el) {
    const words = splitWords(el, "hl-w");
    gsap.fromTo(words, { opacity: 0.18 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: 0.6 } });
  });

  /* ----- Cartões das categorias ----- */
  const catCards = gsap.utils.toArray(".cat-card");
  gsap.set(catCards, { opacity: 0, y: 90, rotate: function (i) { return i % 2 ? 2.5 : -2.5; } });
  gsap.set(".cat-media", { clipPath: "inset(14% 14% 14% 14%)" });
  gsap.set(".cat-media img", { scale: 1.3 });
  ScrollTrigger.batch(catCards, {
    start: "top 90%",
    once: true,
    onEnter: function (batch) {
      gsap.to(batch, { opacity: 1, y: 0, rotate: 0, duration: 1.1, stagger: 0.14, ease: "power3.out", clearProps: "transform,opacity" });
      gsap.to(batch.map(function (c) { return c.querySelector(".cat-media"); }), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, stagger: 0.14, ease: "power3.inOut", clearProps: "clipPath" });
      gsap.to(batch.map(function (c) { return c.querySelector(".cat-media img"); }), { scale: 1, duration: 1.7, stagger: 0.14, ease: "power3.out", clearProps: "transform" });
    }
  });

  /* ----- Cartões da prévia ----- */
  revealOnScroll(firstCards);

  /* ----- Foto do “Sobre”: abre em arco e flutua ----- */
  const aboutMedia = document.querySelector(".about-media");
  if (aboutMedia) {
    gsap.fromTo(aboutMedia, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut", clearProps: "clipPath", scrollTrigger: { trigger: aboutMedia, start: "top 82%", once: true } });
    gsap.fromTo(".about-media img", { yPercent: -7, scale: 1.18 }, { yPercent: 7, scale: 1.18, ease: "none", scrollTrigger: { trigger: aboutMedia, start: "top bottom", end: "bottom top", scrub: true } });
  }

  /* ----- Save the Date: o cartão cresce e a data sobe ----- */
  gsap.fromTo(".savedate", { scale: 0.86, y: 60, borderRadius: 90 }, { scale: 1, y: 0, borderRadius: 28, ease: "none", scrollTrigger: { trigger: "#save-the-date", start: "top bottom", end: "top 30%", scrub: 0.8 } });
  gsap.from(".savedate .dg > span", { yPercent: 120, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".savedate .date", start: "top 88%", once: true } });

  /* Recalcula posições quando fontes e imagens terminam de carregar */
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { measureMarquees(); ScrollTrigger.refresh(); });
  }
})();
