/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";
import PotenciasDeDois from "@/components/paineisDeSuporte/potenciasDeDois";
import { useState, useEffect, useRef } from "react";

interface Props {
  onSuccess?: () => void;
}

export default function WordToBin({ onSuccess }: Props) {
  const [word, setWord] = useState("");
  const [binaryCorrect, setBinaryCorrect] = useState("");
  const [value, setValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Palavras curtas para não estourar o layout em 8-bits por letra
    const words = ["CPU", "NET", "WEB", "SOS", "BIT", "HUB", "RAM"];
    const selectedWord = words[Math.floor(Math.random() * words.length)];

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWord(selectedWord);

    // Converte cada letra para binário e junta tudo
    const fullBinary = selectedWord
      .split("")
      .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
      .join("");

    setBinaryCorrect(fullBinary);
    inputRef.current?.focus();
  }, []);

  const checkValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value.replace(/[^01]/g, "");
    setValue(userInput);

    if (userInput === binaryCorrect) {
      setIsCorrect(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 1500);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 font-specialelite w-full max-w-xl">
      <div className="text-xs opacity-50 uppercase tracking-widest text-white text-center">
        CRIPTOGRAFIA DE DADOS (WORD to BIN):
      </div>

      {/* Palavra em destaque */}
      <div
        className={`text-7xl md:text-8xl transition-all duration-300 tracking-[0.3em] font-bold ${isCorrect ? "text-green-400 scale-105" : "text-cyan-700"}`}
      >
        {word}
      </div>

      <div className="flex flex-col items-center gap-3 w-full">
        <label className="text-[10px] opacity-40 tracking-widest uppercase italic">
          Sequência de bits (8-bits por caractere):
        </label>

        <textarea
          ref={inputRef as any}
          value={value}
          disabled={isCorrect}
          onChange={(e: any) => checkValue(e)}
          rows={2}
          className={`bg-black/20 border-2 p-4 text-xl w-full text-center outline-none transition-all duration-300 tracking-[0.1em] break-all resize-none
            ${isCorrect ? "border-green-400 text-green-400" : "border-white/10 text-white focus:border-cyan-700"}`}
          placeholder="Insira a sequência binária completa..."
        />

        <div className="h-4">
          {isCorrect && (
            <span className="text-green-400 text-xs animate-pulse tracking-widest">
              PACOTE DE DADOS TRANSMITIDO
            </span>
          )}
        </div>

        {/* Contador de bits para ajudar o aluno */}
        <div className="text-[9px] opacity-30 uppercase">
          Progresso: {value.length} / {binaryCorrect.length} bits
        </div>
      </div>

      <ModalSuporte />
    </div>
  );
}
