/* ==========================================================================
   Viva Sua Profissão — JavaScript Interativo (Grupo Powerspark)
   - Menu mobile acessível
   - Simulador Neural de Afinidade (SVG interativo na Home)
   - Filtro de Categorias, Tags e Busca (trilhas.html)
   - Validação de Formulário de Captação de Leads + Download PDF (contato.html)
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Menu Mobile
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var menu = document.querySelector("[data-nav-menu]");
    if (!toggle || !menu) return;

    function closeMenu() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", expanded ? "false" : "true");
      menu.classList.toggle("is-open", !expanded);
    });

    menu.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Simulador Interativo: Mapa Neural de Afinidade (index.html)
     ------------------------------------------------------------------------ */
  function initNeuralSimulator() {
    var container = document.getElementById("neural-simulator");
    if (!container) return;

    var buttons = container.querySelectorAll("[data-interest]");
    var synapses = container.querySelectorAll("[data-synapse]");
    var nodes = container.querySelectorAll("[data-node]");
    var resultTag = document.getElementById("sim-result-tag");
    var resultTitle = document.getElementById("sim-result-title");
    var resultDesc = document.getElementById("sim-result-desc");
    var resultLink = document.getElementById("sim-result-link");

    var TRACKS = {
      dl: {
        tag: "MATCH 96% // ARQUITETURA NEURAL",
        title: "Engenheiro(a) de Deep Learning",
        desc: "Você se identifica com matemática intuitiva, otimização de arquiteturas profundas, treinamento em GPU e eficiência de inferência.",
        url: "trilhas/engenheiro-deep-learning.html",
        cta: "Explorar Trilha de Deep Learning"
      },
      cv: {
        tag: "MATCH 95% // IA MULTIMODAL",
        title: "Especialista em Visão Computacional",
        desc: "Seu perfil combina percepção visual com tecnologia: redes convolucionais, Vision Transformers, saúde digital e robótica.",
        url: "trilhas/visao-computacional-multimodal.html",
        cta: "Explorar Visão Computacional"
      },
      llm: {
        tag: "MATCH 94% // DADOS & LINGUAGEM",
        title: "Cientista de Dados & Pesquisa em LLMs",
        desc: "Você gosta de linguagem, análise crítica e método científico: arquitetura Transformer, embeddings, RAG e avaliação ética.",
        url: "trilhas/pesquisa-llms-ciencia-dados.html",
        cta: "Explorar Pesquisa em LLMs"
      },
      guia: {
        tag: "MATCH 97% // PRIMEIRO PROJETO",
        title: "Guia Prático: Do Zero ao Primeiro Projeto Neural",
        desc: "Você quer colocar a mão na massa construindo sistemas passo a passo com Python, PyTorch e portfólio real no GitHub.",
        url: "trilhas/guia-primeiro-projeto-neural.html",
        cta: "Abrir Guia Prático de Entrada"
      }
    };

    var selected = new Set(["logica"]);

    function computeBestTrack() {
      var scores = { dl: 0, cv: 0, llm: 0, guia: 0 };
      if (selected.has("logica")) {
        scores.dl += 3;
        scores.llm += 1;
      }
      if (selected.has("visual")) {
        scores.cv += 3;
        scores.dl += 1;
      }
      if (selected.has("linguagem")) {
        scores.llm += 3;
        scores.cv += 1;
      }
      if (selected.has("codigo")) {
        scores.guia += 3;
        scores.dl += 1;
      }

      if (selected.size === 0) {
        return "guia";
      }

      var best = "dl";
      var bestScore = -1;
      Object.keys(scores).forEach(function (key) {
        if (scores[key] > bestScore) {
          bestScore = scores[key];
          best = key;
        }
      });
      return best;
    }

    function render() {
      var activeTrack = computeBestTrack();

      buttons.forEach(function (btn) {
        var key = btn.getAttribute("data-interest");
        btn.setAttribute("aria-pressed", selected.has(key) ? "true" : "false");
      });

      synapses.forEach(function (line) {
        var interests = (line.getAttribute("data-synapse") || "").split(",");
        var tracks = (line.getAttribute("data-track") || "").split(",");
        var interestMatch = interests.some(function (i) {
          return selected.has(i);
        });
        var trackMatch = tracks.indexOf(activeTrack) !== -1;

        if (interestMatch || trackMatch) {
          line.classList.add("is-active");
          line.classList.remove("is-dim");
        } else {
          line.classList.remove("is-active");
          line.classList.add("is-dim");
        }
      });

      nodes.forEach(function (node) {
        var group = node.getAttribute("data-node");
        var isOn = selected.has(group) || group === activeTrack || group === "core";
        node.style.opacity = isOn ? "1" : "0.42";
      });

      var info = TRACKS[activeTrack];
      resultTag.textContent = info.tag;
      resultTitle.textContent = info.title;
      resultDesc.textContent = info.desc;
      resultLink.setAttribute("href", info.url);
      resultLink.textContent = info.cta + " →";
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-interest");
        if (selected.has(key) && selected.size > 1) {
          selected.delete(key);
        } else {
          selected.add(key);
        }
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------------
     3. Filtro de Categorias, Tags e Busca (trilhas.html)
     ------------------------------------------------------------------------ */
  function initCatalogFilters() {
    var catalog = document.getElementById("trilhas-catalog");
    if (!catalog) return;

    var cards = Array.prototype.slice.call(catalog.querySelectorAll("[data-card]"));
    var catChips = document.querySelectorAll("[data-filter-cat]");
    var tagChips = document.querySelectorAll("[data-filter-tag]");
    var searchInput = document.getElementById("search-trilhas");
    var statusEl = document.getElementById("filter-status");
    var emptyEl = document.getElementById("empty-trilhas");
    var resetBtn = document.getElementById("reset-filters");

    var params = new URLSearchParams(window.location.search);
    var state = {
      cat: params.get("categoria") || "todas",
      tag: params.get("tag") || "todas",
      q: params.get("q") || ""
    };

    if (searchInput && state.q) {
      searchInput.value = state.q;
    }

    function syncUrl() {
      var next = new URLSearchParams();
      if (state.cat !== "todas") next.set("categoria", state.cat);
      if (state.tag !== "todas") next.set("tag", state.tag);
      if (state.q.trim() !== "") next.set("q", state.q.trim());
      var qs = next.toString();
      var newUrl = window.location.pathname + (qs ? "?" + qs : "");
      window.history.replaceState(null, "", newUrl);
    }

    function applyFilters() {
      var query = state.q.trim().toLowerCase();
      var visibleCount = 0;

      catChips.forEach(function (btn) {
        var val = btn.getAttribute("data-filter-cat");
        var active = val === state.cat;
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      tagChips.forEach(function (btn) {
        var val = btn.getAttribute("data-filter-tag");
        var active = val === state.tag;
        btn.classList.toggle("is-selected", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      cards.forEach(function (card) {
        var cardCat = card.getAttribute("data-cat") || "";
        var cardTags = (card.getAttribute("data-tags") || "").split(",");
        var cardText = (card.textContent || "").toLowerCase();

        var matchCat = state.cat === "todas" || cardCat === state.cat;
        var matchTag = state.tag === "todas" || cardTags.indexOf(state.tag) !== -1;
        var matchSearch = query === "" || cardText.indexOf(query) !== -1;

        var show = matchCat && matchTag && matchSearch;
        card.style.display = show ? "" : "none";
        if (show) visibleCount += 1;
      });

      if (statusEl) {
        statusEl.textContent = "Exibindo " + visibleCount + " de " + cards.length + " trilhas disponíveis";
      }
      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }

      syncUrl();
    }

    catChips.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.cat = btn.getAttribute("data-filter-cat");
        applyFilters();
      });
    });

    tagChips.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var chosen = btn.getAttribute("data-filter-tag");
        state.tag = state.tag === chosen ? "todas" : chosen;
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.q = searchInput.value;
        applyFilters();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.cat = "todas";
        state.tag = "todas";
        state.q = "";
        if (searchInput) searchInput.value = "";
        applyFilters();
      });
    }

    applyFilters();
  }

  /* ------------------------------------------------------------------------
     4. Validação do Formulário de Leads + Liberação do Guia PDF (contato.html)
     ------------------------------------------------------------------------ */
  function initLeadForm() {
    var form = document.getElementById("lead-form");
    if (!form) return;

    var nome = document.getElementById("nome");
    var email = document.getElementById("email");
    var momento = document.getElementById("momento");
    var trilha = document.getElementById("trilha");
    var objetivo = document.getElementById("objetivo");
    var mensagem = document.getElementById("mensagem");
    var aceite = document.getElementById("aceite");
    var summaryErr = document.getElementById("form-summary-error");
    var successPanel = document.getElementById("form-success");
    var successDetails = document.getElementById("success-details");
    var resetFormBtn = document.getElementById("reset-lead-form");

    function setError(input, message) {
      var errEl = document.getElementById("err-" + input.id);
      if (message) {
        input.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        if (errEl) errEl.textContent = message;
      } else {
        input.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
        if (errEl) errEl.textContent = "";
      }
    }

    function validateField(input) {
      var val = (input.value || "").trim();

      if (input.id === "nome") {
        if (val.length < 3) {
          setError(input, "Informe seu nome completo (mínimo de 3 caracteres).");
          return false;
        }
      }

      if (input.id === "email") {
        var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
        if (!emailOk) {
          setError(input, "Digite um e-mail válido (ex.: estudante@email.com).");
          return false;
        }
      }

      if (input.id === "momento" && val === "") {
        setError(input, "Selecione seu momento atual de estudos.");
        return false;
      }

      if (input.id === "trilha" && val === "") {
        setError(input, "Escolha uma trilha de interesse.");
        return false;
      }

      if (input.id === "mensagem") {
        var precisaMsg = objetivo && objetivo.value === "duvida";
        if (precisaMsg && val.length < 10) {
          setError(input, "Para enviar uma dúvida, escreva pelo menos 10 caracteres.");
          return false;
        }
      }

      if (input.id === "aceite" && !input.checked) {
        setError(input, "Confirme a autorização de envio demonstrativo.");
        return false;
      }

      setError(input, "");
      return true;
    }

    [nome, email, momento, trilha, objetivo, mensagem, aceite].forEach(function (field) {
      if (!field) return;
      var evt = field.tagName === "SELECT" || field.type === "checkbox" ? "change" : "input";
      field.addEventListener(evt, function () {
        validateField(field);
        if (field.id === "objetivo" && mensagem) {
          validateField(mensagem);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var fields = [nome, email, momento, trilha, mensagem, aceite];
      var firstInvalid = null;
      var allValid = true;

      fields.forEach(function (f) {
        if (!validateField(f)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = f;
        }
      });

      if (!allValid) {
        if (summaryErr) summaryErr.hidden = false;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (summaryErr) summaryErr.hidden = true;

      var trilhaLabel = trilha.options[trilha.selectedIndex].text;
      var acaoTexto = objetivo.value === "duvida"
        ? "Dúvida registrada e Guia PDF liberado!"
        : "Cadastro confirmado e Guia PDF liberado!";

      if (successDetails) {
        successDetails.textContent = acaoTexto + " Obrigado, " + nome.value.trim() +
          ". Selecionamos materiais focados em \"" + trilhaLabel + "\" para o e-mail " + email.value.trim() + ".";
      }

      form.hidden = true;
      if (successPanel) {
        successPanel.hidden = false;
        successPanel.focus();
      }
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", function () {
        form.reset();
        [nome, email, momento, trilha, mensagem, aceite].forEach(function (f) {
          setError(f, "");
        });
        if (summaryErr) summaryErr.hidden = true;
        if (successPanel) successPanel.hidden = true;
        form.hidden = false;
        nome.focus();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initNeuralSimulator();
    initCatalogFilters();
    initLeadForm();
  });
})();
