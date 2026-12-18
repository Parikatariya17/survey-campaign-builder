import { Bold, Italic, Underline } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { BoxSpacingInputs } from './BoxSpacingInputs';
import { CornerRadiusInputs } from './CornerRadiusInputs';

const FONT_OPTIONS = [
  { label: 'Inter (Sans)', value: 'Inter, system-ui, sans-serif' },
  { label: 'Georgia (Serif)', value: 'Georgia, Cambria, serif' },
  { label: 'Poppins', value: 'Poppins, system-ui, sans-serif' },
  { label: 'JetBrains Mono', value: '"JetBrains Mono", monospace' },
];

export function ButtonStyleControls({ title, basePath, value }) {
  const { dispatch } = useCampaign();
  const style = value || {};

  function setProp(key, nextValue) {
    dispatch({
      type: 'UPDATE_STYLING_PATH',
      payload: { path: [...basePath, key], value: nextValue },
    });
  }

  function setNumber(key, rawValue, fallback, min = 0, max = 400) {
    const parsed = Number.parseInt(rawValue, 10);
    const next = Number.isNaN(parsed)
      ? fallback
      : Math.min(max, Math.max(min, parsed));
    setProp(key, next);
  }

  return (
    <div className="sub-card">
      <div className="sub-card__header">
        <h4 className="sub-card__title">{title}</h4>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={Boolean(style.fullWidth)}
            onChange={(e) => setProp('fullWidth', e.target.checked)}
          />
          <span>Full width</span>
        </label>
      </div>

      <div className="field-grid field-grid--three">
        <label className="mini-field">
          <span className="mini-field__label">Background</span>
          <input
            type="color"
            className="color-input"
            value={style.backgroundColor || '#111827'}
            onChange={(e) => setProp('backgroundColor', e.target.value)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Text Color</span>
          <input
            type="color"
            className="color-input"
            value={style.textColor || '#ffffff'}
            onChange={(e) => setProp('textColor', e.target.value)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Border Color</span>
          <input
            type="color"
            className="color-input"
            value={style.borderColor || '#111827'}
            onChange={(e) => setProp('borderColor', e.target.value)}
          />
        </label>
      </div>

      <div className="field-grid field-grid--three">
        <label className="mini-field">
          <span className="mini-field__label">Font</span>
          <select
            className="field-select field-select--compact"
            value={style.fontFamily || FONT_OPTIONS[0].value}
            onChange={(e) => setProp('fontFamily', e.target.value)}
          >
            {FONT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Font Size</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={10}
            max={36}
            value={style.fontSize ?? 14}
            onChange={(e) => setNumber('fontSize', e.target.value, 14, 10, 36)}
          />
        </label>

        <div className="mini-field">
          <span className="mini-field__label">Font Style</span>
          <div className="button-group">
            <button
              type="button"
              className={`toggle-icon-btn ${style.bold ? 'is-active' : ''}`}
              aria-pressed={Boolean(style.bold)}
              aria-label="Bold"
              onClick={() => setProp('bold', !style.bold)}
            >
              <Bold size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`toggle-icon-btn ${style.italic ? 'is-active' : ''}`}
              aria-pressed={Boolean(style.italic)}
              aria-label="Italic"
              onClick={() => setProp('italic', !style.italic)}
            >
              <Italic size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`toggle-icon-btn ${style.underline ? 'is-active' : ''}`}
              aria-pressed={Boolean(style.underline)}
              aria-label="Underline"
              onClick={() => setProp('underline', !style.underline)}
            >
              <Underline size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="field-grid field-grid--four">
        <label className="mini-field">
          <span className="mini-field__label">Height</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={28}
            max={96}
            value={style.height ?? 44}
            onChange={(e) => setNumber('height', e.target.value, 44, 28, 96)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Width</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={60}
            max={340}
            disabled={Boolean(style.fullWidth)}
            value={style.width ?? 180}
            onChange={(e) => setNumber('width', e.target.value, 180, 60, 340)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Border (px)</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={0}
            max={10}
            value={style.borderWidth ?? 1}
            onChange={(e) => setNumber('borderWidth', e.target.value, 1, 0, 10)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Align</span>
          <select
            className="field-select field-select--compact"
            value={style.align || 'center'}
            onChange={(e) => setProp('align', e.target.value)}
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </label>
      </div>

      <CornerRadiusInputs
        label="Corner Radius (TL, TR, BR, BL)"
        path={[...basePath, 'radius']}
        values={style.radius}
      />

      <BoxSpacingInputs
        label="Margins (px)"
        path={[...basePath, 'margins']}
        values={style.margins}
      />
    </div>
  );
}
