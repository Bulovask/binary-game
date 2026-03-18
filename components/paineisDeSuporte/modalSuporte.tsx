'use client'
import { useState } from 'react';
import TabelaASCII from './tabelaASCII'; // Certifique-se do caminho correto
import PainelDeSuporte from './potenciasDeDois'; // O das potências de 2

export default function ModalSuporte() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Botão Flutuante ou Fixo no Canto */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-6 bg-cyan-900/40 border border-cyan-700/50 text-cyan-500 px-4 py-2 rounded-sm text-xs font-specialelite hover:bg-cyan-700 hover:text-white transition-all z-40 shadow-lg animate-pulse"
      >
        [ INTERROGAR BANCO DE DADOS ]
      </button>

      {/* Overlay do Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          
          {/* Container do Modal */}
          <div className="relative w-full max-w-3xl bg-[#0a0a0a] border-2 border-cyan-700/40 p-6 shadow-[0_0_50px_rgba(6,78,113,0.3)]">
            
            {/* Cabeçalho do Modal */}
            <div className="flex justify-between items-center mb-6 border-b border-cyan-700/20 pb-2">
              <span className="text-cyan-700 text-xs tracking-widest uppercase font-bold">
                Manual de Referência Técnica v1.0
              </span>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-cyan-700 hover:text-red-500 text-xl font-bold"
              >
                [X]
              </button>
            </div>

            {/* Conteúdo com Scroll Interno (Segurança para telas pequenas) */}
            <div className="max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
              <div className="space-y-8">
                <section>
                  <TabelaASCII />
                </section>
                <section className="opacity-80">
                  <PainelDeSuporte />
                </section>
              </div>
            </div>

            {/* Rodapé do Modal */}
            <div className="mt-6 text-center">
              <p className="text-[9px] text-cyan-900 uppercase tracking-tighter">
                Pressione [X] ou clique fora para retornar à operação
              </p>
            </div>
          </div>

          {/* Clique fora para fechar */}
          <div 
            className="absolute inset-0 -z-10" 
            onClick={() => setIsOpen(false)} 
          />
        </div>
      )}
    </>
  );
}