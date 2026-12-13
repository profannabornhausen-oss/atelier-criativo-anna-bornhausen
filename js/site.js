/* =========================================================
   Atelier Criativo Anna Bornhausen
   Interações e animações das páginas (início e catálogo).
   Número do WhatsApp e peças ficam em js/dados.js
   ========================================================= */
(function () {
  "use strict";

  const DADOS = window.ATELIER || { config: {}, categorias: {}, produtos: [] };
  const CONFIG = DADOS.config || {};
  const CATEGORIAS = DADOS.categorias || {};
  const STATUS = { "pronta-entrega": "Pronta entrega", "sob-encomenda": "Sob encomenda", "peca-unica": "Peça única", "reservado": "Reservado" };
  const PECAS = (DADOS.produtos || []).filter(function (p) { return !p.oculto; });

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const animate = !!(gsap && ScrollTrigger) && !reduceMotion;
  if (animate) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ nullTargetWarn: false });
    root.classList.add("anim");
  }

  /* ---------- WhatsApp ---------- */
  function waLink(mensagem) {
    return "https://wa.me/" + (CONFIG.whatsapp || "") + "?text=" + encodeURIComponent(mensagem || CONFIG.mensagem || "");
  }
  document.querySelectorAll("[data-whatsapp]").forEach(function (a) { a.href = waLink(); });

  /* ---------- Carrossel "Como encomendar" ---------- */
  document.querySelectorAll("[data-passos]").forEach(function (carrossel) {
    const trilho = carrossel.querySelector(".passos__trilho");
    const slides = Array.prototype.slice.call(carrossel.querySelectorAll(".passos__slide"));
    const pontosWrap = carrossel.querySelector("[data-passos-pontos]");
    const contador = carrossel.querySelector("[data-passos-contador]");
    if (!trilho || !slides.length) return;
    let atual = 0;
    const pontos = slides.map(function (_, i) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "passos__ponto";
      b.setAttribute("aria-label", "Ir para o passo " + (i + 1) + " de " + slides.length);
      b.addEventListener("click", function () { ir(i); });
      if (pontosWrap) pontosWrap.appendChild(b);
      return b;
    });
    function ir(i) {
      atual = (i + slides.length) % slides.length;
      trilho.style.transform = "translateX(-" + atual * 100 + "%)";
      slides.forEach(function (slide, j) { slide.setAttribute("aria-hidden", j === atual ? "false" : "true"); });
      pontos.forEach(function (ponto, j) { ponto.setAttribute("aria-current", j === atual ? "true" : "false"); });
      if (contador) contador.textContent = (atual + 1) + " de " + slides.length;
    }
    const antes = carrossel.querySelector("[data-passos-antes]");
    const depois = carrossel.querySelector("[data-passos-depois]");
    if (antes) antes.addEventListener("click", function () { ir(atual - 1); });
    if (depois) depois.addEventListener("click", function () { ir(atual + 1); });
    carrossel.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); ir(atual + 1); }
    });
    let toqueX = null;
    carrossel.addEventListener("pointerdown", function (e) { toqueX = e.clientX; });
    carrossel.addEventListener("pointerup", function (e) {
      if (toqueX === null) return;
      const dx = e.clientX - toqueX;
      toqueX = null;
      if (Math.abs(dx) > 45) ir(atual + (dx < 0 ? 1 : -1));
    });
    carrossel.addEventListener("pointercancel", function () { toqueX = null; });
    ir(0);
  });

  /* ---------- Ano no rodapé ---------- */
  document.querySelectorAll("[data-ano]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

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
  function setHeaderHidden(hidden) {
    if (!header) return;
    header.classList.toggle("is-hidden", hidden);
    root.classList.toggle("header-escondido", hidden);
  }
  function onScroll(y) {
    if (!header) return;
    header.classList.toggle("is-scrolled", y > 8);
    const delta = y - lastY;
    if (!menuOpen && Math.abs(delta) > 4) setHeaderHidden(delta > 0 && y > 280);
    lastY = y;
  }
  if (lenis) lenis.on("scroll", function (l) { onScroll(l.scroll); });
  else window.addEventListener("scroll", function () { onScroll(window.scrollY); }, { passive: true });
  if (header) header.addEventListener("focusin", function () { setHeaderHidden(false); });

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
    setHeaderHidden(false);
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
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (e) { if (e.matches) closeMenu(false); });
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
      try { history.replaceState(null, "", "#" + id); } catch (err) { /* sem histórico */ }
    };
    if (menuOpen) closeMenu(false, go); else go();
  });

  /* ---------- Cartão de peça ---------- */
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function cardPeca(p, verMais) {
    const a = el("a", "card");
    a.href = "catalogo.html?peca=" + encodeURIComponent(p.id);
    a.setAttribute("data-id", p.id);

    const fig = el("figure", "card__media");
    const img = el("img");
    img.src = p.img;
    img.alt = p.alt || p.nome;
    img.loading = "lazy";
    img.decoding = "async";
    if (p.pos) img.style.objectPosition = p.pos;
    fig.appendChild(img);
    if (p.status && STATUS[p.status]) {
      const selo = el("span", "card__badge card__badge--" + p.status, STATUS[p.status]);
      fig.appendChild(selo);
    }

    const body = el("div", "card__body");
    body.appendChild(el("p", "card__cat", CATEGORIAS[p.cat] || ""));
    body.appendChild(el("h3", null, p.nome));
    body.appendChild(el("p", "card__desc", p.desc));
    const link = el("span", "link-arrow", verMais + " ");
    const seta = el("span", null, "→");
    seta.setAttribute("aria-hidden", "true");
    link.appendChild(seta);
    const foot = el("div", "card__foot");
    if (p.preco) foot.appendChild(el("span", "card__preco", p.preco));
    foot.appendChild(link);
    body.appendChild(foot);

    a.appendChild(fig);
    a.appendChild(body);
    return a;
  }

  function revealCards(cards) {
    if (!animate || !cards.length) return [];
    gsap.set(cards, { opacity: 0, y: 60 });
    return ScrollTrigger.batch(cards, {
      start: "top 92%",
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", clearProps: "transform,opacity" });
      }
    });
  }

  /* ---------- Destaques da página inicial ---------- */
  const destaquesGrid = document.getElementById("destaques-grid");
  let destaqueCards = [];
  if (destaquesGrid) {
    PECAS.filter(function (p) { return p.destaque; }).slice(0, 6).forEach(function (p) {
      const card = cardPeca(p, "Ver detalhes");
      destaquesGrid.appendChild(card);
      destaqueCards.push(card);
    });
  }

  /* ---------- Seção de Natal da página inicial ---------- */
  const natalGrid = document.getElementById("natal-grid");
  let natalCards = [];
  if (natalGrid) {
    PECAS.filter(function (p) { return p.natal; }).forEach(function (p) {
      const card = cardPeca(p, "Ver detalhes");
      natalGrid.appendChild(card);
      natalCards.push(card);
    });
  }

  /* ---------- Catálogo ---------- */
  const catalogGrid = document.getElementById("catalog-grid");
  let catalogCards = [];
  let catalogBatch = [];
  let filtroAtual = "todas";
  const modal = document.getElementById("modal-peca");

  function lerParams() {
    try { return new URLSearchParams(window.location.search); } catch (e) { return new URLSearchParams(""); }
  }
  function trocarUrl(params, push) {
    const qs = params.toString();
    const url = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
    try {
      if (push) history.pushState({ peca: params.get("peca") }, "", url);
      else history.replaceState(history.state, "", url);
    } catch (e) { /* algumas visualizações (arquivo local) não permitem mudar o endereço */ }
  }

  function renderCatalogo(filtro) {
    catalogGrid.innerHTML = "";
    const lista = PECAS.filter(function (p) { return filtro === "todas" || p.cat === filtro; });
    const cards = lista.map(function (p) {
      const card = cardPeca(p, "Ver detalhes");
      catalogGrid.appendChild(card);
      return card;
    });
    const contador = document.getElementById("catalog-count");
    if (contador) contador.textContent = lista.length + (lista.length === 1 ? " peça" : " peças");
    return cards;
  }

  function marcarFiltro(filtro) {
    document.querySelectorAll(".seg-btn").forEach(function (b) {
      const ativo = b.getAttribute("data-filter") === filtro;
      b.setAttribute("aria-pressed", ativo ? "true" : "false");
      // no celular a barra rola de lado: deixa o filtro escolhido à vista
      const barra = b.parentNode;
      if (ativo && barra.scrollWidth > barra.clientWidth) {
        barra.scrollTo({ left: b.offsetLeft - (barra.clientWidth - b.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
  }

  // se a lista ficou mais curta e a pessoa estava lá embaixo, volta para o começo das peças
  function voltarAoTopoDaGrade() {
    const secao = document.getElementById("pecas");
    if (!secao || !header) return;
    if (catalogGrid.getBoundingClientRect().top < header.offsetHeight) scrollToTarget(secao);
  }

  function setFiltro(filtro) {
    marcarFiltro(filtro);
    if (filtro === filtroAtual) return;
    filtroAtual = filtro;
    const params = lerParams();
    if (filtro === "todas") params.delete("categoria"); else params.set("categoria", filtro);
    trocarUrl(params, false);

    if (!animate) { catalogCards = renderCatalogo(filtro); voltarAoTopoDaGrade(); return; }
    const trocar = function () {
      catalogBatch.forEach(function (t) { t.kill(); });
      catalogBatch = [];
      catalogCards = renderCatalogo(filtro);
      voltarAoTopoDaGrade();
      gsap.fromTo(catalogCards, { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.06, ease: "power3.out", clearProps: "transform,opacity" });
      ScrollTrigger.refresh();
    };
    const antigos = catalogGrid.querySelectorAll(".card");
    if (!antigos.length) { trocar(); return; }
    gsap.to(antigos, { opacity: 0, y: 16, duration: 0.22, stagger: 0.015, ease: "power2.in", overwrite: true, onComplete: trocar });
  }

  /* janela com os detalhes da peça */
  let modalComHistorico = false;
  function abrirPeca(id, push) {
    const p = PECAS.find(function (x) { return x.id === id; });
    if (!p || !modal) return false;
    const img = document.getElementById("modal-img");
    img.src = p.img;
    img.alt = p.alt || p.nome;
    img.style.objectPosition = p.pos || "";
    document.getElementById("modal-cat").textContent = CATEGORIAS[p.cat] || "";
    const modalStatus = document.getElementById("modal-status");
    if (modalStatus) {
      modalStatus.textContent = STATUS[p.status] || "";
      modalStatus.className = "modal__status" + (p.status ? " modal__status--" + p.status : "");
    }
    document.getElementById("modal-titulo").textContent = p.nome;
    document.getElementById("modal-desc").textContent = p.desc;
    const modalPreco = document.getElementById("modal-preco");
    const modalNote = document.getElementById("modal-note");
    if (modalPreco) {
      modalPreco.textContent = p.preco || "";
      modalPreco.hidden = !p.preco;
    }
    if (modalNote) modalNote.hidden = !!p.preco;
    const thumbs = document.getElementById("modal-thumbs");
    if (thumbs) {
      thumbs.innerHTML = "";
      const fotos = (p.imgs && p.imgs.length > 1) ? p.imgs : [];
      fotos.forEach(function (src, i) {
        const b = el("button", "modal__thumb");
        b.type = "button";
        b.setAttribute("aria-label", "Ver foto " + (i + 1) + " de " + p.nome);
        b.setAttribute("aria-current", src === p.img ? "true" : "false");
        const t = el("img");
        t.src = src;
        t.alt = "";
        t.loading = "lazy";
        t.decoding = "async";
        b.appendChild(t);
        b.addEventListener("click", function () {
          img.src = src;
          thumbs.querySelectorAll(".modal__thumb").forEach(function (x) {
            x.setAttribute("aria-current", x === b ? "true" : "false");
          });
        });
        thumbs.appendChild(b);
      });
    }
    document.getElementById("modal-wa").href = waLink("Olá, Anna! Tenho interesse na peça " + p.nome + (p.preco ? " (" + p.preco + ")" : "") + ", que vi no seu site.");

    if (push) {
      const params = lerParams();
      params.set("peca", p.id);
      trocarUrl(params, true);
      modalComHistorico = true;
    }
    if (!modal.open) {
      if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
      if (lenis) lenis.stop();
      if (animate) {
        gsap.fromTo(modal.querySelector(".modal__inner"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", clearProps: "transform,opacity" });
        gsap.fromTo("#modal-img", { scale: 1.12 }, { scale: 1, duration: 1.1, ease: "power3.out", clearProps: "transform" });
      }
    }
    return true;
  }

  function fecharPeca() {
    if (!modal || !modal.open) return;
    if (typeof modal.close === "function") modal.close(); else { modal.removeAttribute("open"); modal.dispatchEvent(new Event("close")); }
  }

  if (catalogGrid) {
    const filtros = document.getElementById("filtros");
    const opcoes = [["todas", "Todas"]].concat(Object.keys(CATEGORIAS).map(function (k) { return [k, CATEGORIAS[k]]; }));
    opcoes.forEach(function (op) {
      const total = op[0] === "todas" ? PECAS.length : PECAS.filter(function (p) { return p.cat === op[0]; }).length;
      if (!total) return;
      const b = el("button", "seg-btn", op[1]);
      b.type = "button";
      b.setAttribute("data-filter", op[0]);
      b.setAttribute("aria-pressed", "false");
      b.appendChild(el("small", null, String(total)));
      b.addEventListener("click", function () { setFiltro(op[0]); });
      filtros.appendChild(b);
    });

    const params = lerParams();
    const pedido = params.get("categoria");
    filtroAtual = CATEGORIAS[pedido] ? pedido : "todas";
    marcarFiltro(filtroAtual);
    catalogCards = renderCatalogo(filtroAtual);

    catalogGrid.addEventListener("click", function (e) {
      const card = e.target.closest(".card");
      if (!card || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      abrirPeca(card.getAttribute("data-id"), true);
    });

    if (modal) {
      modal.querySelector(".modal__close").addEventListener("click", fecharPeca);
      modal.addEventListener("click", function (e) { if (e.target === modal) fecharPeca(); });
      modal.addEventListener("close", function () {
        if (lenis) lenis.start();
        const p = lerParams();
        if (!p.has("peca")) return;
        if (modalComHistorico) {
          modalComHistorico = false;
          try { history.back(); return; } catch (err) { /* segue */ }
        }
        p.delete("peca");
        trocarUrl(p, false);
      });
      window.addEventListener("popstate", function () {
        const id = lerParams().get("peca");
        if (id) { abrirPeca(id, false); } else { modalComHistorico = false; fecharPeca(); }
      });
    }

    const pecaInicial = params.get("peca");
    if (pecaInicial) abrirPeca(pecaInicial, false);
  }

  /* ---------- Contagem regressiva ---------- */
  const countdown = document.getElementById("countdown");
  if (countdown) {
    const abertura = new Date(CONFIG.abertura || "2027-01-05T09:00:00-03:00").getTime();
    const campos = {};
    countdown.querySelectorAll("[data-cd]").forEach(function (n) { campos[n.getAttribute("data-cd")] = n; });
    let primeira = true;

    // troca só os dígitos que mudaram, cada um com um pequeno giro
    const setNum = function (node, valor) {
      if (!node || node.getAttribute("data-v") === valor) return;
      const antigo = node.getAttribute("data-v") || "";
      node.setAttribute("data-v", valor);
      if (antigo.length !== valor.length || primeira) {
        node.textContent = "";
        valor.split("").forEach(function (c) { node.appendChild(el("span", null, c)); });
        return;
      }
      valor.split("").forEach(function (c, i) {
        if (antigo[i] === c) return;
        const novo = el("span", "roll", c);
        node.replaceChild(novo, node.children[i]);
      });
    };
    const pad = function (n) { return (n < 10 ? "0" : "") + n; };
    const tick = function () {
      const diff = abertura - Date.now();
      if (diff <= 0) {
        countdown.classList.add("is-open");
        const t = countdown.querySelector(".countdown__title");
        if (t) t.textContent = "O atelier está aberto!";
        return false;
      }
      setNum(campos.dias, pad(Math.floor(diff / 86400000)));
      setNum(campos.horas, pad(Math.floor(diff / 3600000) % 24));
      setNum(campos.min, pad(Math.floor(diff / 60000) % 60));
      setNum(campos.seg, pad(Math.floor(diff / 1000) % 60));
      primeira = false;
      return true;
    };
    if (tick()) {
      const timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000);
    }
  }

  /* =========================================================
     Animações (só quando a pessoa não pediu menos movimento)
     ========================================================= */
  const intro = document.querySelector(".intro");
  if (!animate) {
    if (intro) intro.style.display = "none";
    return;
  }

  /* Quebra um texto em palavras, cada uma num <span>, mantendo <em>, <strong> etc. */
  function splitWords(node, cls) {
    const out = [];
    if (!node) return out;
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const outer = el("span", cls);
            const inner = el("span", null, part);
            outer.appendChild(inner);
            frag.appendChild(outer);
            out.push(inner);
          });
          n.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    })(node);
    return out;
  }

  const inHero = function (node) { return !!node.closest(".hero-section"); };
  const writeFrom = { clipPath: "inset(-40% 100% -40% -12%)" };
  const writeTo = { clipPath: "inset(-40% -12% -40% -12%)" };

  /* Linha de progresso no topo */
  gsap.to(".scroll-thread span", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  /* ----- Entrada do topo ----- */
  const wa = document.querySelector(".wa-float");
  if (wa) gsap.set(wa, { scale: 0, opacity: 0, transformOrigin: "100% 100%" });
  const mostrarWa = function (tl, at) {
    if (!wa) return;
    tl.to(wa, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(2)" }, at)
      .add(function () {
        wa.classList.add("show-label");
        setTimeout(function () { wa.classList.remove("show-label"); }, 4000);
      }, at + 0.6);
  };

  const heroSection = document.querySelector(".hero-section");
  const heroTl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
  if (heroSection) {
    const heroWords = splitWords(heroSection.querySelector("h1"), "split-w");
    heroTl
      .fromTo(".hero-logo", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut", clearProps: "clipPath" }, 0)
      .from(".hero-logo img", { scale: 1.3, duration: 1.8 }, 0)
      .from(heroWords, { yPercent: 115, duration: 0.95, stagger: 0.05 }, 0.3)
      .from(".hero .lead", { y: 24, opacity: 0, duration: 0.8 }, 0.75)
      .from(".hero .cta-row .btn", { y: 20, opacity: 0, duration: 0.6, stagger: 0.08, clearProps: "transform,opacity" }, 0.9)
      .from(".countdown", { y: 36, opacity: 0, duration: 0.9 }, 1.05)
      .from(".cd-unit", { y: 18, opacity: 0, duration: 0.6, stagger: 0.07 }, 1.2)
      .from(".hero-section .deco__in", { scale: 0, rotate: -90, opacity: 0, duration: 1, stagger: 0.08, ease: "back.out(1.7)" }, 0.5);
    mostrarWa(heroTl, 1.7);
  } else {
    mostrarWa(heroTl, 0.9);
  }

  /* ----- Vinheta de abertura (uma vez por visita) ----- */
  const showIntro = intro && getComputedStyle(intro).display !== "none";
  if (showIntro) {
    try { sessionStorage.setItem("atelier-intro", "1"); } catch (e) { /* navegação privada */ }
    intro.style.animation = "none";
    if (lenis) lenis.stop();
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .fromTo(".intro__title", writeFrom, Object.assign({ duration: 1.1, ease: "power2.inOut" }, writeTo))
      .from(".intro__name", { y: 14, opacity: 0, duration: 0.6 }, 0.55)
      .to(".intro__thread", { scaleX: 1, duration: 0.7, ease: "power2.inOut" }, 0.7)
      .to(".intro__inner", { y: -40, opacity: 0, duration: 0.45, ease: "power2.in" }, "+=0.15")
      .to(intro, { yPercent: -100, borderBottomLeftRadius: "50% 18vh", borderBottomRightRadius: "50% 18vh", duration: 0.95, ease: "power4.inOut" }, "-=0.1")
      .add(function () { heroTl.play(); }, "-=0.55")
      .add(function () { intro.style.display = "none"; if (lenis && !(modal && modal.open)) lenis.start(); });
  } else {
    if (intro) intro.style.display = "none";
    heroTl.play();
  }

  /* No computador, o texto do topo vai se afastando ao rolar */
  if (heroSection) {
    gsap.matchMedia().add("(min-width: 901px)", function () {
      gsap.to(".hero-text", { y: -60, opacity: 0.35, ease: "none", scrollTrigger: { trigger: heroSection, start: "top top", end: "bottom top", scrub: true } });
    });
  }

  /* ----- Enfeites e imagens em parallax (velocidades diferentes) ----- */
  gsap.utils.toArray("[data-speed]").forEach(function (node) {
    const speed = parseFloat(node.getAttribute("data-speed")) || 0;
    const rot = parseFloat(node.getAttribute("data-rotate")) || 0;
    const hero = inHero(node);
    const trigger = node.closest("section") || node;
    const dist = function () { return speed * window.innerHeight; };
    gsap.fromTo(node,
      { y: function () { return hero ? 0 : -dist() / 2; }, rotate: hero ? 0 : -rot / 2 },
      { y: function () { return hero ? dist() : dist() / 2; }, rotate: hero ? rot : rot / 2, ease: "none",
        scrollTrigger: { trigger: trigger, start: hero ? "top top" : "top bottom", end: "bottom top", scrub: 1.2, invalidateOnRefresh: true } });
  });
  /* Enfeites fora do topo também aparecem quando entram na tela */
  gsap.utils.toArray(".deco").forEach(function (node) {
    if (inHero(node)) return;
    gsap.from(node.querySelector(".deco__in"), { scale: 0, rotate: -120, duration: 1.1, ease: "back.out(1.7)", scrollTrigger: { trigger: node, start: "top 95%", once: true } });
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
    return { track: track, dir: m.getAttribute("data-direction") === "right" ? 1 : -1, speed: parseFloat(m.getAttribute("data-marquee-speed")) || 60, x: 0, half: 0 };
  });
  function measureMarquees() { marquees.forEach(function (m) { m.half = m.track.scrollWidth / 2; }); }
  if (marquees.length) {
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
    gsap.ticker.add(function (time, deltaTime) {
      boost *= 0.93;
      const dt = Math.min(deltaTime, 50) / 1000;
      marquees.forEach(function (m) {
        if (!m.half) return;
        m.x += m.dir * scrollDir * (1 + boost) * m.speed * dt;
        m.x = gsap.utils.wrap(-m.half, 0, m.x);
        m.track.style.transform = "translate3d(" + m.x + "px,0,0)";
      });
    });
  }

  /* ----- Títulos e textos que aparecem ----- */
  gsap.utils.toArray('[data-anim="write"]').forEach(function (node) {
    gsap.fromTo(node, writeFrom, Object.assign({ duration: 1.3, ease: "power2.inOut", scrollTrigger: { trigger: node, start: "top 88%", once: true } }, writeTo));
  });
  gsap.utils.toArray('[data-split="words"]').forEach(function (node) {
    const words = splitWords(node, "split-w");
    gsap.from(words, { yPercent: 115, duration: 1, stagger: 0.06, ease: "power3.out", scrollTrigger: { trigger: node, start: "top 90%", once: true } });
  });
  gsap.utils.toArray('[data-anim="up"]').forEach(function (node) {
    gsap.from(node, { y: 36, opacity: 0, duration: 1, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: node, start: "top 94%", once: true } });
  });

  /* ----- Texto do “Sobre” que acende palavra por palavra ----- */
  gsap.utils.toArray("[data-highlight]").forEach(function (node) {
    const words = splitWords(node, "hl-w");
    gsap.fromTo(words, { opacity: 0.2 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: node, start: "top 85%", end: "bottom 55%", scrub: 0.6 } });
  });

  /* ----- Cartões das categorias (todos alinhados, sem inclinação) ----- */
  const catCards = gsap.utils.toArray(".cat-card");
  if (catCards.length) {
    gsap.set(catCards, { opacity: 0, y: 70 });
    gsap.set(".cat-media", { clipPath: "inset(10% 10% 10% 10% round 18px)" });
    gsap.set(".cat-media img", { scale: 1.25 });
    ScrollTrigger.batch(catCards, {
      start: "top 90%",
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: "power3.out", clearProps: "transform,opacity" });
        gsap.to(batch.map(function (c) { return c.querySelector(".cat-media"); }), { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.2, stagger: 0.12, ease: "power3.inOut", clearProps: "clipPath" });
        gsap.to(batch.map(function (c) { return c.querySelector(".cat-media img"); }), { scale: 1, duration: 1.6, stagger: 0.12, ease: "power3.out", clearProps: "transform" });
      }
    });
  }

  /* ----- Cartões de peças ----- */
  revealCards(natalCards);
  revealCards(destaqueCards);
  catalogBatch = revealCards(catalogCards);

  /* ----- Foto do “Sobre”: abre em arco e flutua ----- */
  const aboutMedia = document.querySelector(".about-media");
  if (aboutMedia) {
    gsap.fromTo(aboutMedia, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut", clearProps: "clipPath", scrollTrigger: { trigger: aboutMedia, start: "top 82%", once: true } });
    gsap.fromTo(".about-media img", { yPercent: -6, scale: 1.16 }, { yPercent: 6, scale: 1.16, ease: "none", scrollTrigger: { trigger: aboutMedia, start: "top bottom", end: "bottom top", scrub: true } });
  }

  /* ----- Lançamento: o cartão cresce e a data sobe ----- */
  const savedate = document.querySelector(".savedate");
  if (savedate) {
    gsap.fromTo(savedate, { scale: 0.9, y: 50, borderRadius: 80 }, { scale: 1, y: 0, borderRadius: 32, ease: "none", scrollTrigger: { trigger: savedate, start: "top bottom", end: "top 35%", scrub: 0.8 } });
    gsap.from(".savedate .dg > span", { yPercent: 120, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".savedate .date", start: "top 88%", once: true } });
  }

  /* Recalcula posições quando fontes e imagens terminam de carregar */
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { measureMarquees(); ScrollTrigger.refresh(); });
  }
})();
