"use client";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";
import { useState, useEffect, useRef } from "react";

interface Props {
  onSuccess?: (pontos: number) => void;
}

export default function BinToWord({ onSuccess }: Props) {
  const [binaryDisplay, setBinaryDisplay] = useState("");
  const [wordCorrect, setWordCorrect] = useState("");
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Ref para o cronômetro (garante pureza no ciclo de vida do React)
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const words = ["WEB", "CPU", "RAM", "BIT", "NET", "SOS", "HUB"];
    const selectedWord = words[Math.floor(Math.random() * words.length)];

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWordCorrect(selectedWord);

    const formattedBinary = selectedWord
      .split("")
      .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
      .join(" ");

    setBinaryDisplay(formattedBinary);
    
    // Inicia a contagem apenas após a montagem do componente
    startTimeRef.current = Date.now();
    inputRef.current?.focus();
  }, []);

  const checkValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value.toUpperCase();
    setValue(userInput);

    if (userInput === wordCorrect) {
      // Cálculo de Pontuação (Base 300)
      const now = Date.now();
      const start = startTimeRef.current ?? now;
      const segundosDecorridos = (now - start) / 1000;
      
      const PONTOS_BASE = 300; 
      const TEMPO_LIMITE_BONUS_MAX = 10; 
      
      let bonusRapidez = 0;
      
      if (segundosDecorridos <= TEMPO_LIMITE_BONUS_MAX) {
        bonusRapidez = 100; // Bônus máximo se decodificar em até 10s
      } else {
        // Redução gradual de 5 pontos por segundo após o limite de 10s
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
    <div className="flex flex-col items-center gap-6 font-specialelite w-full max-w-2xl px-4">
      <div className="text-xs opacity-50 uppercase tracking-widest text-white text-center">
        DESCRIPTOGRAFIA DE SINAL (BIN to WORD):
      </div>

      <div
        className={`text-3xl md:text-4xl transition-all duration-300 text-center leading-relaxed ${isCorrect ? "text-green-400 scale-105" : "text-cyan-700"}`}
      >
        {binaryDisplay}
      </div>

      <div className="flex flex-col items-center gap-2 w-full">
        <label className="text-[10px] opacity-40 tracking-widest uppercase italic">
          Palavra Identificada:
        </label>

        <input
          ref={inputRef}
          type="text"
          value={value}
          disabled={isCorrect}
          onChange={checkValue}
          className={`bg-transparent border-b-2 text-5xl w-64 text-center outline-none transition-all duration-300 tracking-[0.3em] uppercase
            ${isCorrect ? "border-green-400 text-green-400" : "border-white/20 text-white focus:border-cyan-700"}`}
          placeholder="..."
        />

        <div className="h-4 mt-2">
          {isCorrect && (
            <span className="text-green-400 text-xs animate-pulse tracking-widest">
              MENSAGEM RECONSTITUÍDA
            </span>
          )}
        </div>
      </div>

      {!isCorrect && (
        <div className="text-[9px] opacity-30 uppercase mt-4">
          Dica: Cada bloco de 8 bits representa uma letra.
        </div>
      )}

      <ModalSuporte />
    </div>
  );
}