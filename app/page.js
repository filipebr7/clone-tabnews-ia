"use client";

import { useEffect, useRef, useState } from "react";
import { launchConfetti, launchStarshow } from "./effects";
import { QUESTIONS } from "./questions";


const PASS_RATIO = 0.8;
const LETTERS = ["A", "B", "C", "D"];

const PRIZES = {
  doce: { label: "Um doce", emoji: "🍬", owed: "um doce 🍬" },
  pizza: { label: "Uma pizza", emoji: "🍕", owed: "uma pizza 🍕" },
  "pizza-doce": { owed: "uma pizza doce 🍕🍫" },
};

/* Dois itens marcados viram o easter egg: pizza doce */
function resolvePrize(selected) {
  if (selected.length === 2) return "pizza-doce";
  return selected[0] ?? null;
}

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
  const [selected, setSelected] = useState([]);
  const confettiRef = useRef(null);
  const starsRef = useRef(null);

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
    setSelected([]);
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

  function togglePrize(value) {
    setSelected((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : ["doce", "pizza"].filter((v) => v === value || prev.includes(v)),
    );
  }

  function confirmPrize() {
    const value = resolvePrize(selected);
    if (!value) return;
    setPrize(value);
    if (value === "pizza-doce") launchStarshow(starsRef.current);
    else launchConfetti(confettiRef.current);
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
        {prize === "pizza-doce" ? (
          <div className="final easter" role="status">
            <span className="egg-tag">Easter egg desbloqueado</span>
            Por que escolher? Seu marido te deve {PRIZES[prize].owed}. Pode
            cobrar! ❤️
            <small>Mostre esta tela para ele como prova</small>
          </div>
        ) : prize ? (
          <div className="final" role="status">
            Escolha registrada! Seu marido te deve {PRIZES[prize].owed}. Pode
            cobrar! ❤️
            <small>Mostre esta tela para ele como prova</small>
          </div>
        ) : (
          <>
            <p>Escolha o seu prêmio:</p>
            <div className="prizes">
              {["doce", "pizza"].map((key) => (
                <button
                  key={key}
                  className="prize"
                  type="button"
                  aria-pressed={selected.includes(key)}
                  onClick={() => togglePrize(key)}
                >
                  <span className="emoji">{PRIZES[key].emoji}</span>
                  {PRIZES[key].label}
                </button>
              ))}
            </div>
            {selected.length > 0 && (
              <div className="confirm" role="group" aria-label="Confirmação">
                <p>
                  {selected.length === 2 ? (
                    <>
                      Os dois?! Então vai ser{" "}
                      <strong>{PRIZES["pizza-doce"].owed}</strong>. Confirma?
                    </>
                  ) : (
                    <>
                      Você escolheu <strong>{PRIZES[selected[0]].owed}</strong>.
                      Confirma?
                    </>
                  )}
                </p>
                <div className="confirm-actions">
                  <button className="btn" type="button" onClick={confirmPrize}>
                    Confirmar
                  </button>
                  <button
                    className="btn ghost"
                    type="button"
                    onClick={() => setSelected([])}
                  >
                    Mudar de ideia
                  </button>
                </div>
              </div>
            )}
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
      <canvas ref={starsRef} className="confetti" aria-hidden="true" />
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
