import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { BoxSpacingInputs } from './BoxSpacingInputs';

const FONT_OPTIONS = [
  { label: 'Inter (Sans)', value: 'Inter, system-ui, sans-serif' },
  { label: 'Georgia (Serif)', value: 'Georgia, Cambria, serif' },
  { label: 'Poppins', value: 'Poppins, system-ui, sans-serif' },
  { label: 'JetBrains Mono', value: '"JetBrains Mono", monospace' },
];

const WEIGHT_OPTIONS = [
  { label: 'Normal (400)', value: '400' },
  { label: 'Medium (500)', value: '500' },
  { label: 'SemiBold (600)', value: '600' },
  { label: 'Bold (700)', value: '700' },
];

export function TypographyControls({ title, basePath, value }) {
  const { dispatch } = useCampaign();
  const style = value || {};

  function setProp(key, nextValue) {
    dispatch({
      type: 'UPDATE_STYLING_PATH',
      payload: { path: [...basePath, key], value: nextValue },
    });
  }

  return (
    <div className="sub-card">
      <h4 className="sub-card__title">{title}</h4>

      <div className="field-grid field-grid--three">
        <label className="mini-field">
          <span className="mini-field__label">Color</span>
          <input
            type="color"
            className="color-input"
            value={style.color || '#111827'}
            onChange={(e) => setProp('color', e.target.value)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Font Family</span>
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
          <span className="mini-field__label">Size (px)</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={10}
            max={64}
            value={style.fontSize ?? 16}
            onChange={(e) => {
              const parsed = Number.parseInt(e.target.value, 10);
              setProp('fontSize', Number.isNaN(parsed) ? 16 : parsed);
            }}
          />
        </label>
      </div>

      <div className="field-grid field-grid--two">
        <label className="mini-field">
          <span className="mini-field__label">Weight</span>
          <select
            className="field-select field-select--compact"
            value={style.fontWeight || '400'}
            onChange={(e) => setProp('fontWeight', e.target.value)}
          >
            {WEIGHT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <div className="mini-field">
          <span className="mini-field__label">Style &amp; Align</span>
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

            <span className="button-group__divider" aria-hidden="true" />

            <button
              type="button"
              className={`toggle-icon-btn ${style.align === 'left' ? 'is-active' : ''}`}
              aria-pressed={style.align === 'left'}
              aria-label="Align left"
              onClick={() => setProp('align', 'left')}
            >
              <AlignLeft size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`toggle-icon-btn ${style.align === 'center' ? 'is-active' : ''}`}
              aria-pressed={style.align === 'center'}
              aria-label="Align center"
              onClick={() => setProp('align', 'center')}
            >
              <AlignCenter size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`toggle-icon-btn ${style.align === 'right' ? 'is-active' : ''}`}
              aria-pressed={style.align === 'right'}
              aria-label="Align right"
              onClick={() => setProp('align', 'right')}
            >
              <AlignRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <BoxSpacingInputs
        label="Margins (px)"
        path={[...basePath, 'margins']}
        values={style.margins}
      />
    </div>
  );
}
