"use client";
import { useState, useRef } from "react";
import { useGameStore } from "@/store/useGameStorage"; // Importando sua store

import TelaInicio from "@/components/telas/inicio";
import TelaCadastro from "@/components/telas/cadastro";
import BinToDec from "@/components/telas/questoes/binToDec";
import DecToBin from "@/components/telas/questoes/decToBin";
import CharToBin from "@/components/telas/questoes/charToBin";
import BinToChar from "@/components/telas/questoes/binToChar";
import WordToBin from "@/components/telas/questoes/wordToBin";
import BinToWord from "@/components/telas/questoes/binToWord";
import TelaFinalizacao from "@/components/telas/telaDeFinalizacao";
import ModalSuporte from "@/components/paineisDeSuporte/modalSuporte";

export default function Home() {
  const [tela, setTela] = useState(0); // Iniciando em 0 para o fluxo normal
  const { addPontuacao } = useGameStore(); // Pegando a função da store
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const proximaTela = () => setTela((prev) => prev + 1);

  // A função mágica que recebe os pontos calculados no componente
  const handleQuestaoSuccess = (pontosGanhos: number) => {
    addPontuacao(pontosGanhos);
    proximaTela();
  };

  const comecar = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch (err) {
      console.warn("Tela cheia bloqueada ou não suportada.", err);
    }

    if (audioRef.current) {
      audioRef.current.play();
      audioRef.current.volume = 0.2;
    }

    proximaTela();
  };

  const telaAtual = (() => {
    switch (tela) {
      case 0:
        return <TelaInicio comecar={comecar} />;
      case 1:
        return <TelaCadastro proximaTela={proximaTela} />;
      case 2:
        return <BinToDec onSuccess={handleQuestaoSuccess} />;
      case 3:
        return <DecToBin onSuccess={handleQuestaoSuccess} />;
      case 4:
        return <CharToBin onSuccess={handleQuestaoSuccess} />;
      case 5:
        return <BinToChar onSuccess={handleQuestaoSuccess} />;
      case 6:
        return <WordToBin onSuccess={handleQuestaoSuccess} />;
      case 7:
        return <BinToWord onSuccess={handleQuestaoSuccess} />;
      case 8:
        return <TelaFinalizacao />;
      default:
        return <span className="font-specialelite text-red-500">ERRO DE SISTEMA: TELA NÃO ENCONTRADA</span>;
    }
  })();

  return (
    <main className="flex justify-center items-center w-screen h-screen bg-black text-white select-none overflow-hidden relative">
      <audio ref={audioRef} src="/music/spy.mp3" loop />
      
      {/* O Desafio Atual */}
      <div className="z-10 w-full h-full flex items-center justify-center">
        {telaAtual}
      </div>

      {/* Exibe o Manual de Ajuda apenas durante os desafios (telas 2 a 7) */}
      {tela >= 2 && tela <= 7 && <ModalSuporte />}

      {/* Overlay de Scanlines Estilo Terminal (Opcional para imersão) */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-20 opacity-20" />
    </main>
  );
}