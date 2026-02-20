import { useEffect } from 'react';
import '../styles/Modal.css';

type FiltersModalProps = {
  children: React.ReactNode;
  onClose: () => void;
};

export function Modal(props: FiltersModalProps) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') props.onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [props.onClose]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div className="modal-bg" onMouseDown={props.onClose}>
      <div
        className="modal-window"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h3>Filters</h3>
          <button
            type="button"
            className="modal-close-btn"
            onClick={props.onClose}
          >
            ×
          </button>
        </div>
        <div className="modal-content">{props.children}</div>
      </div>
    </div>
  );
}
