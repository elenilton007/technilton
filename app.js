(() => {
  "use strict";

  const WHATSAPP = "5571988730666";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menu do celular ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const menu = document.getElementById("menuMobile");
  const setMenu = (open) => {
    menu.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menuBtn.querySelector("i").className = open ? "fa-solid fa-xmark text-lg" : "fa-solid fa-bars text-lg";
  };
  menuBtn.addEventListener("click", () => setMenu(menu.classList.contains("hidden")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

  /* ---------- Botões de orçamento já escolhem o serviço ---------- */
  const select = document.getElementById("f-servico");
  document.querySelectorAll("[data-service]").forEach((el) =>
    el.addEventListener("click", () => { select.value = el.dataset.service; })
  );

  /* ---------- Diagnóstico ---------- */
  const challenges = {
    tempo: {
      gain: "ECONOMIZAR TEMPO",
      answer: "Tarefa que se repete do mesmo jeito pode rodar sozinha. Eu mapeio a rotina, escrevo a automação em Python e deixo um registro de cada execução para conferência.",
      area: "Automação de processos",
    },
    info: {
      gain: "ORGANIZAR INFORMAÇÕES",
      answer: "Eu reúno as planilhas em um banco de dados SQL bem estruturado e monto relatórios e painéis em cima dele. Todo mundo passa a olhar para o mesmo número.",
      area: "Banco de dados e análise de dados",
    },
    sistema: {
      gain: "MELHORAR PROCESSOS",
      answer: "Eu levanto como a operação funciona hoje e desenvolvo um sistema web sob medida, com as telas e as regras do seu negócio, entregue com código-fonte e documentação.",
      area: "Desenvolvimento de sistemas",
    },
    suporte: {
      gain: "USAR A TECNOLOGIA COM EFICIÊNCIA",
      answer: "Eu atendo, diagnostico a causa, resolvo e documento o ambiente. Com inventário e procedimentos anotados, o próximo problema é resolvido mais rápido.",
      area: "Tecnologia e suporte de TI",
    },
    industria: {
      gain: "CONTROLAR O PROCESSO",
      answer: "Programo lógica Ladder para CLPs Siemens e Schneider, integro com a IHM e posso construir o software que consome os dados do processo.",
      area: "Automação industrial",
    },
  };
  const buttons = document.querySelectorAll(".challenge");
  const show = (key) => {
    const c = challenges[key];
    document.getElementById("chGain").textContent = c.gain;
    document.getElementById("chAnswer").textContent = c.answer;
    document.getElementById("chArea").textContent = c.area;
    document.getElementById("chCta").dataset.service = c.area;
    buttons.forEach((b) => {
      const on = b.dataset.key === key;
      b.setAttribute("aria-checked", String(on));
      b.classList.toggle("border-cyberCyan", on);
      b.classList.toggle("bg-cyberCyan/10", on);
    });
  };
  buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.key)));
  document.getElementById("chCta").addEventListener("click", (e) => { select.value = e.currentTarget.dataset.service; });
  show("tempo");

  /* ---------- Formulário: valida e abre o WhatsApp ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const openedAt = Date.now();
  const setErr = (id, field, msg) => {
    document.getElementById(id).textContent = msg;
    if (field) field.setAttribute("aria-invalid", msg ? "true" : "false");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const empresa = form.empresa.value.trim();
    const servico = form.servico.value;
    const msg = form.mensagem.value.trim();
    const lgpd = form.lgpd.checked;

    setErr("e-nome", form.nome, nome.length < 2 ? "Informe seu nome." : "");
    setErr("e-servico", form.servico, servico ? "" : "Escolha o tipo de serviço.");
    setErr("e-msg", form.mensagem, msg.length < 20 ? "Descreva com um pouco mais de detalhe (mínimo de 20 caracteres)." : "");
    setErr("e-lgpd", form.lgpd, lgpd ? "" : "Aceite a política de privacidade para enviar.");

    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) { firstInvalid.focus(); status.textContent = ""; return; }

    // Robôs preenchem o campo invisível ou enviam em menos de 3 segundos.
    if (form.site.value || Date.now() - openedAt < 3000) {
      status.textContent = "Aguarde alguns segundos e tente de novo.";
      status.className = "mt-4 text-sm text-amber-400";
      return;
    }


    const text = [
      "Olá! Vim pelo site da TechNilton e quero solicitar um orçamento.",
      "",
      `Nome: ${nome}`,
      empresa ? `Empresa: ${empresa}` : null,
      `Serviço: ${servico}`,
      "",
      msg,
    ].filter((l) => l !== null).join("\n");

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    status.textContent = "O WhatsApp foi aberto com a sua mensagem pronta. Falta só tocar em enviar por lá.";
    status.className = "mt-4 text-sm text-green-400";
  });

  /* ---------- Animação do topo: rede de nós (dados e conexões) ---------- */
  const canvas = document.getElementById("heroCanvas");
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, nodes = [], raf = 0, running = true;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(70, Math.floor((w * h) / 16000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      c: Math.random() < 0.15 ? "#7C3AED" : Math.random() < 0.5 ? "#00D4FF" : "#0066FF",
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(0, 212, 255, ${0.18 * (1 - d / 130)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = a.c;
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2); ctx.fill();
    }
  };

  const step = () => {
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    draw();
    if (running) raf = requestAnimationFrame(step);
  };

  resize();
  window.addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });
  if (reduceMotion) {
    draw(); // imagem parada para quem pediu menos movimento
  } else {
    step();
    document.addEventListener("visibilitychange", () => {
      running = !document.hidden;
      cancelAnimationFrame(raf);
      if (running) step();
    });
  }
})();
