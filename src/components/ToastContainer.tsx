import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';
import type { Toast } from '../types';

interface ToastContainerProps {
  toasts: Toast[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let Icon = CheckCircle2;
        let borderClass = 'border-emerald-500/40 bg-slate-900/80 text-slate-100 glow-emerald';
        let iconClass = 'text-emerald-400';

        if (toast.type === 'info') {
          Icon = Info;
          borderClass = 'border-cyan-500/40 bg-slate-900/80 text-slate-100 glow-cyan';
          iconClass = 'text-cyan-400';
        } else if (toast.type === 'warning') {
          Icon = AlertCircle;
          borderClass = 'border-amber-500/40 bg-slate-900/80 text-slate-100';
          iconClass = 'text-amber-400';
        } else if (toast.type === 'error') {
          Icon = XCircle;
          borderClass = 'border-rose-500/40 bg-slate-900/80 text-slate-100 glow-rose';
          iconClass = 'text-rose-400';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-2xl border ${borderClass} shadow-2xl flex items-start space-x-3 backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-2 duration-200`}
          >
            <Icon className={`w-5 h-5 shrink-0 ${iconClass} mt-0.5`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-white truncate">{toast.title}</h4>
                <span className="text-[10px] text-slate-400 font-mono ml-2">{toast.timestamp}</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">{toast.message}</p>
            </div>
            <button
              onClick={() => onDismiss(toast.id)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
