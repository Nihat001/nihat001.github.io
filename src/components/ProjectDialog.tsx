import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface Props {
  titleId: string;
  closeLabel: string;
  onDismiss: () => void;
  children: ReactNode;
  className?: string;
}

export function ProjectDialog({
  titleId,
  closeLabel,
  onDismiss,
  children,
  className = '',
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={`project-dialog ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onDismiss();
      }}
    >
      <div className="dialog-toolbar">
        <button
          className="dismiss-button"
          onClick={onDismiss}
          aria-label={closeLabel}
        >
          <X size={17} /> {closeLabel}
        </button>
      </div>
      {children}
    </dialog>
  );
}
