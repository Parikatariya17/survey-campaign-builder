import { X } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';

export function CrossButton({ onClose }) {
  const { state } = useCampaign();
  const cross = state.styling.crossButton;

  if (!cross?.enabled) {
    return null;
  }

  const size = Number(cross.size) || 32;
  const margins = cross.margins || {};

  const presetRadius =
    cross.preset === 'circle-dark'
      ? '9999px'
      : cross.preset === 'soft-square'
        ? '8px'
        : '0px';

  const buttonStyle = {
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: presetRadius,
    backgroundColor: cross.preset === 'plain' ? 'transparent' : cross.fillColor,
    border:
      cross.preset === 'plain'
        ? 'none'
        : `1px solid ${cross.strokeColor || '#d1d5db'}`,
    color: cross.crossColor || '#111827',
    marginTop: `${Number(margins.top) || 0}px`,
    marginRight: `${Number(margins.right) || 0}px`,
    marginBottom: `${Number(margins.bottom) || 0}px`,
    marginLeft: `${Number(margins.left) || 0}px`,
  };

  return (
    <div className="preview-cross-row">
      <button
        type="button"
        className="preview-cross-btn"
        style={buttonStyle}
        onClick={onClose}
        aria-label="Close survey preview"
      >
        {cross.customIconUrl ? (
          <img
            src={cross.customIconUrl}
            alt="Close"
            className="preview-cross-btn__img"
          />
        ) : (
          <X size={Math.max(12, Math.round(size * 0.52))} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
