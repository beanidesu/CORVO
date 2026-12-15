/* corvo · portfólio — router por #hash e páginas.
   Os dados estão em js/data.js e o lettering em js/logo.js. */
(function () {
  "use strict";

  const D = window.CORVO;
  const L = window.CORVO_LOGO;
  const app = document.getElementById("conteudo");
  const topo = document.getElementById("topo");
  const rodape = document.getElementById("rodape");
  const EXT = D.site.extensaoImagens;
  const REDES = (D.site.redes || []).filter((r) => r.url && r.url !== "#");
  let limpar = [];
  let rotaAnterior = "";

  /* ---------- utilitários ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const areaPorId = (id) => D.areas.find((a) => a.id === id);
  const projetoPorId = (id) => D.projetos.find((p) => p.id === id);
  const doArea = (id) => D.projetos.filter((p) => p.area === id);
  const pasta = (p) => "assets/projetos/" + p.id + "/";
  const capaSrc = (p) => p.capaUrl || pasta(p) + "capa." + EXT;
  const galSrc = (p, k) => (p.imagens && p.imagens[k]) || pasta(p) + String(k + 1).padStart(2, "0") + "." + EXT;
  /* vídeos: aceita o endereço normal do Vimeo (ou do YouTube) e converte para o de incorporar */
  function embed(u) {
    u = String(u || "").trim();
    let m = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/i);
    if (m && /player\.vimeo\.com/i.test(u)) return u;
    if (m) return "https://player.vimeo.com/video/" + m[1] + "?dnt=1&title=0&byline=0&portrait=0" + (m[2] ? "&h=" + m[2] : "");
    m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{6,})/i);
    if (m) return "https://www.youtube-nocookie.com/embed/" + m[1];
    return u;
  }
  const videosDe = (p) => (p.videos && p.videos.length ? p.videos : p.video && p.videoUrl ? [p.videoUrl] : [])
    .map((v) => (typeof v === "string" ? { url: v } : v));
  const nProj = (n) => n + (n === 1 ? " projeto" : " projetos");
  const reduzir = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const logo = (cls) =>
    '<svg class="logo ' + (cls || "") + '" viewBox="' + L.vb + '" role="img" aria-label="corvo" fill="currentColor">' +
    L.d.map((d) => '<path fill-rule="nonzero" d="' + d + '"/>').join("") + "</svg>";

  /* espaço de imagem: mostra um bloco reservado até o ficheiro existir */
  function slot(o) {
    const ph =
      '<div class="ph" aria-hidden="true">' + (o.video ? '<span class="play"></span>' : "") +
      "<b>" + esc(o.rotulo) + "</b><i>" + esc(o.caminho) + "</i></div>";
    const url = o.iframe
      ? '<iframe src="' + esc(o.iframe) + '" title="' + esc(o.alt || "vídeo") + '" allowfullscreen loading="lazy"></iframe>'
      : "";
    return (
      '<figure class="slot' + (o.cls ? " " + o.cls : "") + '" style="aspect-ratio:' + esc(o.ratio) + '"' +
      (o.src ? ' data-src="' + esc(o.src) + '"' : "") + ' data-alt="' + esc(o.alt || "") + '">' +
      (o.iframe ? "" : ph) + url + "</figure>"
    );
  }
  /* carrega cada imagem quando se aproxima do ecrã; se falhar, tenta outra vez (até 3 vezes).
     as imagens do próprio site levam ?v=versão, para a cache do navegador não guardar uma falha antiga. */
  const VERSAO = D.site.versao ? String(D.site.versao) : "";
  const local = (u) => !/^(https?:)?\/\//i.test(u);
  function carregar(f) {
    const base = f.getAttribute("data-src");
    const tentar = (n) => {
      const im = new Image();
      if (!local(base)) im.referrerPolicy = "no-referrer";
      im.onload = () => {
        im.alt = f.getAttribute("data-alt") || "";
        im.decoding = "async";
        f.appendChild(im);
        f.classList.add("tem-img");
        requestAnimationFrame(() => im.classList.add("ok"));
      };
      im.onerror = () => { if (n < 3) setTimeout(() => tentar(n + 1), 700 * (n + 1)); };
      let u = base;
      if (local(base)) u += (VERSAO || n ? "?" : "") + (VERSAO ? "v=" + VERSAO : "") + (n ? (VERSAO ? "&" : "") + "t=" + Date.now() : "");
      im.src = u;
    };
    tentar(0);
  }
  function hidratar(raiz) {
    const lista = raiz.querySelectorAll(".slot[data-src]");
    if (!("IntersectionObserver" in window)) { lista.forEach(carregar); return; }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); carregar(e.target); } });
    }, { rootMargin: "900px 0px" });
    lista.forEach((f) => io.observe(f));
    limpar.push(() => io.disconnect());
  }

  function cartao(p, comArea, ratio) {
    const a = areaPorId(p.area);
    return (
      '<a class="cartao" href="#projeto-' + p.id + '">' +
      slot({ src: capaSrc(p), ratio: ratio || "1/1", rotulo: "capa." + EXT, caminho: pasta(p), alt: p.titulo + ", " + p.tipo }) +
      '<div class="info"><h3>' + esc(p.titulo) + '</h3><span class="seta" aria-hidden="true">→</span>' +
      '<span class="tipo">' + esc(p.tipo) + (comArea ? " · " + esc(a.nome) : "") + "</span></div></a>"
    );
  }

  /* ---------- topo e rodapé ---------- */
  const NAV = [
    ["portfolio", "/", "portfólio"],
    ["sobre", ".", "sobre"],
    ["manifesto", ".", "manifesto"],
    ["contactos", "—", "contactos"]
  ];
  function desenharTopo(nome) {
    const ativo = nome === "projeto" ? "portfolio" : nome;
    topo.innerHTML =
      '<div class="wrap"><a href="#" aria-label="corvo, página inicial">' + logo() + "</a>" +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">menu</button>' +
      '<nav class="nav" id="nav" aria-label="principal">' +
      NAV.map((n) => '<a href="#' + n[0] + '"' + (n[0] === ativo ? ' aria-current="page"' : "") + '><span class="marca">' + n[1] + "</span>" + n[2] + "</a>").join("") +
      "</nav></div>";
    const btn = topo.querySelector(".menu-btn");
    const nav = topo.querySelector(".nav");
    btn.addEventListener("click", () => {
      const aberto = nav.classList.toggle("aberto");
      btn.setAttribute("aria-expanded", aberto ? "true" : "false");
      btn.textContent = aberto ? "fechar" : "menu";
    });
  }
  function desenharRodape() {
    const s = D.site;
    rodape.innerHTML =
      '<div class="wrap"><div>' + logo() +
      '<p class="cinza" style="max-width:28ch">corvo conta histórias.<br>' + esc(s.autor) + ", " + esc(s.cidade) + '</p></div>' +
      "<div><h4>páginas</h4><ul>" +
      '<li><a href="#portfolio">portfólio</a></li><li><a href="#sobre">sobre</a></li><li><a href="#manifesto">manifesto</a></li><li><a href="#contactos">contactos</a></li></ul></div>' +
      "<div><h4>contacto</h4><ul><li><a href=\"mailto:" + esc(s.email) + "\">" + esc(s.email) + "</a></li>" +
      REDES.map((r) => '<li><a href="' + esc(r.url) + '" rel="noopener">' + esc(r.nome) + "</a></li>").join("") + "</ul></div>" +
      '<div class="fim"><span>© ' + s.ano + " corvo · " + esc(s.autor) + "</span><span>nevermore.</span></div></div>";
  }

  /* ---------- início ---------- */
  function paginaInicio() {
    const destaque = D.projetos.filter((p) => p.destaque).sort((x, y) => x.destaque - y.destaque);
    const razoes = ["16/9", "auto", "auto", "2/1", "4/3", "4/3"];
    const marq = D.clientes.map((c) => "<span>" + esc(c) + "</span>").join("");
    const marq2 = D.clientes.map((c) => '<span aria-hidden="true">' + esc(c) + "</span>").join("");
    const html =
      '<section class="heroi escuro grelha" aria-labelledby="h-hero"><canvas aria-hidden="true"></canvas><div class="wrap">' +
      '<p class="etq">/ Beatriz Almeida · design, multimédia e game design</p>' +
      '<h1 class="disp" id="h-hero">a construir mundos onde vale a pena perder-se</h1>' +
      '<p class="lead">os mundos são feitos de mais do que pixels. constroem-se com histórias, sistemas e os detalhes de que nos lembramos.</p>' +
      '<a class="pilula" href="#portfolio">explorar trabalhos</a></div></section>' +

      '<section class="statement nevoa grelha"><div class="wrap">' +
      '<h2 class="disp">a contar histórias todos os dias</h2>' +
      '<p class="a">cada projeto tem uma história para contar.</p>' +
      '<p class="b">através de design ponderado e ideias com significado, nasce trabalho que liga as pessoas, fala com elas e fica com elas.</p></div></section>' +

      '<section class="escuro secao"><div class="wrap"><div class="cab-sec">' +
      '<h2 class="disp-m"><span class="marca">/</span>trabalhos selecionados</h2>' +
      '<a class="ligacao" href="#portfolio">— ver todos os trabalhos</a></div>' +
      '<div class="dest">' + destaque.map((p, i) => cartao(p, true, razoes[i])).join("") + "</div></div></section>" +

      '<section class="claro secao"><div class="wrap"><div class="cab-sec"><h2 class="disp-m"><span class="marca">/</span>áreas</h2>' +
      '<p class="cinza peq" style="max-width:36ch">cada área reúne os trabalhos pela forma como contam a história.</p></div>' +
      '<ul class="areas">' +
      D.areas.map((a, i) =>
        '<li><a href="#portfolio-' + a.id + '"><span class="n">' + String(i + 1).padStart(2, "0") + '</span><span class="nome">' + esc(a.nome) +
        '</span><span class="q">' + nProj(doArea(a.id).length) + '</span><span class="seta" aria-hidden="true">→</span></a></li>').join("") +
      "</ul></div></section>" +

      '<section class="escuro faixa" aria-label="trabalhos para"><div class="wrap rotulo"><span class="cinza peq">/ trabalhos para</span></div>' +
      '<div class="faixa-in">' + marq + marq2 + "</div></section>" +

      '<section class="corvo cta grelha"><div class="wrap"><h2 class="disp">tens uma história para contar?</h2>' +
      '<a class="pilula" href="#contactos">— falar</a></div></section>';
    return { html, titulo: "corvo · " + D.site.autor, depois: (raiz) => pixeis(raiz.querySelector(".heroi")) };
  }

  /* hero: quadrados da grelha acendem junto ao cursor */
  function pixeis(sec) {
    if (!sec || reduzir()) return;
    const cv = sec.querySelector("canvas");
    const cx = cv.getContext("2d");
    const S = 37;
    let w = 0, h = 0, raf = 0;
    const cel = new Map();
    function medir() {
      const r = cv.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function tocar(x, y) {
      const R = 3, gx = Math.floor(x / S), gy = Math.floor(y / S);
      for (let dx = -R; dx <= R; dx++) for (let dy = -R; dy <= R; dy++) {
        const d = Math.hypot(dx, dy);
        if (d > R) continue;
        const k = (gx + dx) + "," + (gy + dy);
        const a = (1 - d / (R + 0.6)) * 0.2;
        if (a > (cel.get(k) || 0)) cel.set(k, a);
      }
      if (!raf) raf = requestAnimationFrame(passo);
    }
    function passo() {
      cx.clearRect(0, 0, w, h);
      cel.forEach((a, k) => {
        const p = k.split(",");
        cx.fillStyle = "rgba(255,255,255," + a.toFixed(3) + ")";
        cx.fillRect(p[0] * S + 1, p[1] * S + 1, S - 2, S - 2);
        a *= 0.92;
        if (a < 0.01) cel.delete(k); else cel.set(k, a);
      });
      raf = cel.size ? requestAnimationFrame(passo) : 0;
    }
    const mover = (e) => { const r = cv.getBoundingClientRect(); tocar(e.clientX - r.left, e.clientY - r.top); };
    medir();
    window.addEventListener("resize", medir);
    sec.addEventListener("pointermove", mover);
    limpar.push(() => { window.removeEventListener("resize", medir); sec.removeEventListener("pointermove", mover); cancelAnimationFrame(raf); });
  }

  /* ---------- portfólio ---------- */
  function paginaPortfolio(rota) {
    const sel = rota.area;
    const chips =
      '<a href="#portfolio"' + (!sel ? ' aria-current="true"' : "") + ">tudo<small>" + D.projetos.length + "</small></a>" +
      D.areas.map((a) => '<a href="#portfolio-' + a.id + '"' + (sel === a.id ? ' aria-current="true"' : "") + ">" + esc(a.nome) + "<small>" + doArea(a.id).length + "</small></a>").join("");
    const secs = D.areas.filter((a) => !sel || a.id === sel).map((a) => {
      const i = D.areas.indexOf(a);
      const ps = doArea(a.id);
      return (
        '<section class="area-sec" id="area-' + a.id + '" aria-labelledby="t-' + a.id + '"><header>' +
        '<span class="n">/ ' + String(i + 1).padStart(2, "0") + '</span><h2 class="disp" id="t-' + a.id + '">' + esc(a.nome) + "</h2>" +
        "<p>" + esc(a.texto) + " " + nProj(ps.length) + ".</p></header>" +
        '<div class="grade">' + ps.map((p) => cartao(p, false, "1/1")).join("") + "</div></section>"
      );
    }).join("");
    const html =
      '<div class="escuro"><section class="pag-topo"><div class="wrap"><p class="cinza">/ portfólio</p>' +
      '<h1 class="disp">portfólio</h1>' +
      '<p class="lead">trabalhos organizados por área. o resto é preto, branco e cinzento: a cor é das histórias.</p></div></section>' +
      '<nav class="filtros" aria-label="áreas do portfólio"><div class="wrap">' + chips + "</div></nav>" +
      '<div class="wrap" id="lista">' + secs + "</div></div>";
    const a = sel ? areaPorId(sel) : null;
    return { html, titulo: (a ? a.nome + " · " : "") + "portfólio · corvo", manterScroll: true };
  }

  /* ---------- projeto ---------- */
  function paginaProjeto(p) {
    const a = areaPorId(p.area);
    const i = D.projetos.indexOf(p), n = D.projetos.length;
    const ant = D.projetos[(i - 1 + n) % n], seg = D.projetos[(i + 1) % n];
    const linhas = [["área", a.nome], ["origem", p.origem === "cliente" ? "" : p.origem], ["cliente", p.cliente], ["papel", p.papel], ["evento", p.evento], ["ano", p.ano]]
      .filter((l) => l[1]);
    const r = (p.capa || "16/9").split("/");
    const horizontal = r[0] / r[1] >= 1.4;
    const hero = horizontal
      ? '<div class="wrap proj-capa">' + slot({ src: capaSrc(p), ratio: p.capa, rotulo: "capa." + EXT, caminho: pasta(p), alt: p.titulo + ", " + p.tipo }) + "</div>"
      : "";
    const textos = (p.texto || []).map((t) => "<p>" + esc(t) + "</p>").join("");
    const partes = p.partes ? '<ul class="partes">' + p.partes.map((t) => '<li><span class="marca">.</span>' + esc(t) + "</li>").join("") + "</ul>" : "";
    /* vídeos: horizontais em linha inteira; verticais lado a lado (1 ao centro, 2 centrados, 3 em linha) */
    const vids = videosDe(p).map((v) => {
      const q = String(v.ratio || "16/9").split("/");
      return Object.assign({ horiz: q[0] / q[1] >= 1.3, ratio: (v.ratio || "16/9") }, v);
    });
    const nv = vids.filter((v) => !v.horiz).length;
    let iv = 0;
    const video = vids.length
      ? '<div class="wrap galeria videos">' +
        vids.map((v, k) => {
          let c = "full";
          if (!v.horiz) { iv++; c = nv === 1 ? "v1" : nv === 2 ? (iv === 1 ? "v2a" : "v2b") : "third"; }
          return '<div class="' + c + '">' + slot({ ratio: v.ratio, rotulo: "vídeo", caminho: "", video: true, iframe: embed(v.url), alt: (v.titulo || "vídeo") + ": " + p.titulo + (vids.length > 1 ? " (" + (k + 1) + ")" : "") }) + "</div>";
        }).join("") + "</div>"
      : "";
    const gal = (p.slots || []).map((s, k) => {
      const q = s.split(":");
      const nome = String(k + 1).padStart(2, "0");
      return '<div class="' + q[0] + '">' + slot({ src: galSrc(p, k), ratio: q[1], rotulo: nome + "." + EXT, caminho: pasta(p), alt: p.titulo + ", imagem " + (k + 1) }) + "</div>";
    }).join("");
    const html =
      '<article class="escuro"><header class="pag-topo proj-topo"><div class="wrap">' +
      '<p class="trilho"><span><a href="#portfolio">/ portfólio</a></span><span><a href="#portfolio-' + a.id + '">. ' + esc(a.nome) + "</a></span></p>" +
      '<h1 class="disp">' + esc(p.titulo) + '</h1><p class="tipo">' + esc(p.tipo) + "</p></div></header>" +
      hero +
      '<section class="proj-info"><div class="wrap"><div><p class="resumo">' + esc(p.resumo) + '</p><div class="texto">' + textos + "</div>" + partes + "</div>" +
      '<dl class="meta">' + linhas.map((l) => "<dt>" + l[0] + "</dt><dd>" + esc(l[1]) + "</dd>").join("") + "</dl></div></section>" +
      video +
      '<div class="wrap galeria' + (p.continua ? " continua" : "") + '">' + gal + "</div>" +
      '<nav class="proj-nav" aria-label="outros projetos"><div class="wrap">' +
      '<a href="#projeto-' + ant.id + '"><span class="cinza peq">/ anterior</span><span class="nome">' + esc(ant.titulo) + '</span><span class="cinza peq">' + esc(ant.tipo) + "</span></a>" +
      '<a href="#projeto-' + seg.id + '"><span class="cinza peq">próximo —</span><span class="nome">' + esc(seg.titulo) + '</span><span class="cinza peq">' + esc(seg.tipo) + "</span></a>" +
      "</div></nav></article>";
    return { html, titulo: p.titulo + ", " + p.tipo + " · corvo" };
  }

  /* ---------- sobre ---------- */
  function paginaSobre() {
    const cap = [
      ["antes de tudo", "antes de haver portfólio, havia histórias. inventá-las, contá-las e ouvi-las sempre foi a minha maneira de olhar para o mundo."],
      ["cinema", "no secundário segui cinema. foi lá que percebi que uma história também se conta com luz, enquadramento, ritmo e silêncio, muito antes de alguém dizer uma palavra."],
      ["design", "vim para design e vi que era o mesmo gesto por outros meios. tipografia, cor, espaço e imagem contam uma história antes de ela ser lida, e é essa parte do storytelling que mais me interessa."],
      ["game design", "o interesse que mais cresce é o game design, porque junta tudo o que gosto: cinema, animação, design, narrativa e sistemas. num jogo a história deixa de se ler e passa a viver-se."]
    ];
    const html =
      '<div class="claro"><section class="pag-topo"><div class="wrap"><p class="cinza">/ sobre</p>' +
      '<h1 class="disp" style="font-size:clamp(2.4rem,6.4vw,6rem);max-width:17ch">desde pequena que amo contar histórias.</h1></div></section>' +
      '<section class="sobre-grid"><div class="wrap">' +
      '<figure class="retrato">' + slot({ src: "assets/sobre/retrato." + EXT, ratio: "3/4", rotulo: "retrato." + EXT, caminho: "assets/sobre/", alt: "retrato de " + D.site.autor, cls: "cinzento" }) +
      "<figcaption>retrato a preto e branco, como o resto do site.</figcaption></figure>" +
      "<div>" +
      cap.map((c, i) => '<div class="capitulo"><span class="n">/ ' + String(i + 1).padStart(2, "0") + '</span><div><h3 class="disp-m">' + esc(c[0]) + "</h3><p>" + esc(c[1]) + "</p></div></div>").join("") +
      '<div class="fecho"><p>corvo é o nome que dei a tudo isto. um ideal, uma forma de pensar e de fazer, que existe por si e cria universos.</p><a class="ligacao" href="#manifesto">— ler o manifesto</a></div>' +
      '<dl class="factos"><dt>nome</dt><dd>' + esc(D.site.autor) + "</dd><dt>agora</dt><dd>a terminar a licenciatura em design</dd>" +
      "<dt>também</dt><dd>freelancer em design gráfico e edição de vídeo</dd>" +
      "<dt>interesses</dt><dd>game design, cinema, animação e narrativa</dd>" +
      "<dt>base</dt><dd>" + esc(D.site.cidade) + "</dd></dl></div></div></section></div>" +
      '<section class="corvo cta grelha"><div class="wrap"><h2 class="disp">tens uma história para contar?</h2><a class="pilula" href="#contactos">— falar</a></div></section>';
    return { html, titulo: "sobre · corvo" };
  }

  /* ---------- manifesto ---------- */
  const MANIFESTO = [
    ["/", "corvo é um ideal."],
    ["/", "uma forma de pensar. uma forma de fazer. um universo que existe porque foi criado, e que é quem o criou sem ser quem o criou."],
    [".", "corvo não explica. cria o ambiente e deixa a história acontecer."],
    [".", "o Edgar Allan Poe sabia-o: uma igreja sem luz já é uma história sombria; uma igreja cheia de luz já é outra. o ambiente fala primeiro."],
    ["—", "tudo a preto, branco e cinzento, porque o que interessa é o que se conta, não quem conta."],
    ["—", "corvo é o quadro em branco. as histórias é que brilham. a cor é delas."],
    ["/", "o corvo veio de um poema e ficou. nevermore: nunca mais."],
    ["/", "nunca mais uma história sem universo. nunca mais um universo sem história."],
    [".", "do antigo ao novo: o poema, a tinta, o corvo, e o código, o ecrã, o jogo. cabe tudo no mesmo universo."],
    [".", "começa no design. não acaba aí."],
    ["—", "nenhuma frase começa por maiúscula. a maiúscula é o que os olhos já viram."],
    ["/", "corvo existe."]
  ];
  function paginaManifesto() {
    const html =
      '<div class="escuro manifesto grelha"><div class="wrap"><span class="etq">/ manifesto</span>' +
      MANIFESTO.map((m, i) => '<p class="linha' + (i === 0 ? " ativa" : "") + '"><span class="m" aria-hidden="true">' + m[0] + "</span><span>" + esc(m[1]) + "</span></p>").join("") +
      '<div class="fim"><a class="pilula" href="#portfolio">ver os trabalhos</a></div></div></div>';
    return {
      html, titulo: "manifesto · corvo",
      depois: (raiz) => {
        const ls = raiz.querySelectorAll(".linha");
        if (!("IntersectionObserver" in window)) { ls.forEach((l) => l.classList.add("ativa")); return; }
        const io = new IntersectionObserver((es) => {
          es.forEach((e) => { if (e.isIntersecting) { ls.forEach((l) => l.classList.remove("ativa")); e.target.classList.add("ativa"); } });
        }, { rootMargin: "-42% 0px -48% 0px", threshold: 0 });
        ls.forEach((l) => io.observe(l));
        limpar.push(() => io.disconnect());
      }
    };
  }

  /* ---------- contactos ---------- */
  function paginaContactos() {
    const s = D.site;
    const html =
      '<div class="claro"><section class="pag-topo"><div class="wrap"><p class="cinza">/ contactos</p>' +
      '<h1 class="disp" style="font-size:clamp(2.4rem,7vw,6.5rem);max-width:15ch">vamos contar uma história?</h1>' +
      '<p class="lead">conta o que tens em mãos: uma marca, um vídeo, um jogo, uma ideia ainda sem forma.</p></div></section>' +
      '<section class="contacto-grid"><div class="wrap"><div><ul class="lista-contacto">' +
      '<li><span class="k">nome</span><span>' + esc(s.autor) + '</span></li>' +
      '<li><span class="k">email</span><span><a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a><button class="copiar" type="button" data-copiar="' + esc(s.email) + '">copiar</button></span></li>' +
      REDES.map((r) => '<li><span class="k">' + esc(r.nome) + '</span><a href="' + esc(r.url) + '" rel="noopener">' + esc(r.nome) + " →</a></li>").join("") +
      '<li><span class="k">base</span><span>' + esc(s.cidade) + '</span></li></ul></div>' +
      '<div><form class="contacto" id="form-contacto" novalidate>' +
      '<div class="campo-duplo"><div class="campo"><label for="f-nome">nome</label><input id="f-nome" name="nome" type="text" autocomplete="name" required></div>' +
      '<div class="campo"><label for="f-email">email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div></div>' +
      '<div class="campo"><label for="f-tipo">sobre o quê</label><select id="f-tipo" name="tipo">' +
      ["design gráfico", "branding", "design editorial", "vídeo e animação", "game design", "web e digital", "fotografia", "outra coisa"].map((t) => "<option>" + t + "</option>").join("") + "</select></div>" +
      '<div class="campo"><label for="f-msg">mensagem</label><textarea id="f-msg" name="msg" required></textarea></div>' +
      '<button class="pilula" type="submit">— preparar mensagem</button>' +
      '<div class="resultado" id="resultado" role="status" aria-live="polite"></div></form></div></div></section></div>';
    return {
      html, titulo: "contactos · corvo",
      depois: (raiz) => {
        const f = raiz.querySelector("#form-contacto");
        const out = raiz.querySelector("#resultado");
        const copiar = (txt, btn) => {
          const fim = () => { const o = btn.textContent; btn.textContent = "copiado"; setTimeout(() => { btn.textContent = o; }, 1600); };
          try { navigator.clipboard.writeText(txt).then(fim, () => {}); } catch (e) { /* sem permissão: o texto fica visível para copiar à mão */ }
        };
        raiz.querySelectorAll("[data-copiar]").forEach((b) => b.addEventListener("click", () => copiar(b.getAttribute("data-copiar"), b)));
        f.addEventListener("submit", (e) => {
          e.preventDefault();
          const v = (n) => f.elements[n].value.trim();
          if (!v("nome") || !v("email") || !v("msg")) { out.className = "resultado visivel"; out.innerHTML = "<p>preenche o nome, o email e a mensagem.</p>"; return; }
          const assunto = "contacto pelo portfólio: " + v("tipo");
          const corpo = "olá,\n\n" + v("msg") + "\n\n" + v("nome") + " (" + v("email") + ")";
          out.className = "resultado visivel";
          out.innerHTML = "<p>a mensagem está pronta. se o teu programa de email não abrir, copia o texto e envia-o para " + esc(s.email) + ".</p>" +
            "<pre>" + esc("assunto: " + assunto + "\n\n" + corpo) + '</pre><button class="pilula" type="button" id="copiar-msg">copiar mensagem</button>';
          out.querySelector("#copiar-msg").addEventListener("click", (ev) => copiar("assunto: " + assunto + "\n\n" + corpo, ev.currentTarget));
          try { window.location.href = "mailto:" + s.email + "?subject=" + encodeURIComponent(assunto) + "&body=" + encodeURIComponent(corpo); } catch (err) { /* mantém o texto acima */ }
        });
      }
    };
  }

  /* ---------- router ---------- */
  function rota() {
    const h = (location.hash || "").replace(/^#/, "");
    if (!h) return { nome: "inicio" };
    if (h === "portfolio") return { nome: "portfolio", area: null };
    if (h.indexOf("portfolio-") === 0) { const a = h.slice(10); return { nome: "portfolio", area: areaPorId(a) ? a : null }; }
    if (h.indexOf("projeto-") === 0) { const p = projetoPorId(h.slice(8)); return p ? { nome: "projeto", projeto: p } : { nome: "portfolio", area: null }; }
    if (["sobre", "manifesto", "contactos"].indexOf(h) > -1) return { nome: h };
    return { nome: "inicio" };
  }
  function desenhar() {
    limpar.forEach((f) => f()); limpar = [];
    const r = rota();
    let pg;
    if (r.nome === "portfolio") pg = paginaPortfolio(r);
    else if (r.nome === "projeto") pg = paginaProjeto(r.projeto);
    else if (r.nome === "sobre") pg = paginaSobre();
    else if (r.nome === "manifesto") pg = paginaManifesto();
    else if (r.nome === "contactos") pg = paginaContactos();
    else pg = paginaInicio();
    desenharTopo(r.nome);
    app.innerHTML = pg.html;
    document.title = pg.titulo;
    hidratar(app);
    if (pg.depois) pg.depois(app);
    if (pg.manterScroll && rotaAnterior === "portfolio") {
      const alvo = app.querySelector("#lista");
      if (alvo) window.scrollTo({ top: Math.max(0, alvo.getBoundingClientRect().top + window.scrollY - 140), behavior: "instant" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    rotaAnterior = r.nome;
  }

  desenharRodape();
  window.addEventListener("hashchange", desenhar);
  document.querySelector(".skip").addEventListener("click", (e) => { e.preventDefault(); app.focus(); });
  desenhar();
})();
