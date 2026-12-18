import { Upload, Trash2 } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { parseMediaUpload, revokeObjectUrl } from '../../utils/media';
import { BoxSpacingInputs } from './BoxSpacingInputs';

const PRESETS = [
  { value: 'plain', label: 'Plain Icon' },
  { value: 'circle-dark', label: 'Circle Fill' },
  { value: 'soft-square', label: 'Rounded Square' },
];

export function CrossButtonSection() {
  const { state, dispatch } = useCampaign();
  const cross = state.styling.crossButton;

  function setCrossProp(key, value) {
    dispatch({
      type: 'UPDATE_STYLING_PATH',
      payload: { path: ['crossButton', key], value },
    });
  }

  async function handleCustomIconUpload(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const result = await parseMediaUpload(file);
    if (!result.ok || result.media.kind !== 'image') {
      return;
    }

    if (cross.customIconUrl) {
      revokeObjectUrl(cross.customIconUrl);
    }

    dispatch({
      type: 'UPDATE_STYLING_PATH',
      payload: { path: ['crossButton', 'customIconUrl'], value: result.media.url },
    });
    dispatch({
      type: 'UPDATE_STYLING_PATH',
      payload: { path: ['crossButton', 'customIconName'], value: result.media.name },
    });
  }

  function clearCustomIcon() {
    revokeObjectUrl(cross.customIconUrl);
    setCrossProp('customIconUrl', '');
    setCrossProp('customIconName', '');
  }

  return (
    <section className="panel-card" aria-labelledby="cross-btn-heading">
      <div className="panel-card__header">
        <div>
          <h2 id="cross-btn-heading" className="panel-card__title">
            Cross Button
          </h2>
          <p className="panel-card__hint">
            Dismiss icon preset, custom image upload, colors, size, and margins.
          </p>
        </div>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={Boolean(cross.enabled)}
            onChange={(e) => setCrossProp('enabled', e.target.checked)}
          />
          <span>Enable</span>
        </label>
      </div>

      {cross.enabled && (
        <div className="field-grid">
          <div className="field-grid field-grid--two">
            <label className="mini-field">
              <span className="mini-field__label">Preset Style</span>
              <select
                className="field-select field-select--compact"
                value={cross.preset || 'circle-dark'}
                onChange={(e) => setCrossProp('preset', e.target.value)}
              >
                {PRESETS.map((preset) => (
                  <option key={preset.value} value={preset.value}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="mini-field">
              <span className="mini-field__label">Size (px)</span>
              <input
                type="number"
                className="field-input field-input--sm"
                min={20}
                max={64}
                value={cross.size ?? 32}
                onChange={(e) => {
                  const parsed = Number.parseInt(e.target.value, 10);
                  const next = Number.isNaN(parsed)
                    ? 32
                    : Math.min(64, Math.max(20, parsed));
                  setCrossProp('size', next);
                }}
              />
            </label>
          </div>

          <div className="field-grid field-grid--three">
            <label className="mini-field">
              <span className="mini-field__label">Cross Color</span>
              <input
                type="color"
                className="color-input"
                value={cross.crossColor || '#111827'}
                onChange={(e) => setCrossProp('crossColor', e.target.value)}
              />
            </label>

            <label className="mini-field">
              <span className="mini-field__label">Fill Color</span>
              <input
                type="color"
                className="color-input"
                value={cross.fillColor || '#f3f4f6'}
                onChange={(e) => setCrossProp('fillColor', e.target.value)}
              />
            </label>

            <label className="mini-field">
              <span className="mini-field__label">Stroke Color</span>
              <input
                type="color"
                className="color-input"
                value={cross.strokeColor || '#d1d5db'}
                onChange={(e) => setCrossProp('strokeColor', e.target.value)}
              />
            </label>
          </div>

          <div className="field-row">
            <span className="field-label">Custom Cross Icon</span>
            <div className="media-upload-row">
              <label
                htmlFor="custom-cross-upload"
                className="btn btn--sm btn--secondary"
              >
                <Upload size={14} aria-hidden="true" />
                {cross.customIconUrl ? 'Replace Icon' : 'Upload Icon'}
              </label>
              <input
                id="custom-cross-upload"
                type="file"
                accept=".png,.jpg,.jpeg,.gif,image/png,image/jpeg,image/gif"
                className="sr-only"
                onChange={handleCustomIconUpload}
              />

              {cross.customIconUrl && (
                <>
                  <span className="media-meta">{cross.customIconName}</span>
                  <button
                    type="button"
                    className="icon-btn icon-btn--danger"
                    aria-label="Remove custom cross icon"
                    onClick={clearCustomIcon}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>

          <BoxSpacingInputs
            label="Margins (px)"
            path={['crossButton', 'margins']}
            values={cross.margins}
          />
        </div>
      )}
    </section>
  );
}
