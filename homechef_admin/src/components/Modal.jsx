import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Modal({ title, children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const close = useCallback(() => {
    navigate({ pathname: '/products', search: location.search });
  }, [navigate, location.search]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') close();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [close]);

  return (
    <div className="dialog-backdrop" onClick={close}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <button type="button" className="modal-close" aria-label="Đóng" onClick={close}>
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;