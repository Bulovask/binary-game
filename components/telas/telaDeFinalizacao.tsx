'use client'
import { useGameStore } from "@/store/useGameStorage";
import BtnDefault from "../buttons/btnDefault";
import Brasao from "../carimbos_e_brasoes/brasao";



export default function TelaFinalizacao() {
  const { nome, pontuacao, acertos } = useGameStore();

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] w-full max-w-2xl mx-auto p-2 font-specialelite text-white border-2 border-cyan-700/50 bg-black/60 backdrop-blur-md shadow-[0_0_30px_rgba(6,78,113,0.2)]">
      
      <header className="flex flex-col items-center mb-8">
        <Brasao className="w-24 h-24 mb-4 text-cyan-700 animate-pulse" />
        <h1 className="text-2xl text-cyan-500 tracking-[0.3em] uppercase font-bold">
          Missão Concluída
        </h1>
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-cyan-700 to-transparent mt-2" />
      </header>

      <div className="w-full space-y-6 text-center">
        <p className="text-lg tracking-widest uppercase">
          Parabéns, Agente <span className="text-cyan-400">{nome}</span>.
        </p>
        
        <div className="bg-cyan-950/20 border border-cyan-700/30 p-6 grid grid-cols-2 gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-cyan-700 uppercase">Módulos Validados</span>
            <span className="text-3xl font-bold">{acertos}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-cyan-700 uppercase">Score Operacional</span>
            <span className="text-3xl font-bold text-cyan-400">{pontuacao}</span>
          </div>
        </div>

        <p className="text-[10px] opacity-50 leading-relaxed uppercase">
          Suas credenciais foram sincronizadas com o banco de dados da 
          Companhia de Segurança Falcões Noturnos. Seu desempenho foi 
          registrado e arquivado para futuras promoções de cargo.
        </p>
      </div>

      <footer className="mt-12 w-full flex flex-col items-center gap-4">
        <div className="text-[10px] text-green-500 animate-pulse uppercase tracking-widest">
          {">"} Sistema Online - Acesso Permanente Concedido
        </div>
      </footer>
    </div>
  );
}