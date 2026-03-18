"use client";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";
import { useState, useEffect, useRef } from "react";

interface Props {
  onSuccess?: (pontos: number) => void;
}

export default function DecToBin({ onSuccess }: Props) {
  const [decimal, setDecimal] = useState<number>(0);
  const [binaryCorrect, setBinaryCorrect] = useState("");
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Ref para o tempo inicial (inicia como null para manter a pureza)
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const num = Math.floor(Math.random() * 255) + 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDecimal(num);
    setBinaryCorrect(num.toString(2).padStart(8, "0"));
    
    // Captura o tempo apenas após a montagem do componente
    startTimeRef.current = Date.now();
    
    inputRef.current?.focus();
  }, []);

  const checkValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value;
    setValue(userInput);

    if (userInput === binaryCorrect) {
      // Cálculo de Pontuação
      const now = Date.now();
      const start = startTimeRef.current ?? now;
      const segundosDecorridos = (now - start) / 1000;
      
      const PONTOS_BASE = 100;
      const TEMPO_LIMITE_BONUS_MAX = 10; 
      
      let bonusRapidez = 0;
      
      if (segundosDecorridos <= TEMPO_LIMITE_BONUS_MAX) {
        bonusRapidez = 100; // Bônus total se responder rápido
      } else {
        // Perda gradual de bônus após 10s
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
        Converta para Binário (8 bits):
      </div>

      <div
        className={`text-7xl md:text-9xl transition-all duration-300 ${isCorrect ? "text-green-400 scale-110" : "text-cyan-700"}`}
      >
        {decimal}
      </div>

      <div className="flex flex-col items-center gap-2">
        <label className="text-[10px] opacity-40 tracking-widest uppercase">
          Entrada de Bits:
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
              PROTOCOLO VALIDADO
            </span>
          )}
        </div>
      </div>
      <ModalSuporte />
    </div>
  );
}