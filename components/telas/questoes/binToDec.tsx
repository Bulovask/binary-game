"use client";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";
import { useState, useEffect, useRef } from "react";

interface Props {
  onSuccess?: (pontos: number) => void;
}

export default function BinToDec({ onSuccess }: Props) {
  const [binary, setBinary] = useState("");
  const [decimal, setDecimal] = useState<number>(0);
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Iniciamos com null para manter o componente puro no primeiro render
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const num = Math.floor(Math.random() * 255) + 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDecimal(num);
    setBinary(num.toString(2).padStart(8, "0"));
    
    // O Date.now() agora só é chamado aqui (dentro do Effect)
    startTimeRef.current = Date.now();
    
    inputRef.current?.focus();
  }, []);

  const checkValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value;
    setValue(userInput);

    if (parseInt(userInput) === decimal) {
      // Cálculo seguro: se o ref for null (improvável), usamos o tempo atual
      const now = Date.now();
      const start = startTimeRef.current ?? now;
      const segundosDecorridos = (now - start) / 1000;
      
      const PONTOS_BASE = 100;
      const TEMPO_LIMITE_BONUS_MAX = 10;
      
      let bonusRapidez = 0;
      
      if (segundosDecorridos <= TEMPO_LIMITE_BONUS_MAX) {
        bonusRapidez = 100;
      } else {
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
      <div className="text-sm opacity-50 uppercase tracking-widest text-white">
        Converta para Decimal:
      </div>

      <div
        className={`text-6xl md:text-8xl transition-all duration-300 ${isCorrect ? "text-green-400 scale-110" : "text-cyan-700"}`}
      >
        {binary}
      </div>

      <div className="flex flex-col items-center gap-2">
        <input
          ref={inputRef}
          type="number"
          value={value}
          disabled={isCorrect}
          onChange={checkValue}
          className={`bg-transparent border-b-2 text-4xl w-40 text-center outline-none transition-all duration-300 
            ${isCorrect ? "border-green-400 text-green-400" : "border-white/20 text-white focus:border-cyan-500"}`}
          placeholder="..."
        />
        {isCorrect && (
          <span className="text-green-400 text-xs animate-pulse">
            ACESSO CONCEDIDO
          </span>
        )}
      </div>
      <ModalSuporte />
    </div>
  );
}