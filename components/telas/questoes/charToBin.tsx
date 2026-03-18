"use client";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";
import { useState, useEffect, useRef } from "react";

interface Props {
  onSuccess?: (pontos: number) => void;
}

export default function CharToBin({ onSuccess }: Props) {
  const [char, setChar] = useState("");
  const [binaryCorrect, setBinaryCorrect] = useState("");
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Ref para capturar o tempo inicial sem causar re-renders
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$*";
    const selectedChar = chars.charAt(Math.floor(Math.random() * chars.length));

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChar(selectedChar);
    setBinaryCorrect(selectedChar.charCodeAt(0).toString(2).padStart(8, "0"));

    // Captura o tempo apenas após a montagem do componente
    startTimeRef.current = Date.now();
    inputRef.current?.focus();
  }, []);

  const checkValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value;
    const filteredInput = userInput.replace(/[^01]/g, "");
    setValue(filteredInput);

    if (filteredInput === binaryCorrect) {
      // Cálculo de Pontuação (Base 200)
      const now = Date.now();
      const start = startTimeRef.current ?? now;
      const segundosDecorridos = (now - start) / 1000;
      
      const PONTOS_BASE = 200; // Valor base aumentado para este nível
      const TEMPO_LIMITE_BONUS_MAX = 10; 
      
      let bonusRapidez = 0;
      
      if (segundosDecorridos <= TEMPO_LIMITE_BONUS_MAX) {
        bonusRapidez = 100; // Bônus máximo ainda é 100
      } else {
        // Perda de bônus após 10s (5 pontos por segundo extra)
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
        Tradução de Caractere (ASCII to BIN):
      </div>

      <div
        className={`text-8xl md:text-9xl transition-all duration-300 ${isCorrect ? "text-green-400 scale-110" : "text-cyan-700"}`}
      >
        &apos;{char}&apos;
      </div>

      <div className="flex flex-col items-center gap-2">
        <label className="text-[10px] opacity-40 tracking-widest uppercase italic">
          Codificação binária:
        </label>
        <input
          ref={inputRef}
          type="text"
          maxLength={8}
          value={value}
          disabled={isCorrect}
          onChange={checkValue}
          className={`bg-transparent border-b-2 text-4xl w-64 text-center outline-none transition-all duration-300 tracking-[0.2em]
            ${isCorrect ? "border-green-400 text-green-400" : "border-white/20 text-white focus:border-cyan-700"}`}
          placeholder="00000000"
        />

        <div className="h-4">
          {isCorrect && (
            <span className="text-green-400 text-xs animate-pulse tracking-widest">
              CARACTERE SINCRONIZADO
            </span>
          )}
        </div>
      </div>
      <ModalSuporte />
    </div>
  );
}