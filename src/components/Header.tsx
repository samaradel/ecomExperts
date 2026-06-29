import { ShieldCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="mb-8" id="system-header">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-brand-700/5 flex items-center justify-center text-brand-700 border border-brand-700/10">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <span className="text-xs font-bold text-brand-700 uppercase tracking-widest">
            Wyze Smart Home
          </span>
          <h2 className="text-sm text-foreground-muted font-medium">Configurator Pro</h2>
        </div>
      </div>
    </header>
  );
}
