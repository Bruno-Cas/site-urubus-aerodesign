// ==== ENTRANCE ANIMATION ====
(function initEntrance() {
  const overlay = document.getElementById("entrance-overlay");
  if (!overlay) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Exibe em todo carregamento, exceto com reduced motion ativo
  if (reduceMotion) {
    overlay.remove();
    return;
  }

  // Sem JS o site visível: esconder conteúdo e exibir overlay só via JS
  const contentElements = document.querySelectorAll("header, main, footer");
  contentElements.forEach(function (el) {
    el.classList.add("content-hidden");
  });
  overlay.classList.add("entrance-active");

  const windContainer = document.getElementById("entrance-wind");
  const windDensity = 120;
  let intervalId;

  function createWindLine() {
    const line = document.createElement("div");
    line.classList.add("entrance-wind-line");

    const positionPercent = Math.random() * 50 + 25;
    line.style.left = positionPercent + "%";

    const curveDirection = positionPercent < 50 ? -1 : 1;
    line.style.setProperty("--curve-dir", curveDirection);

    const height = Math.random() * 300 + 250;
    line.style.height = height + "px";

    const duration = Math.random() * 0.6 + 0.5;
    const randomOpacity = Math.random() * 0.5 + 0.2;
    line.style.setProperty("--wind-opacity", randomOpacity);

    line.style.animation = `entranceWindDrop ${duration}s ease-in infinite`;

    windContainer.appendChild(line);

    setTimeout(() => {
      line.remove();
    }, duration * 1000 + 100);
  }

  intervalId = setInterval(createWindLine, windDensity);

  // No máximo ~2s de entrada, contado a partir do DOMContentLoaded
  function revealSite() {
    clearInterval(intervalId);

    overlay.classList.add("fade-out");

    contentElements.forEach(function (el) {
      el.classList.remove("content-hidden");
      el.classList.add("content-visible");
    });

    setTimeout(function () {
      overlay.remove();
    }, 700);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      setTimeout(revealSite, 2000);
    });
  } else {
    setTimeout(revealSite, 2000);
  }
})();

// ==== CLIENT-SIDE TRANSLATION (PT <-> EN) ====
const translations = {
  pt: {
    "nav-home": "HOME",
    "nav-sobre": "SOBRE",
    "nav-equipe": "EQUIPE",
    "nav-trajet": "TRAJETÓRIA",
    "nav-patro": "PATROCINADORES",
    "nav-contato": "CONTATO",
    "hero-subtitle": "Equipe de Aerodesign da Universidade Estadual de Campinas",
    "hero-cta": "CONHEÇA NOSSA EQUIPE",
    "hero-video-play": "Assistir ao vídeo da Urubus Aerodesign",
    "hero-video-title": "Vídeo da Urubus Aerodesign",
    "sobre-quem-somos": "QUEM SOMOS",
    "sobre-a-equipe": "A EQUIPE",
    "sobre-fundada": "Fundada em 2002, a Urubus Aerodesign é uma equipe extracurricular focada no desenvolvimento de aeromodelos competitivos. Administrada por alunos de diversos institutos da Universidade Estadual de Campinas (Unicamp), a equipe atua em todas as etapas da criação de uma aeronave radiocontrolada: desde o projeto conceitual até a manufatura. Anualmente, representa a Unicamp na competição SAE Brasil AeroDesign, buscando sempre inovar e atingir a excelência.",
    "sobre-card1-title": "Valores e missão",
    "sobre-card1-desc": "Nossa missão é desenvolver aeronaves de alto desempenho com inovação, excelência técnica e trabalho em equipe, representando a Unicamp com orgulho na competição SAE Brasil AeroDesign. Visamos ser referência em aerodesign universitário, unindo conhecimento teórico e prática de voo.",
    "sobre-card1-valores": "<strong>Nossos valores:</strong> competitividade, inovação, criatividade, cooperação e liderança.",
    "sobre-card3-title": "Não caminhamos sozinhos",
    "sobre-card3-desc": "Nossas conquistas são possíveis apenas pelo apoio de nossos patrocinadores.",
    "sobre-btn-patroc": "Patrocinadores",
    "equipe-areas": "ÁREAS",
    "equipe-lead": "Conheça os departamentos técnicos da Urubus Aerodesign",
    "area-aerodinamica": "AERODINÂMICA",
    "area-aerodinamica-desc":
      "Responsável pelo estudo das forças do ar sobre a aeronave, garantindo sustentação e eficiência.",
    "area-estabilidade": "ESTABILIDADE E CONTROLE",
    "area-estabilidade-desc":
      "Garante que a aeronave seja controlável e mantenha uma trajetória segura durante o voo.",
    "area-desempenho": "DESEMPENHO",
    "area-desempenho-desc":
      "Analisa a performance da aeronave, calculando distâncias de decolagem, pouso e carga paga.",
    "area-estruturas": "ESTRUTURAS",
    "area-estruturas-desc":
      "Projeta a fuselagem e componentes para suportar as cargas de voo com leveza e resistência.",
    "area-eletrica": "ELÉTRICA",
    "area-eletrica-desc":
      "Cuida de toda a parte eletrônica, sistemas de telemetria e aquisição de dados.",
    "area-cargas": "CARGAS E AEROELASTICIDADE",
    "area-cargas-desc":
      "Analisa os esforços estruturais e a interação entre as forças aerodinâmicas e a flexibilidade da estrutura.",
    "area-marketing": "MARKETING",
    "area-marketing-desc":
      "Gerencia a imagem da equipe, captação de patrocínios e divulgação do projeto.",
    "trajetoria-titulo": "NOSSA TRAJETÓRIA",
    "trajetoria-lead": "A evolução da Urubus Aerodesign ao longo dos anos",
    "timeline-2025-title": "ALGUM TITULO",
    "timeline-2025-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2024-title": "ALGUM TITULO",
    "timeline-2024-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2023-title": "ALGUM TITULO",
    "timeline-2023-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2018-title": "TITULO",
    "timeline-2018-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2016-title": "ALGUM TITULO",
    "timeline-2016-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2014-title": "ALGUM TITULO",
    "timeline-2014-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "patro-titulo": "PATROCINADORES",
    "patro-lead": "Empresas que fazem nosso voo ser possível",
    "patro-btn-parceiro": "SEJA UM PARCEIRO",
    "contato-titulo": "FALE CONOSCO",
    "contato-lead": "Dúvidas, parcerias ou imprensa?",
    "contato-comercial": "Contato Comercial",
    "contato-desc":
      "Para propostas de patrocínio e assuntos institucionais, envie um e-mail para nossa equipe.",
    "contato-endereco": "Rua Bernardo Sayão, 100 Cidade Universitária, Campinas - SP",
    "contato-endereco-texto": "Rua Bernardo Sayão, 100 Cidade Universitária, Campinas - SP",
  },
  en: {
    "nav-home": "HOME",
    "nav-sobre": "ABOUT",
    "nav-equipe": "TEAM",
    "nav-trajet": "JOURNEY",
    "nav-patro": "SPONSORS",
    "nav-contato": "CONTACT",
    "hero-subtitle": "Aerodesign Team of the University of Campinas",
    "hero-cta": "MEET OUR TEAM",
    "hero-video-play": "Watch the Urubus Aerodesign video",
    "hero-video-title": "Urubus Aerodesign video",
    "sobre-quem-somos": "WHO WE ARE",
    "sobre-a-equipe": "THE TEAM",
    "sobre-fundada": "Founded in 2002, Urubus Aerodesign is an extracurricular team focused on the development of competitive model aircraft. Managed by students from various institutes of the State University of Campinas (Unicamp), the team works on all stages of creating a radio-controlled aircraft: from conceptual design to manufacturing. Every year, it represents Unicamp in the SAE Brasil AeroDesign competition, always seeking to innovate and achieve excellence.",
    "sobre-card1-title": "Values and Mission",
    "sobre-card1-desc": "Our mission is to develop high-performance aircraft with innovation, technical excellence and teamwork, representing Unicamp with pride in the SAE Brasil AeroDesign competition. We aim to be a reference in university aerodesign, combining theoretical knowledge and flight practice.",
    "sobre-card1-valores": "<strong>Our values:</strong> competitiveness, innovation, creativity, cooperation and leadership.",
    "sobre-card3-title": "We Do Not Walk Alone",
    "sobre-card3-desc": "Our achievements are possible only with the support of our sponsors.",
    "sobre-btn-patroc": "Sponsors",
    "equipe-areas": "AREAS",
    "equipe-lead": "Get to know the technical departments of Urubus Aerodesign",
    "area-aerodinamica": "AERODYNAMICS",
    "area-aerodinamica-desc":
      "Responsible for studying the forces of air on the aircraft, ensuring lift and efficiency.",
    "area-estabilidade": "STABILITY AND CONTROL",
    "area-estabilidade-desc":
      "Ensures the aircraft is controllable and maintains a safe trajectory during flight.",
    "area-desempenho": "PERFORMANCE",
    "area-desempenho-desc":
      "Analyzes aircraft performance, calculating takeoff, landing and payload distances.",
    "area-estruturas": "STRUCTURES",
    "area-estruturas-desc":
      "Designs the fuselage and components to withstand flight loads with lightness and strength.",
    "area-eletrica": "ELECTRICAL",
    "area-eletrica-desc":
      "Handles all electronics, telemetry systems and data acquisition.",
    "area-cargas": "LOADS AND AEROELASTICITY",
    "area-cargas-desc":
      "Analyzes structural loads and the interaction between aerodynamic forces and structural flexibility.",
    "area-marketing": "MARKETING",
    "area-marketing-desc":
      "Manages the team image, sponsorship acquisition and project promotion.",
    "trajetoria-titulo": "OUR JOURNEY",
    "trajetoria-lead": "The evolution of Urubus Aerodesign over the years",
    "timeline-2025-title": "SOME TITLE",
    "timeline-2025-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2024-title": "SOME TITLE",
    "timeline-2024-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2023-title": "SOME TITLE",
    "timeline-2023-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2018-title": "TITLE",
    "timeline-2018-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2016-title": "SOME TITLE",
    "timeline-2016-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "timeline-2014-title": "SOME TITLE",
    "timeline-2014-desc":
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    "patro-titulo": "SPONSORS",
    "patro-lead": "Companies that make our flight possible",
    "patro-btn-parceiro": "BECOME A PARTNER",
    "contato-titulo": "CONTACT US",
    "contato-lead": "Questions, partnerships or press?",
    "contato-comercial": "Commercial Contact",
    "contato-desc":
      "For sponsorship proposals and institutional matters, send an email to our team.",
    "contato-endereco": "Rua Bernardo Sayão, 100 University City, Campinas - SP",
    "contato-endereco-texto": "Rua Bernardo Sayão, 100 University City, Campinas - SP",
  },
};

function setLanguage(lang) {
  document.documentElement.setAttribute("lang", lang === "pt" ? "pt-BR" : "en");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute("aria-label", translations[lang][key]);
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    const key = el.getAttribute("data-i18n-title");
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute("title", translations[lang][key]);
    }
  });

  // Update active button state
  document.querySelectorAll("#lang-selector .lang-btn").forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-lang") === lang) {
      btn.classList.add("active");
    }
  });

  try {
    localStorage.setItem("urubus-lang", lang);
  } catch (e) {
    // localStorage indisponível (ex.: modo privado)
  }
}

function initLanguage() {
  let saved = null;
  try {
    saved = localStorage.getItem("urubus-lang");
  } catch (e) {
    // localStorage indisponível
  }
  const lang = saved || "pt"; // default to Portuguese
  setLanguage(lang);
}

// Initialize language on DOM ready
document.addEventListener("DOMContentLoaded", initLanguage);

// Wire up language buttons
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("#lang-selector .lang-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const lang = this.getAttribute("data-lang");
      setLanguage(lang);
    });
  });
});

// ==== VÍDEO DO HERO (iframe só é criado no clique) ====
document.addEventListener("DOMContentLoaded", function () {
  const heroVideo = document.getElementById("hero-video");
  const playButton = document.getElementById("hero-video-play");
  if (!heroVideo || !playButton) return;

  playButton.addEventListener("click", function () {
    const lang =
      document.documentElement.getAttribute("lang") === "en" ? "en" : "pt";
    const iframe = document.createElement("iframe");
    iframe.title = translations[lang]["hero-video-title"];
    iframe.setAttribute("data-i18n-title", "hero-video-title");
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    );
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");

    let videoUrl =
      "https://www.youtube-nocookie.com/embed/emwfA8nj730?autoplay=1";
    // O YouTube exige um Referer/Origin válido; em file:// não existe origem HTTP.
    if (
      window.location.protocol === "http:" ||
      window.location.protocol === "https:"
    ) {
      videoUrl +=
        "&origin=" + encodeURIComponent(window.location.origin);
    }
    iframe.src = videoUrl;

    heroVideo.replaceChildren(iframe);
    iframe.focus();
  });
});

// ==== MENU ATIVO (SCROLL SPY COM INTERSECTIONOBSERVER) ====
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = Array.from(
    document.querySelectorAll(
      "header nav#nav-esq ul#menu-principal li a[href^='#']"
    )
  );
  if (!navLinks.length) return;

  const sectionItems = navLinks
    .map(function (link) {
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      return section ? { id: id, link: link, section: section } : null;
    })
    .filter(Boolean);

  if (!sectionItems.length) return;

  const lastSectionId = sectionItems[sectionItems.length - 1].id;
  let activeSectionId = null;
  let wasAtPageBottom = false;

  function setActiveSection(id) {
    if (!id || id === activeSectionId) return;
    activeSectionId = id;
    sectionItems.forEach(function (item) {
      const isActive = item.id === id;
      item.link.classList.toggle("active", isActive);
      if (isActive) {
        item.link.setAttribute("aria-current", "true");
      } else {
        item.link.removeAttribute("aria-current");
      }
    });
  }

  function isAtPageBottom() {
    const doc = document.documentElement;
    return window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
  }

  function updateActiveFromLayout() {
    if (isAtPageBottom()) {
      setActiveSection(lastSectionId);
      return;
    }

    // Linha de referência na mesma altura da margem inferior do observer (35% da viewport)
    const triggerY = window.innerHeight * 0.35;
    let currentId = sectionItems[0].id;
    sectionItems.forEach(function (item) {
      if (item.section.getBoundingClientRect().top <= triggerY) {
        currentId = item.id;
      }
    });
    setActiveSection(currentId);
  }

  sectionItems.forEach(function (item) {
    item.link.addEventListener("click", function () {
      setActiveSection(item.id);
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function () {
        if (!isAtPageBottom()) {
          updateActiveFromLayout();
        }
      },
      {
        rootMargin: "-85px 0px -65% 0px",
        threshold: 0,
      }
    );

    sectionItems.forEach(function (item) {
      observer.observe(item.section);
    });
  }

  // Garante o link da última seção no fim da página e atualiza ao sair do rodapé
  let bottomTicking = false;
  function handleBottomFallback() {
    bottomTicking = false;
    const atBottom = isAtPageBottom();
    if (atBottom) {
      setActiveSection(lastSectionId);
    } else if (wasAtPageBottom) {
      updateActiveFromLayout();
    }
    wasAtPageBottom = atBottom;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!bottomTicking) {
        bottomTicking = true;
        window.requestAnimationFrame(handleBottomFallback);
      }
    },
    { passive: true }
  );

  wasAtPageBottom = isAtPageBottom();
  if (wasAtPageBottom) {
    setActiveSection(lastSectionId);
  } else if ("IntersectionObserver" in window) {
    window.requestAnimationFrame(updateActiveFromLayout);
  } else {
    updateActiveFromLayout();
  }
});

// função mobile (JS puro)
const iconeMenu = document.querySelector("header nav#nav-esq button#icone-menu");
const menuPrincipal = document.querySelector(
  "header nav#nav-esq ul#menu-principal"
);
const MOBILE_MENU_BREAKPOINT = 1024;

function mostramenu() {
  if (!iconeMenu || !menuPrincipal) return;

  // Mostra o menu principal com animação
  menuPrincipal.classList.remove("animate__fadeOutRight");
  menuPrincipal.classList.add(
    "animate__animated",
    "animate__fadeInRight",
    "animate",
  );
  menuPrincipal.style.display = "flex";

  // Adiciona a classe 'ativo' no botão para disparar o CSS e atualiza ARIA
  iconeMenu.classList.add("ativo");
  iconeMenu.setAttribute("aria-expanded", "true");
  iconeMenu.setAttribute("aria-label", "Fechar menu");
  document.body.classList.add("no-scroll");
}

function escondermenu() {
  if (!iconeMenu || !menuPrincipal) return;

  menuPrincipal.classList.remove("animate__fadeInRight");
  menuPrincipal.classList.add(
    "animate__animated",
    "animate__fadeOutRight",
    "animate",
  );

  setTimeout(() => {
    // Só esconde se o menu não tiver sido reaberto nesse meio tempo e ainda estiver no mobile
    if (!iconeMenu.classList.contains("ativo") && window.innerWidth <= MOBILE_MENU_BREAKPOINT) {
      menuPrincipal.style.display = "none";
      menuPrincipal.classList.remove("animate__fadeOutRight");
    }
  }, 500);

  // Remove a classe 'ativo' para os ícones voltarem ao normal
  iconeMenu.classList.remove("ativo");
  iconeMenu.setAttribute("aria-expanded", "false");
  iconeMenu.setAttribute("aria-label", "Abrir menu");
  document.body.classList.remove("no-scroll");
}

if (iconeMenu) {
  iconeMenu.addEventListener("click", function () {
    if (!iconeMenu.classList.contains("ativo")) {
      mostramenu();
    } else {
      escondermenu();
    }
  });
}

// Fecha o menu mobile com a tecla Esc
document.addEventListener("keydown", function (event) {
  if (
    event.key === "Escape" &&
    iconeMenu &&
    iconeMenu.classList.contains("ativo")
  ) {
    escondermenu();
  }
});

document
  .querySelectorAll("header nav#nav-esq ul#menu-principal li a")
  .forEach(function (link) {
    link.addEventListener("click", function () {
      // Verifica se a tela está no breakpoint do menu mobile
      if (window.innerWidth <= MOBILE_MENU_BREAKPOINT) {
        escondermenu();
      }
    });
  });

window.addEventListener("resize", function () {
  if (window.innerWidth > MOBILE_MENU_BREAKPOINT && menuPrincipal && iconeMenu) {
    // Se a tela for maior que 1024px, remove o display: flex/none e as animações
    menuPrincipal.style.display = "";
    menuPrincipal.classList.remove(
      "animate__animated",
      "animate__fadeInRight",
      "animate__fadeOutRight",
    );

    // Reseta o estado do menu hamburguer
    iconeMenu.classList.remove("ativo");
    iconeMenu.setAttribute("aria-expanded", "false");
    iconeMenu.setAttribute("aria-label", "Abrir menu");
    document.body.classList.remove("no-scroll");
  }
});
window.addEventListener("scroll", function() {
  var header = document.querySelector("header");
  var divisor = document.querySelector(".divisor-suave");
  
  // Calcula a altura do header (a seção Home inteira)
  var alturaHome = header.offsetHeight;
  
  // Se o scroll passou de 80% da altura da Home, mostra a linha
  if (window.scrollY > (alturaHome - 150)) {
    divisor.classList.add("ativo");
  } else {
    divisor.classList.remove("ativo");
  }
});

// Atualiza o ano do rodapé automaticamente
document.addEventListener("DOMContentLoaded", function () {
  const anoAtual = document.getElementById("ano-atual");
  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }
});
