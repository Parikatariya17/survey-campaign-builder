import { useCampaign } from '../../context/CampaignContext';

const CORNERS = [
  { key: 'top', label: 'Top Left' },
  { key: 'right', label: 'Top Right' },
  { key: 'bottom', label: 'Bottom Right' },
  { key: 'left', label: 'Bottom Left' },
];

export function CornerRadiusInputs({ label = 'Corner Radius', path, values, max = 120 }) {
  const { dispatch } = useCampaign();
  const box = values || { top: 0, right: 0, bottom: 0, left: 0 };

  function handleCornerChange(side, rawValue) {
    const parsed = rawValue === '' ? 0 : Number(rawValue);
    const clamped = Math.min(max, Math.max(0, Number.isNaN(parsed) ? 0 : parsed));
    dispatch({
      type: 'UPDATE_BOX_SPACING',
      payload: { path, side, value: clamped },
    });
  }

  return (
    <div className="field-row">
      <span className="field-label">{label}</span>
      <div className="four-grid">
        {CORNERS.map((corner) => (
          <label key={corner.key} className="mini-field">
            <span className="mini-field__label">{corner.label}</span>
            <input
              type="number"
              className="field-input field-input--sm"
              min={0}
              max={max}
              value={box[corner.key] ?? 0}
              onChange={(e) => handleCornerChange(corner.key, e.target.value)}
            />
          </label>
        ))}
      </div>
    </div>
  );
}
