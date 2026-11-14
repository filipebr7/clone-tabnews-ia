"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Carregado sob demanda: quem prefere menos movimento nem baixa a biblioteca.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;
    // Quem pediu menos movimento não vê o confete.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  // Depois que o último pedaço cai, remove o canvas e o listener de resize.
  if (!tamanho || terminou) return null;

  return (
    <ReactConfetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}
