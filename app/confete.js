"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    // Quem pediu menos movimento não vê o confete.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  if (!tamanho) return null;

  return (
    <ReactConfetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}
