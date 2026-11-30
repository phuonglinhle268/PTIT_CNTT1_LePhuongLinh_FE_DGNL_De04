function ConfirmDialog({ message, onYes, onNo, busy, error }) {
  return (
    <div className="dialog-backdrop">
      <div className="dialog" data-testid="confirm-dialog" role="dialog" aria-modal="true">
        <p>{message}</p>
        {error && <p className="field-error">{error}</p>}
        <div className="dialog-actions">
          <button type="button" className="btn" data-testid="confirm-no" onClick={onNo} disabled={busy}>Huỷ</button>
          <button
            type="button"
            className="btn btn-primary"
            data-testid="confirm-yes"
            onClick={onYes}
            disabled={busy}
          >
            Đồng ý
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;