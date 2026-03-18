"use client";
import TelaInicio from "@/components/telas/inicio";
import TelaCadastro from "@/components/telas/cadastro";
import { useState, useRef } from "react";
import BinToDec from "@/components/telas/questoes/binToDec";
import DecToBin from "@/components/telas/questoes/decToBin";
import CharToBin from "@/components/telas/questoes/charToBin";
import BinToChar from "@/components/telas/questoes/binToChar";
import WordToBin from "@/components/telas/questoes/wordToBin";
import BinToWord from "@/components/telas/questoes/binToWord";
import PotenciasDeDois from "@/components/paineisDeSuporte/potenciasDeDois";

export default function Home() {
  const [tela, setTela] = useState(8);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const proximaTela = () => setTela((prev) => prev + 1);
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
        return <TelaInicio comecar={comecar}/>;
      case 1:
        return <TelaCadastro proximaTela={proximaTela}/>;
      case 2:
        return <BinToDec onSuccess={() => setTela(3)}/>
      case 3:
        return <DecToBin onSuccess={() => setTela(4)}/>
      case 4:
        return <CharToBin onSuccess={() => setTela(5)}/>
      case 5:
        return <BinToChar onSuccess={() => setTela(6)}/>
      case 6:
        return <WordToBin onSuccess={() => setTela(7)} />
      case 7:
        return <BinToWord onSuccess={() => setTela(2)} />
      case 8:
        return <PotenciasDeDois/>
      default:
        return (<>
        <span>Algo deu errado...</span>
        <button onClick={() => setTela(0)}>tela 0</button>
        <button onClick={() => setTela(1)}>tela 1</button>
        <button onClick={() => setTela(2)}>tela 2</button>
        </>);
    }
  })();

  return (
    <main className="flex justify-center items-center w-screen h-screen bg-black text-white">
      <audio ref={audioRef} src="/music/spy.mp3" loop />
      {telaAtual}
    </main>
  );
}
