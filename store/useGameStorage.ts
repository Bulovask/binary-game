// store/useGameStore.ts
import { create } from 'zustand'

type GameStore = {
  nome: string;
  setNome: (novoNome: string) => void;
}

export const useGameStore = create<GameStore>((set) => ({
  codigo: "",
  nome: "",
  setNome: (novoNome) => set({ nome: novoNome }),
}))