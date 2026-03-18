"use client";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";
import { useState, useEffect, useRef } from "react";

interface Props {
  onSuccess?: (pontos: number) => void;
}

export default function BinToChar({ onSuccess }: Props) {
  const [binary, setBinary] = useState("");
  const [charCorrect, setCharCorrect] = useState("");
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Ref para capturar o tempo inicial de forma pura
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$*";
    const selectedChar = chars.charAt(Math.floor(Math.random() * chars.length));

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCharCorrect(selectedChar);
    setBinary(selectedChar.charCodeAt(0).toString(2).padStart(8, "0"));

    // Inicia o cronômetro após a montagem
    startTimeRef.current = Date.now();
    inputRef.current?.focus();
  }, []);

  const checkValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value.toUpperCase();
    setValue(userInput);

    if (userInput === charCorrect) {
      // Cálculo de Pontuação (Base 200)
      const now = Date.now();
      const start = startTimeRef.current ?? now;
      const segundosDecorridos = (now - start) / 1000;
      
      const PONTOS_BASE = 200;
      const TEMPO_LIMITE_BONUS_MAX = 10; 
      
      let bonusRapidez = 0;
      
      if (segundosDecorridos <= TEMPO_LIMITE_BONUS_MAX) {
        bonusRapidez = 100; // Bônus máximo se responder em até 10s
      } else {
        // Redução gradual após 10s
        bonusRapidez = Math.max(0, Math.floor(100 - (segundosDecorridos - TEMPO_LIMITE_BONUS_MAX) * 5));
      }

      const totalPontos = PONTOS_BASE + bonusRapidez;

      setIsCorrect(true);
      setTimeout(() => {
        if (onSuccess) onSuccess(totalPontos);
      }, 1500);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 font-specialelite">
      <div className="text-sm opacity-50 uppercase tracking-widest text-white text-center">
        Decodificação de Sinal (BIN to ASCII):
      </div>

      <div
        className={`text-5xl md:text-7xl transition-all duration-300 tracking-tighter ${isCorrect ? "text-green-400 scale-110" : "text-cyan-700"}`}
      >
        {binary}
      </div>

      <div className="flex flex-col items-center gap-2">
        <label className="text-[10px] opacity-40 tracking-widest uppercase italic">
          Caractere Correspondente:
        </label>
        <input
          ref={inputRef}
          type="text"
          maxLength={1}
          value={value}
          disabled={isCorrect}
          onChange={checkValue}
          className={`bg-transparent border-b-2 text-6xl w-24 text-center outline-none transition-all duration-300 uppercase
            ${isCorrect ? "border-green-400 text-green-400" : "border-white/20 text-white focus:border-cyan-700"}`}
          placeholder="?"
        />

        <div className="h-4">
          {isCorrect && (
            <span className="text-green-400 text-xs animate-pulse tracking-widest">
              SINAL DECODIFICADO
            </span>
          )}
        </div>
      </div>
      <ModalSuporte />
    </div>
  );
}