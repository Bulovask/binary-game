"use client";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";
import PotenciasDeDois from "@/components/paineisDeSuporte/potenciasDeDois";
import { useState, useEffect, useRef } from "react";

interface Props {
  onSuccess?: () => void;
}

export default function BinToChar({ onSuccess }: Props) {
  const [binary, setBinary] = useState("");
  const [charCorrect, setCharCorrect] = useState("");
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Lista de caracteres seguros para evitar confusão (ASCII 48-57, 65-90)
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$*";
    const selectedChar = chars.charAt(Math.floor(Math.random() * chars.length));

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCharCorrect(selectedChar);
    // Converte o caractere para binário de 8 bits para exibição
    setBinary(selectedChar.charCodeAt(0).toString(2).padStart(8, "0"));

    inputRef.current?.focus();
  }, []);

  const checkValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value.toUpperCase();
    // Forçamos o input a ser apenas 1 caractere e comparamos (Case Sensitive)
    setValue(userInput);

    if (userInput === charCorrect) {
      setIsCorrect(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 1500);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 font-specialelite">
      <div className="text-sm opacity-50 uppercase tracking-widest text-white text-center">
        Decodificação de Sinal (BIN to ASCII):
      </div>

      {/* O Binário em destaque */}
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
          maxLength={1} // Apenas um caractere é necessário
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
