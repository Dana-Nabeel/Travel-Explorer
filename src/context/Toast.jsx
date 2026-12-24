import { X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const ToastContext = createContext(() => {});

/**
 * One toast at a time, bottom-centre. show({ message, action }) where action is
 * { label, onClick } (e.g. Undo) or { label, to } (a link). Auto-hides after 4.5s, paused on hover.
 */
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const hide = useCallback(() => setToast(null), []);
  const arm = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(hide, 4500);
  }, [hide]);

  const show = useCallback((t) => {
    setToast({ ...t, id: Date.now() });
    arm();
  }, [arm]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {toast && (
          <div
            key={toast.id}
            onMouseEnter={() => clearTimeout(timer.current)}
            onMouseLeave={arm}
            className="pointer-events-auto flex animate-[fade-up_.3s_ease-out_both] items-center gap-4 rounded-full bg-brown py-2.5 pl-6 pr-2.5 text-sm text-white shadow-[0_12px_40px_rgba(61,43,31,.35)]"
          >
            <span>{toast.message}</span>
            {toast.action &&
              (toast.action.to ? (
                <Link to={toast.action.to} onClick={hide} className="rounded-full bg-white/10 px-4 py-1.5 text-champagne hover:bg-white/20">{toast.action.label}</Link>
              ) : (
                <button onClick={() => { toast.action.onClick(); hide(); }} className="cursor-pointer rounded-full bg-white/10 px-4 py-1.5 text-champagne hover:bg-white/20">{toast.action.label}</button>
              ))}
            <button onClick={hide} aria-label="Dismiss" className="h-7 w-7 cursor-pointer rounded-full text-white/50 hover:text-white"><X size={16} className="mx-auto" aria-hidden /></button>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
