"use client";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";
import PotenciasDeDois from "@/components/paineisDeSuporte/potenciasDeDois";
import { useState, useEffect, useRef } from "react";

interface Props {
  onSuccess?: () => void;
}

export default function DecToBin({ onSuccess }: Props) {
  const [decimal, setDecimal] = useState<number>(0);
  const [binaryCorrect, setBinaryCorrect] = useState("");
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Gera um número decimal aleatório
    const num = Math.floor(Math.random() * 255) + 1;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDecimal(num);
    // Armazena a versão binária correta para comparação
    setBinaryCorrect(num.toString(2).padStart(8, "0"));
    inputRef.current?.focus();
  }, []);

  const checkValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value;
    setValue(userInput);

    // Validação: compara a string digitada com o binário correto
    if (userInput === binaryCorrect) {
      setIsCorrect(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 1500);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 font-specialelite">
      <div className="text-sm opacity-50 uppercase tracking-widest text-white text-center">
        Converta para Binário (8 bits):
      </div>

      {/* O número decimal em destaque */}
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
          type="text" // Usamos text para o aluno poder ver os zeros à esquerda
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
