"use client";
import { useState } from "react";
import TabelaASCII from "./tabelaASCII";
import CalculadoraSoma from "./calculadoraSoma";
import PotenciasDeDois from "./potenciasDeDois";

export default function ModalSuporte() {
  const [isOpen, setIsOpen] = useState(false);
  const [abaAtiva, setAbaAtiva] = useState<"bits" | "ascii">(
    "bits",
  );

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-6 bg-cyan-900/40 border border-cyan-700/50 text-cyan-500 px-4 py-2 rounded-sm text-xs font-specialelite hover:bg-cyan-700 hover:text-white transition-all z-40 shadow-lg animate-pulse"
      >
        [ AJUDA ]
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-1 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-[#0a0a0a] border-2 border-cyan-700/40 shadow-[0_0_50px_rgba(6,78,113,0.3)] flex flex-col">
            {/* Header com Botão Fechar */}
            <div className="flex justify-between items-center p-1 border-b border-cyan-700/20">
              <span className="text-cyan-700 text-[10px] tracking-widest uppercase font-bold">
                Manual de Referência Técnica //{" "}
                {abaAtiva === "bits" ? "Conversão de Bits" : "Tabela ASCII"}
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-cyan-700 hover:text-red-500 text-sm font-bold"
              >
                [X] FECHAR
              </button>
            </div>

            {/* Sistema de Abas */}
            <div className="flex w-full bg-cyan-950/20">
              <button
                onClick={() => setAbaAtiva("bits")}
                className={`flex-1 py-1 text-xs tracking-widest transition-all border-b-2 font-specialelite
                  ${
                    abaAtiva === "bits"
                      ? "border-cyan-700 text-cyan-400 bg-cyan-900/20"
                      : "border-transparent text-white/30 hover:text-white/60"
                  }`}
              >
                01. POTÊNCIAS DE 2
              </button>
              <button
                onClick={() => setAbaAtiva("ascii")}
                className={`flex-1 py-1 text-xs tracking-widest transition-all border-b-2 font-specialelite
                  ${
                    abaAtiva === "ascii"
                      ? "border-cyan-700 text-cyan-400 bg-cyan-900/20"
                      : "border-transparent text-white/30 hover:text-white/60"
                  }`}
              >
                02. CODIFICAÇÃO ASCII
              </button>
            </div>

            {/* Conteúdo Dinâmico das Abas */}
            <div className="p-1 max-h-[80vh] overflow-y-auto custom-scrollbar">
              {abaAtiva === "bits" ? (
                <div className="animate-in fade-in duration-300">
                  <CalculadoraSoma />
                  <PotenciasDeDois />
                </div>
              ) : (
                <div className="animate-in fade-in duration-300">
                  <TabelaASCII />
                </div>
              ) 
              }
            </div>

            {/* Rodapé Informativo */}
            <div className="p-1 bg-cyan-950/10 text-center border-t border-cyan-700/10">
              <p className="text-[12px] text-cyan-900 uppercase tracking-widest italic">
                Acesso restrito a agentes de nível 1 - Cia. Falcões Noturnos
              </p>
            </div>
          </div>

          <div
            className="absolute inset-0 -z-10"
            onClick={() => setIsOpen(false)}
          />
        </div>
      )}
    </>
  );
}
