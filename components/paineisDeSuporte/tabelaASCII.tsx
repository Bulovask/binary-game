'use client'

export default function TabelaASCII() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$*";
  
  // Divide os caracteres em 4 grupos para criar colunas
  const chunkedChars = [];
  const chunkSize = 10;
  for (let i = 0; i < chars.length; i += chunkSize) {
    chunkedChars.push(chars.slice(i, i + chunkSize).split(''));
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-6 font-specialelite border border-cyan-700/20 bg-black/60 p-4 shadow-lg">
      <div className="text-[10px] uppercase tracking-[0.2em] text-cyan-700 mb-4 text-center border-b border-cyan-700/20 pb-2">
        Protocolo de Tradução ASCII (DECIMAL)
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        {chunkedChars.map((group, gIndex) => (
          <div key={gIndex} className="flex flex-col gap-1">
            {group.map((char) => (
              <div key={char} className="flex justify-between items-center px-2 py-1 bg-cyan-700/5 border border-cyan-700/10 hover:bg-cyan-700/20 transition-colors">
                <span className="text-white font-bold text-sm">&apos;{char}&apos;</span>
                <span className="text-cyan-700 text-xs">{char.charCodeAt(0)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      
      <div className="mt-4 text-[8px] text-center text-white/20 uppercase">
        Referência de Caracteres Autorizados - Nível Operacional
      </div>
    </div>
  );
}