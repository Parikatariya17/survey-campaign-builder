import { useCampaign } from '../../context/CampaignContext';

const SIDES = [
  { key: 'top', label: 'Top' },
  { key: 'right', label: 'Right' },
  { key: 'bottom', label: 'Bottom' },
  { key: 'left', label: 'Left' },
];

export function BoxSpacingInputs({ label, path, values, min = -200, max = 300 }) {
  const { dispatch } = useCampaign();
  const box = values || { top: 0, right: 0, bottom: 0, left: 0 };

  function handleSideChange(side, rawValue) {
    const parsed = rawValue === '' ? 0 : Number(rawValue);
    const clamped = Math.min(max, Math.max(min, Number.isNaN(parsed) ? 0 : parsed));
    dispatch({
      type: 'UPDATE_BOX_SPACING',
      payload: { path, side, value: clamped },
    });
  }

  return (
    <div className="field-row">
      <span className="field-label">{label}</span>
      <div className="four-grid">
        {SIDES.map((side) => (
          <label key={side.key} className="mini-field">
            <span className="mini-field__label">{side.label}</span>
            <input
              type="number"
              className="field-input field-input--sm"
              min={min}
              max={max}
              value={box[side.key] ?? 0}
              onChange={(e) => handleSideChange(side.key, e.target.value)}
            />
          </label>
        ))}
      </div>
    </div>
  );
}
