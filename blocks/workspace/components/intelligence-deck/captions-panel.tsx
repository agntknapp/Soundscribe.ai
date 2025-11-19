import { Type, Palette } from 'lucide-react';
import { Button } from '../../../../common/ui/button';

export function CaptionsPanel() {
   return (
      <div className="p-4 space-y-6 animate-in fade-in duration-300">
         <div className="space-y-4">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Style</h3>
            <div className="grid grid-cols-2 gap-2">
               <div className="bg-zinc-900 p-2 rounded border border-zinc-800 flex items-center gap-2 text-zinc-400 cursor-pointer hover:text-white transition-colors">
                  <Type size={14} /> <span className="text-xs">Font</span>
               </div>
               <div className="bg-zinc-900 p-2 rounded border border-zinc-800 flex items-center gap-2 text-zinc-400 cursor-pointer hover:text-white transition-colors">
                  <Palette size={14} /> <span className="text-xs">Color</span>
               </div>
            </div>
         </div>
         <div className="space-y-4">
            <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Position</h3>
            <div className="flex justify-between bg-zinc-900 p-1 rounded-lg border border-zinc-800">
               {['Top', 'Center', 'Bottom'].map(pos => (
                  <button key={pos} className={`flex-1 text-[10px] py-1.5 rounded-md transition-colors ${pos === 'Bottom' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}>
                     {pos}
                  </button>
               ))}
            </div>
         </div>
         <div className="pt-4 border-t border-zinc-800">
            <Button className="w-full text-xs bg-indigo-600 hover:bg-indigo-500 text-white">Burn Captions</Button>
         </div>
      </div>
   );
}