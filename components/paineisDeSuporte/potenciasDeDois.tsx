'use client'

export default function PotenciasDeDois() {
  // Potências de 2 de 7 a 0 (ordem da esquerda para a direita no binário)
  const potencias = [128, 64, 32, 16, 8, 4, 2, 1];

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 font-specialelite">
      <div className="border border-cyan-700/30 bg-black/40 p-4 rounded-sm">
        <div className="text-[10px] uppercase tracking-widest text-cyan-700 mb-3 text-center opacity-70">
          Mapeamento de Bits (Power of 2)
        </div>
        
        <div className="grid grid-cols-8 gap-1 border-t border-cyan-700/20 pt-3">
          {potencias.map((valor, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Representação da Potência */}
              <span className="text-[9px] text-white/40 mb-1">
                2^{7 - index}
              </span>
              
              {/* Valor Decimal */}
              <div className="w-full py-1 text-center bg-cyan-700/10 border border-cyan-700/20 text-cyan-700 text-sm font-bold">
                {valor}
              </div>
              
              {/* Posição do Bit (opcional) */}
              <span className="text-[8px] text-white/20 mt-1 uppercase">
                bit {7 - index}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-2 text-[9px] text-center text-white/30 uppercase tracking-tighter">
        Dica: Some os valores dos bits ativos (1) para obter o decimal.
      </div>
    </div>
  );
}