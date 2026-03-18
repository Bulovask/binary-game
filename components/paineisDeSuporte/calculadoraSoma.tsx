'use client'
import { useState, useEffect } from 'react';

export default function CalculadoraSoma() {
  // Inicializamos o estado tentando ler do LocalStorage
  const [numeros, setNumeros] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const salvo = localStorage.getItem('@falcoes:calculadora');
      return salvo ? JSON.parse(salvo) : ['', ''];
    }
    return ['', ''];
  });
  
  // Sempre que "numeros" mudar, salvamos no LocalStorage
  useEffect(() => {
    localStorage.setItem('@falcoes:calculadora', JSON.stringify(numeros));
  }, [numeros]);

  const total = numeros.reduce((acc, curr) => acc + (Number(curr) || 0), 0);

  const atualizarNumero = (index: number, valor: string) => {
    const novosNumeros = [...numeros];
    novosNumeros[index] = valor;
    setNumeros(novosNumeros);
  };

  const adicionarCampo = () => {
    if (numeros.length < 8) setNumeros([...numeros, '']);
  };

  const removerCampo = (index: number) => {
    if (numeros.length > 2) {
      setNumeros(numeros.filter((_, i) => i !== index));
    } else {
      atualizarNumero(index, '');
    }
  };

  const limpar = () => {
    const reset = ['', ''];
    setNumeros(reset);
    localStorage.removeItem('@falcoes:calculadora');
  };

  return (
    <div className="w-full border border-cyan-700/20 bg-cyan-950/5 p-4 font-specialelite">
      <div className="text-[10px] uppercase tracking-widest text-cyan-700 mb-4 flex justify-between items-center">
        <span>[ Módulo de Soma de Ativos ]</span>
        <button 
          onClick={limpar} 
          className="hover:text-red-500 transition-colors text-[9px] border border-cyan-700/30 px-2 py-0.5"
        >
          RESETAR CACHE
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {numeros.map((num, i) => (
          <div key={i} className="flex items-center group relative">
            <input
              type="number"
              value={num}
              onChange={(e) => atualizarNumero(i, e.target.value)}
              placeholder="0"
              className="w-16 bg-black/40 border border-cyan-700/30 py-1 text-center text-cyan-400 outline-none focus:border-cyan-500 transition-all text-sm"
            />
            
            {/* Botão discreto para remover um campo específico */}
            <button 
              onClick={() => removerCampo(i)}
              className="absolute -top-2 -right-1 hidden group-hover:flex bg-red-900 text-white text-[8px] w-3 h-3 items-center justify-center rounded-full"
            >
              x
            </button>

            {i < numeros.length - 1 && <span className="text-cyan-800 text-xs ml-2">+</span>}
          </div>
        ))}

        {numeros.length < 8 && (
          <button 
            onClick={adicionarCampo}
            className="w-8 h-8 flex items-center justify-center bg-cyan-900/20 border border-dashed border-cyan-700/40 text-cyan-700 hover:bg-cyan-700 hover:text-white transition-all text-lg"
            title="Adicionar operando"
          >
            +
          </button>
        )}

        <div className="ml-auto flex items-center gap-3 border-l border-cyan-700/20 pl-4">
          <span className="text-xs text-cyan-800 uppercase">Total:</span>
          <span className={`text-2xl font-bold transition-colors ${total > 255 ? 'text-red-500 animate-pulse' : 'text-cyan-400'}`}>
            {total}
          </span>
        </div>
      </div>
      
      <div className="flex justify-between mt-3">
        <span className="text-[8px] text-white/20 uppercase">Memória persistente ativa</span>
        {total > 255 && (
          <span className="text-[8px] text-red-500/60 uppercase">
            ERRO: OVERFLOW (MÁX 255)
          </span>
        )}
      </div>
    </div>
  );
}