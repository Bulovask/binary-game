"use client";
import { useGameStore } from "@/store/useGameStorage";
import BtnDefault from "../buttons/btnDefault";
import Brasao from "../carimbos_e_brasoes/brasao";
import { useEffect, useRef } from "react";

type Props = {
  proximaTela: () => Promise<void | null> | void | null;
};

export default function TelaCadastro({ proximaTela }: Props) {
  const { nome, setNome } = useGameStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-8/9 w-8/9 mx-auto p-8 font-specialelite text-white/90 border border-white/10 bg-black/40 backdrop-blur-sm shadow-2xl">
      
      {/* Header Estilo Terminal */}
      <header className="flex flex-col items-center mb-10 w-full">
        <Brasao className="w-16 h-16 mb-4 opacity-80" />
        <div className="text-center space-y-1">
          <h1 className="text-xs tracking-[0.4em] opacity-50 uppercase">
            Sistema de Gerenciamento de Ativos
          </h1>
          <h2 className="text-lg font-bold text-cyan-700 tracking-widest uppercase">
            Registro de Identidade Operacional
          </h2>
        </div>
      </header>

      {/* Instrução Curta */}
      <div className="w-full mb-12 px-4 border-l-2 border-cyan-700/50 py-2">
        <p className="text-xs leading-relaxed opacity-70">
          Insira sua designação oficial para vinculação de credenciais e 
          validação de acesso ao sistema da Companhia.
        </p>
      </div>

      {/* Campo de Entrada Estilo Computador Antigo */}
      <form className="w-full flex flex-col items-center gap-4" onSubmit={(e) => e.preventDefault()}>
        <div className="w-3/4 relative">
          <input
            ref={inputRef}
            className=" w-full bg-black/20 border-b-2 border-cyan-700/30 py-3 text-center text-2xl uppercase outline-none focus:border-cyan-700 focus:text-cyan-700 transition-all font-specialelite tracking-widest"
            type="text"
            id="nome"
            autoComplete="off"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <label htmlFor="nome" className="block text-[10px] text-center mt-2 opacity-40 tracking-[0.2em] uppercase">
            Identificação do Agente
          </label>
        </div>
      </form>

      {/* Rodapé do Sistema */}
      <footer className="w-full mt-auto pt-10 flex justify-between items-end opacity-30 text-[9px] uppercase tracking-widest">
        <div>
          <p>Status: Aguardando Entrada...</p>
          <p>Local: Terminal_01</p>
        </div>
        <div className="text-right">
          <p>© 2026 Falcões Noturnos</p>
          <p>Segurança Privada</p>
        </div>
      </footer>

      {/* Botão de Navegação */}
      <div className="fixed bottom-6 right-6">
        <BtnDefault textSize="xl" onClick={proximaTela} text="CONFIRMAR" />
      </div>

      {/* Inputs de Debug escondidos/ajustados */}
      <div className="fixed top-2 left-2 flex gap-2 opacity-0 hover:opacity-100 transition-opacity">
          <input className="bg-white/10 w-20 text-[10px] text-white px-1 outline-none" type="text" />
          <button className="text-[10px] text-white bg-white/20 px-2" type="button" onClick={() => 2}>LOAD</button>
      </div>
    </div>
  );
}