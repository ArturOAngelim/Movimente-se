(() => {
  try {
    const savedTheme = localStorage.getItem("movimente-se-theme");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = savedTheme || systemTheme;
  } catch {
    document.documentElement.dataset.theme = "light";
  }
})();

document.addEventListener("DOMContentLoaded", () => {

  // Mostra somente os projetos recomendados pelo questionário, quando houver filtro na URL.
  const recomendacoesParams = new URLSearchParams(window.location.search);
  const slugsRecomendados = (recomendacoesParams.get("recomendados") || "")
    .split(",").map((slug) => slug.trim()).filter(Boolean);
  const idsPorSlug = {
    passos: "passos",
    idosos: "idosos",
    vibe: "vibe",
    servidores: "servidores-vibe",
    mola: "resistencia-mola",
    coletivos: "esportes-coletivos",
    xeque: "xeque-mate",
    agilidade: "agilidade"
  };

  if (slugsRecomendados.length) {
    const catalogo = document.querySelector(".activity-catalog");
    if (catalogo) {
      const idsSelecionados = new Set(slugsRecomendados.map((slug) => idsPorSlug[slug]).filter(Boolean));
      const cardsCatalogo = [...catalogo.querySelectorAll(".activity-card")];
      const encontrados = cardsCatalogo.filter((card) => idsSelecionados.has(card.id));

      if (encontrados.length) {
        cardsCatalogo.forEach((card) => { card.hidden = !idsSelecionados.has(card.id); });
        catalogo.querySelectorAll(".activity-group").forEach((grupo) => {
          const cardsDoGrupo = [...grupo.querySelectorAll(".activity-card")];
          const quantidade = cardsDoGrupo.filter((card) => !card.hidden).length;
          grupo.hidden = quantidade === 0;
          const contador = grupo.querySelector(".activity-group__count");
          if (contador && quantidade) {
            contador.textContent = `${quantidade} ${quantidade === 1 ? "atividade recomendada" : "atividades recomendadas"}`;
          }
        });

        const aviso = document.createElement("aside");
        aviso.className = "recommendation-filter";
        aviso.setAttribute("aria-live", "polite");
        const texto = document.createElement("p");
        texto.textContent = "Estas são as atividades que mais combinam com as suas respostas.";
        const acoes = document.createElement("div");
        acoes.className = "recommendation-filter__actions";
        const refazer = document.createElement("a");
        refazer.href = "descubra.html";
        refazer.textContent = "Refazer questionário";
        const todas = document.createElement("a");
        todas.href = "atividades.html";
        todas.textContent = "Ver todas as atividades";
        acoes.append(refazer, todas);
        aviso.append(texto, acoes);
        catalogo.parentElement.insertBefore(aviso, catalogo);

        const ancora = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null;
        if (ancora && !ancora.hidden) {
          window.requestAnimationFrame(() => ancora.scrollIntoView({ behavior: "smooth", block: "center" }));
        }
      }
    }
  }

  window.addEventListener("pageshow", () => document.documentElement.classList.remove("page-leaving"));
  const themeButtons = [...document.querySelectorAll(".theme-toggle")];
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function updateThemeControls() {
    const isDark = document.documentElement.dataset.theme === "dark";
    const action = isDark ? "Ativar tema claro" : "Ativar tema escuro";
    themeButtons.forEach((button) => {
      button.setAttribute("aria-label", action);
      button.setAttribute("title", action);
      button.setAttribute("aria-pressed", String(isDark));
    });
    themeColor?.setAttribute("content", isDark ? "#0B1512" : "#176B4A");
  }

  function setTheme(theme, persist = true) {
    document.documentElement.dataset.theme = theme;
    if (persist) {
      try { localStorage.setItem("movimente-se-theme", theme); } catch { /* Preferência apenas nesta página. */ }
    }
    updateThemeControls();
  }

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
    });
  });
  updateThemeControls();

  document.querySelectorAll("[data-video-feature]").forEach((feature) => {
    const video = feature.querySelector("video[data-video-src]");
    const cover = feature.querySelector("[data-video-cover]");
    const playButton = feature.querySelector("[data-video-play]");
    const placeholder = feature.querySelector("[data-video-placeholder]");
    const status = feature.querySelector("[data-video-status]");
    const source = video?.dataset.videoSrc.trim();
    if (!source || !cover || !playButton || !status) return;

    if (placeholder) placeholder.hidden = true;
    playButton.hidden = false;
    status.textContent = "Dê o play para conhecer o projeto.";

    function showVideoError() {
      video.pause();
      video.hidden = true;
      cover.hidden = false;
      playButton.disabled = false;
      status.textContent = "Não foi possível reproduzir o vídeo. Tente novamente.";
    }

    video.addEventListener("error", showVideoError);
    playButton.addEventListener("click", async () => {
      playButton.disabled = true;
      status.textContent = "Carregando vídeo…";
      video.hidden = false;
      cover.hidden = true;
      // A URL só é atribuída após o clique para evitar baixar o vídeo na entrada.
      if (!video.getAttribute("src") || video.error) {
        video.src = source;
        video.load();
      }
      try {
        await video.play();
        video.focus();
        playButton.disabled = false;
        status.textContent = "Use os controles para pausar, ajustar o volume ou abrir em tela cheia.";
      } catch {
        showVideoError();
      }
    });
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const backdrop = document.querySelector(".menu-backdrop");
  const siteHeader = document.querySelector(".site-header");
  const menuBackground = [...document.querySelectorAll("main, .site-footer, .site-header .brand, .site-header .theme-toggle, .site-header .header-cta")];
  let previouslyFocused = null;

  let headerFrameRequested = false;
  function updateHeaderState() {
    siteHeader?.classList.toggle("is-scrolled", window.scrollY > 12);
    headerFrameRequested = false;
  }
  updateHeaderState();
  window.addEventListener("scroll", () => {
    if (headerFrameRequested) return;
    headerFrameRequested = true;
    window.requestAnimationFrame(updateHeaderState);
  }, { passive: true });

  const focusableMenuItems = () => nav && menuButton
    ? [...nav.querySelectorAll('a[href], button:not([disabled])'), menuButton]
    : [];

  function setMenuBackgroundInert(inert) {
    menuBackground.forEach((element) => { element.inert = inert; });
  }

  function openMenu() {
    if (!menuButton || !nav || !backdrop) return;
    previouslyFocused = document.activeElement;
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Fechar menu");
    nav.classList.add("is-open");
    backdrop.classList.add("is-open");
    document.body.classList.add("menu-open");
    setMenuBackgroundInert(true);
    focusableMenuItems()[0]?.focus();
  }

  function closeMenu({ restoreFocus = true } = {}) {
    if (!menuButton || !nav || !backdrop) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    setMenuBackgroundInert(false);
    if (restoreFocus) previouslyFocused?.focus();
  }

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  });

  backdrop?.addEventListener("click", () => closeMenu());
  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu({ restoreFocus: false }));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav?.classList.contains("is-open")) {
      closeMenu();
      return;
    }

    if (event.key !== "Tab" || !nav?.classList.contains("is-open")) return;
    const items = focusableMenuItems();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960 && nav?.classList.contains("is-open")) {
      closeMenu({ restoreFocus: false });
    }
  });

  const pageTransitionLinks = [...document.querySelectorAll("a[href]")].filter((link) => {
    if (link.target === "_blank" || link.hasAttribute("download")) return false;
    const destination = new URL(link.href, window.location.href);
    return destination.origin === window.location.origin
      && destination.pathname.endsWith(".html")
      && destination.pathname !== window.location.pathname;
  });

  pageTransitionLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.documentElement.classList.add("page-leaving");
      window.setTimeout(() => window.location.assign(link.href), 180);
    });
  });

  const instagramDialog = document.querySelector("#instagram-contact-dialog");
  const instagramDialogTriggers = [...document.querySelectorAll("[data-instagram-dialog]")];
  let instagramDialogTrigger = null;

  if (instagramDialog) {
    const dialogFocusableItems = () => [...instagramDialog.querySelectorAll('a[href], button:not([disabled])')];

    function openInstagramDialog(trigger) {
      instagramDialogTrigger = trigger;
      instagramDialog.hidden = false;
      document.body.classList.add("dialog-open");
      instagramDialog.querySelector("[data-dialog-close]")?.focus();
    }

    function closeInstagramDialog() {
      instagramDialog.hidden = true;
      document.body.classList.remove("dialog-open");
      instagramDialogTrigger?.focus();
      instagramDialogTrigger = null;
    }

    instagramDialogTriggers.forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openInstagramDialog(trigger);
      });
    });

    instagramDialog.addEventListener("click", (event) => {
      if (event.target === instagramDialog || event.target.closest("[data-dialog-close]")) closeInstagramDialog();
    });

    document.addEventListener("keydown", (event) => {
      if (instagramDialog.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeInstagramDialog();
        return;
      }
      if (event.key !== "Tab") return;
      const items = dialogFocusableItems();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }


  /* Modal de detalhes das atividades */
  const activityCards = [...document.querySelectorAll(".activity-card")];

  if (activityCards.length) {
    const activityDialog = document.createElement("dialog");
    activityDialog.className = "activity-dialog";
    activityDialog.setAttribute("aria-labelledby", "activity-dialog-title");
    activityDialog.innerHTML = `
      <div class="activity-dialog__panel">
        <button class="activity-dialog__close" type="button" aria-label="Fechar detalhes">×</button>
        <div class="activity-dialog__hero">
          <img class="activity-dialog__image" alt="">
          <div class="activity-dialog__hero-shade"></div>
          <div class="activity-dialog__hero-title">
            <p class="eyebrow">Conheça o projeto</p>
            <h2 id="activity-dialog-title"></h2>
          </div>
        </div>
        <div class="activity-dialog__content">
          <p class="activity-dialog__description"></p>
          <section class="activity-dialog__section" aria-labelledby="activity-video-title">
            <h3 id="activity-video-title">Vídeo de apresentação</h3>
            <div class="activity-dialog__video-placeholder">
              <span class="activity-dialog__play" aria-hidden="true">▶</span>
              <p>O vídeo desta atividade será adicionado aqui.</p>
            </div>
          </section>
          <div class="activity-dialog__details">
            <section class="activity-dialog__detail">
              <span class="activity-dialog__detail-icon" aria-hidden="true">◷</span>
              <div><h3>Horários</h3><p>Informações de horário serão adicionadas em breve.</p></div>
            </section>
            <section class="activity-dialog__detail">
              <span class="activity-dialog__detail-icon" aria-hidden="true">⌖</span>
              <div><h3>Locais</h3><p>O local de realização será informado em breve.</p></div>
            </section>
          </div>
          <section class="activity-dialog__signup" aria-labelledby="activity-signup-title">
            <div>
              <p class="eyebrow">Participe</p>
              <h3 id="activity-signup-title">Quero me inscrever</h3>
              <p>Preencha seus dados para demonstrar interesse nesta atividade.</p>
            </div>
            <form class="activity-signup-form">
              <label>Nome completo<input name="nome" type="text" autocomplete="name" required maxlength="120" placeholder="Seu nome"></label>
              <label>E-mail para contato<input name="email" type="email" autocomplete="email" required maxlength="160" placeholder="voce@exemplo.com"></label>
              <label>Telefone (opcional)<input name="telefone" type="tel" autocomplete="tel" maxlength="30" placeholder="(00) 00000-0000"></label>
              <label>Mensagem (opcional)<textarea name="mensagem" rows="3" maxlength="600" placeholder="Conte algo que a equipe precisa saber"></textarea></label>
              <button class="button button--primary" type="submit">Enviar interesse por e-mail</button>
              <p class="activity-signup-form__notice" role="status">O envio abrirá seu aplicativo de e-mail com a mensagem preenchida para a equipe do Movimente-se.</p>
            </form>
          </section>
        </div>
      </div>`;
    document.body.append(activityDialog);

    const dialogTitle = activityDialog.querySelector("#activity-dialog-title");
    const dialogImage = activityDialog.querySelector(".activity-dialog__image");
    const dialogDescription = activityDialog.querySelector(".activity-dialog__description");
    const signupForm = activityDialog.querySelector(".activity-signup-form");
    const closeActivityDialog = () => {
      if (activityDialog.open) activityDialog.close();
    };

    activityDialog.querySelector(".activity-dialog__close")
      .addEventListener("click", closeActivityDialog);

    activityDialog.addEventListener("click", (event) => {
      if (event.target === activityDialog) closeActivityDialog();
    });

    activityDialog.addEventListener("close", () => {
      document.body.classList.remove("activity-dialog-open");
    });

    activityCards.forEach((card) => {
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-haspopup", "dialog");
      const title = card.querySelector("h3")?.textContent.trim() || "Atividade do Movimente-se";
      card.setAttribute("aria-label", `Conheça o projeto: ${title}`);

      function openActivityDialog() {
        const image = card.querySelector(".activity-card__media img");
        const description = card.querySelector(".activity-card__body > p");
        dialogTitle.textContent = title;
        dialogDescription.textContent = description?.textContent.trim() || "";
        if (image) {
          dialogImage.src = image.currentSrc || image.src;
          dialogImage.alt = image.alt || title;
        } else {
          dialogImage.removeAttribute("src");
          dialogImage.alt = title;
        }
        signupForm.dataset.activity = title;
        activityDialog.showModal();
        document.body.classList.add("activity-dialog-open");
      }

      card.addEventListener("click", (event) => {
        if (event.target.closest("a")) event.preventDefault();
        openActivityDialog();
      });
      card.addEventListener("keydown", (event) => {
        if (event.target !== card || !["Enter", " "].includes(event.key)) return;
        event.preventDefault();
        openActivityDialog();
      });
    });

    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!signupForm.reportValidity()) return;
      const formData = new FormData(signupForm);
      const activity = signupForm.dataset.activity || "Atividade do Movimente-se";
      const body = [
        "Olá, equipe do Movimente-se!",
        "",
        "Tenho interesse em participar da atividade: " + activity,
        "Nome: " + formData.get("nome"),
        "E-mail: " + formData.get("email"),
        "Telefone: " + (formData.get("telefone") || "Não informado"),
        "Mensagem: " + (formData.get("mensagem") || "Não informada")
      ].join("\n");
      const subject = "Interesse em inscrição — " + activity;
      window.location.href = "mailto:movimenteseif@gmail.com?subject="
        + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      signupForm.querySelector(".activity-signup-form__notice").textContent =
        "Seu aplicativo de e-mail deve abrir com a mensagem pronta. Revise e envie para concluir o contato.";
    });
  }

  const tabs = [...document.querySelectorAll("[role='tab'][data-team-tab]")];
  const panels = [...document.querySelectorAll("[role='tabpanel'][data-team-panel]")];

  function selectTeamTab(tab, moveFocus = false) {
    const panelId = tab.getAttribute("aria-controls");
    let selectedPanel = null;
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== panelId;
      if (!panel.hidden) selectedPanel = panel;
    });
    window.requestAnimationFrame(() => {
      selectedPanel?.querySelectorAll(".reveal-ready").forEach((card) => card.classList.add("is-visible"));
    });
    if (moveFocus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTeamTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      selectTeamTab(tabs[nextIndex], true);
    });
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealTargets = [...document.querySelectorAll([
      ".section-heading",
      ".activity-card",
      ".activity-group__header",
      ".impact-item",
      ".step",
      ".info-card",
      ".split__media",
      ".institutional-banner",
      ".timeline article",
      ".team-directory__top",
      ".team-tabs",
      ".person-card",
      ".cta-band__inner"
    ].join(","))];

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    revealTargets.forEach((element) => {
      const localIndex = [...element.parentElement.children].indexOf(element);
      element.classList.add("reveal-ready", `reveal-delay-${Math.max(0, localIndex) % 4}`);
      const bounds = element.getBoundingClientRect();
      if (element.offsetParent !== null && bounds.top < window.innerHeight * 0.92) {
        element.classList.add("is-visible");
      } else {
        revealObserver.observe(element);
      }
    });
  }

  document.querySelectorAll("[data-current-year]").forEach((item) => {
    item.textContent = new Date().getFullYear();
  });
});
