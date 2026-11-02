"use client";

import { useEffect, useRef, useState } from "react";

const QUESTIONS = [
  {
    q: "Em que cidade se passa a série?",
    a: ["Miami", "Nova York", "Los Angeles", "Chicago"],
  },
  {
    q: "Qual é a profissão de Dexter na polícia?",
    a: [
      "Analista de padrões de sangue",
      "Médico legista",
      "Detetive de homicídios",
      "Perito em balística",
    ],
  },
  {
    q: "Qual é o nome da irmã adotiva de Dexter?",
    a: ["Debra", "Rita", "Lumen", "Hannah"],
  },
  {
    q: "Quem ensinou a Dexter o “Código”?",
    a: ["Harry, seu pai adotivo", "Doakes", "Brian, seu irmão", "O Dr. Vogel"],
  },
  {
    q: "Qual é o nome do barco de Dexter?",
    a: ["Slice of Life", "Dark Passenger", "Blood Line", "Code Red"],
  },
  {
    q: "Como Dexter guarda “lembranças” das suas vítimas?",
    a: [
      "Gotas de sangue em lâminas de vidro",
      "Fotos em um álbum",
      "Mechas de cabelo",
      "Objetos pessoais em uma caixa",
    ],
  },
  {
    q: "Qual é o verdadeiro nome do Assassino da Trindade (Trinity)?",
    a: ["Arthur Mitchell", "Travis Marshall", "Brian Moser", "Miguel Prado"],
  },
  {
    q: "Qual é o nome do irmão biológico de Dexter, o Assassino do Caminhão de Gelo?",
    a: ["Brian Mooser", "Arthur Mitchell", "Jordan Chase", "Isaak Sirko"],
  },
  {
    q: "Qual é o nome do filho de Dexter com Rita?",
    a: ["Harrison", "Cody", "Astor", "Harry"],
  },
  {
    q: "Qual sargento desconfia de Dexter desde o início da série?",
    a: ["James Doakes", "Angel Batista", "Joey Quinn", "Maria LaGuerta"],
  },
];
const PASS_RATIO = 0.8;
const LETTERS = ["A", "B", "C", "D"];

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function newRound() {
  return shuffle(QUESTIONS).map(({ q, a }) => ({
    q,
    correct: a[0],
    options: shuffle(a),
  }));
}

export default function Home() {
  const [round, setRound] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [attempt, setAttempt] = useState(0);
  const [picked, setPicked] = useState(null);
  const [prize, setPrize] = useState(null);
  const confettiRef = useRef(null);

  const finished = round && answers.length === round.length;
  const hits = answers.filter((a) => a.ok).length;
  const passed = finished && hits / round.length >= PASS_RATIO;

  useEffect(() => {
    if (passed) launchConfetti(confettiRef.current);
  }, [passed]);

  function start() {
    setRound(newRound());
    setAnswers([]);
    setPrize(null);
    setAttempt((n) => n + 1);
    window.scrollTo({ top: 0 });
  }

  function answer(i) {
    if (picked !== null) return;
    const current = round[answers.length];
    const chosen = current.options[i];
    setPicked(i);
    setTimeout(() => {
      setPicked(null);
      setAnswers((prev) => [
        ...prev,
        { q: current.q, chosen, ok: chosen === current.correct },
      ]);
      window.scrollTo({ top: 0 });
    }, 320);
  }

  function choosePrize(value) {
    setPrize(value);
    launchConfetti(confettiRef.current);
  }

  let screen;
  if (!round) {
    screen = (
      <>
        <div className="label">
          <span>Departamento de Polícia de Miami</span>
          <strong>Caso #MF-01</strong>
        </div>
        <h1>
          <span className="kicker">Quiz Dexter:</span>você conhece o Código?
        </h1>
        <p>
          São 10 perguntas sobre a série, uma de cada vez. Se você acertar 80%
          ou mais (8 de 10), ganha um prêmio de verdade.
        </p>
        <p className="muted">
          Não tem limite de tentativas. E prometo que ninguém vai acabar
          embrulhado em plástico.
        </p>
        <button className="btn" type="button" onClick={start}>
          Começar
        </button>
        <hr className="rule" />
        <p className="signature">
          Feito com amor (e luvas de látex) pelo seu marido.
        </p>
      </>
    );
  } else if (!finished) {
    const index = answers.length;
    const current = round[index];
    const n = index + 1;
    screen = (
      <>
        <div className="label">
          <span>Amostra {String(n).padStart(2, "0")}</span>
          <strong aria-label={`Pergunta ${n} de ${round.length}`}>
            {n}/{round.length}
          </strong>
        </div>
        <div className="progress" aria-hidden="true">
          {round.map((_, i) => (
            <span
              key={i}
              className={i < index ? "done" : i === index ? "current" : ""}
            />
          ))}
        </div>
        <p className="question">{current.q}</p>
        <div className={`options ${picked !== null ? "locked" : ""}`}>
          {current.options.map((opt, i) => (
            <button
              key={opt}
              type="button"
              className={`option ${picked === i ? "picked" : ""}`}
              onClick={() => answer(i)}
            >
              <span className="letter">{LETTERS[i]}</span>
              <span className="text">{opt}</span>
            </button>
          ))}
        </div>
      </>
    );
  } else {
    const pct = Math.round((hits / round.length) * 100);
    const score = (
      <div className="score">
        <b>{pct}%</b>Você acertou {hits} de {round.length} — {pct}%
      </div>
    );

    screen = passed ? (
      <>
        <div className="label">
          <span>Laudo final</span>
          <strong>Caso encerrado</strong>
        </div>
        {score}
        <h2>Parabéns! Você conhece o Código de cor e ganhou um prêmio!</h2>
        {prize ? (
          <div className="final">
            Escolha registrada! Seu marido te deve{" "}
            {prize === "pizza" ? "uma pizza 🍕" : "um doce 🍬"}. Pode cobrar! ❤️
            <small>Mostre esta tela para ele como prova</small>
          </div>
        ) : (
          <>
            <p>Escolha o seu prêmio:</p>
            <div className="prizes">
              <button
                className="prize"
                type="button"
                onClick={() => choosePrize("doce")}
              >
                <span className="emoji">🍬</span>Um doce
              </button>
              <button
                className="prize"
                type="button"
                onClick={() => choosePrize("pizza")}
              >
                <span className="emoji">🍕</span>Uma pizza
              </button>
            </div>
          </>
        )}
      </>
    ) : (
      <>
        <div className="label">
          <span>Laudo final</span>
          <strong>Tentativa {attempt}</strong>
        </div>
        {score}
        <h2>Até o Dexter erra às vezes... mas não muitas vezes.</h2>
        <p className="muted">
          Faltou pouco para o prêmio. Estas são as amostras que não bateram (a
          resposta certa continua em sigilo):
        </p>
        <ul className="misses">
          {answers
            .filter((a) => !a.ok)
            .map((m) => (
              <li key={m.q}>
                <span className="q">{m.q}</span>
                <span className="a">
                  Sua resposta: <em>{m.chosen}</em>
                </span>
              </li>
            ))}
        </ul>
        <button className="btn" type="button" onClick={start}>
          Tentar de novo
        </button>
      </>
    );
  }

  return (
    <>
      <Splatter />
      <canvas ref={confettiRef} className="confetti" aria-hidden="true" />
      <main>
        <section className="slide" aria-live="polite">
          <div className="screen" key={`${attempt}-${answers.length}`}>
            {screen}
          </div>
        </section>
      </main>
    </>
  );
}

/* Respingos de sangue sutis no fundo */
function Splatter() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    function draw() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);

      let seed = 7;
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const clusters = [
        { x: w * 0.08, y: h * 0.12, r: 26 },
        { x: w * 0.92, y: h * 0.82, r: 34 },
        { x: w * 0.85, y: h * 0.15, r: 14 },
        { x: w * 0.12, y: h * 0.9, r: 18 },
      ];
      for (const c of clusters) {
        ctx.fillStyle = "rgba(158, 17, 26, 0.16)";
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
        const drops = 18 + Math.floor(rand() * 14);
        for (let i = 0; i < drops; i++) {
          const ang = rand() * Math.PI * 2;
          const dist = c.r + rand() * c.r * 4;
          const size = Math.max(
            1,
            (1 - dist / (c.r * 5)) * c.r * 0.28 * rand(),
          );
          ctx.fillStyle = `rgba(158, 17, 26, ${0.08 + rand() * 0.12})`;
          ctx.beginPath();
          ctx.ellipse(
            c.x + Math.cos(ang) * dist,
            c.y + Math.sin(ang) * dist,
            size * 1.6,
            size,
            ang,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }
    }
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return <canvas ref={ref} className="splatter" aria-hidden="true" />;
}

/* Confetes */
function launchConfetti(canvas) {
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  const ctx = canvas.getContext("2d");
  const w = (canvas.width = window.innerWidth);
  const h = (canvas.height = window.innerHeight);
  const colors = ["#d3262c", "#9e111a", "#f1e9e6", "#e6c36a", "#cde4e8"];
  const pieces = Array.from({ length: 170 }, () => ({
    x: w / 2 + (Math.random() - 0.5) * w * 0.3,
    y: h * 0.35,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 13 - 4,
    s: 5 + Math.random() * 6,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    c: colors[Math.floor(Math.random() * colors.length)],
    round: Math.random() < 0.3,
  }));
  const startedAt = performance.now();

  function frame(now) {
    const t = now - startedAt;
    ctx.clearRect(0, 0, w, h);
    for (const p of pieces) {
      p.vy += 0.28;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t / 4200);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.s / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      }
      ctx.restore();
    }
    if (t < 4200) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, w, h);
  }
  requestAnimationFrame(frame);
}
