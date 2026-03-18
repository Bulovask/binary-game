// store/useGameStore.ts
import { create } from 'zustand'

type GameStore = {
  nome: string;
  setNome: (novoNome: string) => void;
  pontuacao: number,
  acertos: number,
  addPontuacao: (valor: number) => void,
}

export const useGameStore = create<GameStore>((set) => ({
  codigo: "",
  nome: "",
  setNome: (novoNome) => set({ nome: novoNome }),
  // No seu store:
  pontuacao: 0,
  acertos: 0,
  addPontuacao: (valor: number) => set((state) => {
    // Se 'valor' vier errado por algum motivo, somamos 0 para não quebrar
    const pontosSeguros = Number(valor) || 0;
    const pontuacaoAtual = Number(state.pontuacao) || 0;

    return {
      pontuacao: pontuacaoAtual + pontosSeguros,
      acertos: state.acertos + 1
    };
  }),
}))