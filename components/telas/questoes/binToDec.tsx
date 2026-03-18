"use client";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";
import PotenciasDeDois from "@/components/paineisDeSuporte/potenciasDeDois";
import { useState, useEffect, useRef } from "react";

interface Props {
  onSuccess?: () => void;
}

export default function BinToDec({ onSuccess }: Props) {
  const [binary, setBinary] = useState("");
  const [decimal, setDecimal] = useState<number>(0);
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false); // Estado para o feedback visual
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const num = Math.floor(Math.random() * 255) + 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDecimal(num);
    setBinary(num.toString(2).padStart(8, "0"));
    inputRef.current?.focus();
  }, []);

  const checkValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value;
    setValue(userInput);

    if (parseInt(userInput) === decimal) {
      setIsCorrect(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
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
          disabled={isCorrect} // Evita digitação extra após acertar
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
