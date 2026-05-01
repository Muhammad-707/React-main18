export default function Loader() {
  return (
    <div className="flex items-center justify-center py-24 min-h-[300px]">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-24 h-24 rounded-full border-2 border-transparent border-t-indigo-500 border-l-indigo-500 animate-[spin_1.5s_linear_infinite] shadow-[0_0_15px_rgba(79,70,229,0.5)]"></div>
        
        <div className="absolute w-16 h-16 rounded-full border-2 border-transparent border-b-cyan-400 border-r-cyan-400 animate-[spin_2s_linear_infinite_reverse] opacity-80 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>
        
        <div className="w-6 h-6 bg-white rounded-full shadow-[0_0_20px_#fff,0_0_30px_rgba(79,70,229,0.8)] animate-pulse"></div>
        
        <div className="absolute w-32 h-32 rounded-full border border-indigo-500/10 animate-ping"></div>
      </div>
      
      <span className="sr-only">Загрузка системы...</span>
    </div>
  );
}