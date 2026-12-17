import React, { useRef, useEffect, useState } from 'react';

export interface PopupProps {
  open: boolean;
  onClose: () => void;
  trigger: React.ReactNode;
  children: React.ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
}

export const Popup: React.FC<PopupProps> = ({ open, onClose, trigger, children, placement = 'bottom' }) => {
  const triggerRef = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const offset = 8;
    let top = rect.bottom + offset;
    let left = rect.left;
    if (placement === 'top') top = rect.top - offset;
    if (placement === 'right') { top = rect.top; left = rect.right + offset; }
    if (placement === 'left') { top = rect.top; left = rect.left - offset; }
    setPos({ top, left });
  }, [open, placement]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) onClose();
    };
    if (open) document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open, onClose]);

  return (
    <span ref={triggerRef} style={{ display: 'inline-block', position: 'relative' }}>
      {trigger}
      {open && (
        <div
          style={{
            position: 'fixed',
            top: pos.top,
            left: pos.left,
            background: '#fff',
            border: '1px solid #ddd',
            borderRadius: 8,
            padding: 12,
            boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
            zIndex: 1100,
          }}
        >
          {children}
        </div>
      )}
    </span>
  );
};