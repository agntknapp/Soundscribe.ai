import { Type, Palette } from 'lucide-react';
import { Button } from '@/shared/ui/button';

export function CaptionsPanel() {
   return (
      <div className="p-4 space-y-6 animate-in fade-in duration-300">
         <div className="space-y-4">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Style</h3>
            <div className="grid grid-cols-2 gap-2">
               <div className="bg-muted p-2 rounded border border-border flex items-center gap-2 text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                  <Type size={14} /> <span className="text-xs">Font</span>
               </div>
               <div className="bg-muted p-2 rounded border border-border flex items-center gap-2 text-muted-foreground cursor-pointer hover:text-foreground transition-colors">
                  <Palette size={14} /> <span className="text-xs">Color</span>
               </div>
            </div>
         </div>
         <div className="space-y-4">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Position</h3>
            <div className="flex justify-between bg-muted p-1 rounded-lg border border-border">
               {['Top', 'Center', 'Bottom'].map(pos => (
                  <button key={pos} className={`flex-1 text-[10px] py-1.5 rounded-md transition-colors ${pos === 'Bottom' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>
                     {pos}
                  </button>
               ))}
            </div>
         </div>
         <div className="pt-4 border-t border-border">
            <Button className="w-full text-xs bg-primary hover:bg-primary/90 text-primary-foreground">Burn Captions</Button>
         </div>
      </div>
   );
}
