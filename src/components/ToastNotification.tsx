import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import type { ToastMessage } from '../types';

interface ToastNotificationProps {
  toasts: ToastMessage[];
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({ toasts }) => {
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[60] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4 sm:left-auto sm:right-6 sm:translate-x-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-xl"
            style={{
              backgroundColor: 'var(--ink)',
              color: 'var(--bg)',
              borderColor: 'rgba(255,255,255,0.12)',
            }}
          >
            {toast.type === 'info' ? (
              <Info className="h-4 w-4 shrink-0 text-sky-400" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            )}
            <div className="min-w-0">
              <div className="text-xs font-bold">{toast.title}</div>
              {toast.description && <div className="truncate text-[11px] opacity-75">{toast.description}</div>}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
