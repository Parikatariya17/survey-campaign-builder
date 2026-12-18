import { Bold, Italic, Underline } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';

const OPTION_STYLES = [
  { value: 'radio', label: 'Radio Style' },
  { value: 'checkbox', label: 'Checkbox Style' },
  { value: 'filled', label: 'Filled Option' },
  { value: 'alternative', label: 'Alternative Layout' },
];

const FONT_OPTIONS = [
  { label: 'Inter (Sans)', value: 'Inter, system-ui, sans-serif' },
  { label: 'Georgia (Serif)', value: 'Georgia, Cambria, serif' },
  { label: 'Poppins', value: 'Poppins, system-ui, sans-serif' },
  { label: 'JetBrains Mono', value: '"JetBrains Mono", monospace' },
];

function OptionStateEditor({ title, basePath, value }) {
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

      <div className="field-grid field-grid--four">
        <label className="mini-field">
          <span className="mini-field__label">Border</span>
          <input
            type="color"
            className="color-input"
            value={style.borderColor || '#d1d5db'}
            onChange={(e) => setProp('borderColor', e.target.value)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Text</span>
          <input
            type="color"
            className="color-input"
            value={style.textColor || '#111827'}
            onChange={(e) => setProp('textColor', e.target.value)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Background</span>
          <input
            type="color"
            className="color-input"
            value={style.backgroundColor || '#ffffff'}
            onChange={(e) => setProp('backgroundColor', e.target.value)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Border (px)</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={0}
            max={8}
            value={style.borderWidth ?? 1}
            onChange={(e) => {
              const parsed = Number.parseInt(e.target.value, 10);
              setProp('borderWidth', Number.isNaN(parsed) ? 1 : parsed);
            }}
          />
        </label>
      </div>

      <div className="field-grid field-grid--four">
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
          <span className="mini-field__label">Size</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={10}
            max={28}
            value={style.fontSize ?? 14}
            onChange={(e) => {
              const parsed = Number.parseInt(e.target.value, 10);
              setProp('fontSize', Number.isNaN(parsed) ? 14 : parsed);
            }}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Weight</span>
          <select
            className="field-select field-select--compact"
            value={style.fontWeight || '400'}
            onChange={(e) => setProp('fontWeight', e.target.value)}
          >
            <option value="400">400</option>
            <option value="500">500</option>
            <option value="600">600</option>
            <option value="700">700</option>
          </select>
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Align</span>
          <select
            className="field-select field-select--compact"
            value={style.align || 'left'}
            onChange={(e) => setProp('align', e.target.value)}
          >
            <option value="left">Left</option>
            <option value="center">Center</option>
            <option value="right">Right</option>
          </select>
        </label>
      </div>

      <div className="button-group">
        <button
          type="button"
          className={`toggle-icon-btn ${style.bold ? 'is-active' : ''}`}
          aria-pressed={Boolean(style.bold)}
          aria-label={`${title} Bold`}
          onClick={() => setProp('bold', !style.bold)}
        >
          <Bold size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`toggle-icon-btn ${style.italic ? 'is-active' : ''}`}
          aria-pressed={Boolean(style.italic)}
          aria-label={`${title} Italic`}
          onClick={() => setProp('italic', !style.italic)}
        >
          <Italic size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={`toggle-icon-btn ${style.underline ? 'is-active' : ''}`}
          aria-pressed={Boolean(style.underline)}
          aria-label={`${title} Underline`}
          onClick={() => setProp('underline', !style.underline)}
        >
          <Underline size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function OptionStyleSection() {
  const { state, dispatch } = useCampaign();
  const { optionList, selectedOption, unselectedOption, additionalComment } =
    state.styling;

  function setListProp(key, value) {
    dispatch({
      type: 'UPDATE_STYLING_PATH',
      payload: { path: ['optionList', key], value },
    });
  }

  function setListNumber(key, rawValue, fallback, min, max) {
    const parsed = Number.parseInt(rawValue, 10);
    const next = Number.isNaN(parsed)
      ? fallback
      : Math.min(max, Math.max(min, parsed));
    setListProp(key, next);
  }

  return (
    <section className="panel-card" aria-labelledby="options-style-heading">
      <div className="panel-card__header">
        <div>
          <h2 id="options-style-heading" className="panel-card__title">
            Option List &amp; States
          </h2>
          <p className="panel-card__hint">
            Layout geometry plus selected, unselected, and comment input styles.
          </p>
        </div>
      </div>

      <div className="field-grid field-grid--three">
        <label className="mini-field">
          <span className="mini-field__label">Option Style</span>
          <select
            className="field-select field-select--compact"
            value={optionList.style || 'radio'}
            onChange={(e) => setListProp('style', e.target.value)}
          >
            {OPTION_STYLES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Option Height (px)</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={32}
            max={96}
            value={optionList.optionHeight ?? 46}
            onChange={(e) =>
              setListNumber('optionHeight', e.target.value, 46, 32, 96)
            }
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Corner Radius (px)</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={0}
            max={40}
            value={optionList.radius ?? 10}
            onChange={(e) => setListNumber('radius', e.target.value, 10, 0, 40)}
          />
        </label>
      </div>

      <div className="field-grid field-grid--two">
        <label className="mini-field">
          <span className="mini-field__label">Bullet Spacing (px)</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={0}
            max={36}
            value={optionList.bulletSpacing ?? 10}
            onChange={(e) =>
              setListNumber('bulletSpacing', e.target.value, 10, 0, 36)
            }
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Option Spacing (px)</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={0}
            max={36}
            value={optionList.optionSpacing ?? 10}
            onChange={(e) =>
              setListNumber('optionSpacing', e.target.value, 10, 0, 36)
            }
          />
        </label>
      </div>

      <OptionStateEditor
        title="Selected Option Styling"
        basePath={['selectedOption']}
        value={selectedOption}
      />

      <OptionStateEditor
        title="Unselected Option Styling"
        basePath={['unselectedOption']}
        value={unselectedOption}
      />

      <OptionStateEditor
        title="Additional Comment Styling"
        basePath={['additionalComment']}
        value={additionalComment}
      />
    </section>
  );
}
