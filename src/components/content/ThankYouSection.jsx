import { Upload, Trash2 } from 'lucide-react';
import { useCampaign } from '../../context/CampaignContext';
import { parseMediaUpload, revokeObjectUrl } from '../../utils/media';

export function ThankYouSection() {
  const { state, dispatch } = useCampaign();
  const thankYou = state.content.thankYou;
  const media = thankYou.media;

  function updateThankYou(patch) {
    dispatch({
      type: 'UPDATE_THANK_YOU',
      payload: patch,
    });
  }

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const result = await parseMediaUpload(file);

    if (!result.ok) {
      dispatch({
        type: 'SET_THANK_YOU_MEDIA',
        payload: { error: result.error },
      });
      return;
    }

    if (media.url && media.url !== result.media.url) {
      revokeObjectUrl(media.url);
    }

    dispatch({
      type: 'SET_THANK_YOU_MEDIA',
      payload: result.media,
    });
  }

  function handleClearMedia() {
    revokeObjectUrl(media.url);
    dispatch({ type: 'CLEAR_THANK_YOU_MEDIA' });
  }

  return (
    <section className="panel-card" aria-labelledby="thank-you-heading">
      <div className="panel-card__header">
        <div>
          <h2 id="thank-you-heading" className="panel-card__title">
            Thank You Page
          </h2>
          <p className="panel-card__hint">
            Optional completion screen shown after the survey finishes.
          </p>
        </div>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={Boolean(thankYou.enabled)}
            onChange={(e) => updateThankYou({ enabled: e.target.checked })}
          />
          <span>Enable</span>
        </label>
      </div>

      {thankYou.enabled && (
        <div className="field-grid">
          <div className="field-row">
            <label className="field-label" htmlFor="thank-you-media-input">
              Upload Media (PNG, JPG, JPEG, GIF, Lottie JSON)
            </label>

            <div className="media-upload-row">
              <label
                htmlFor="thank-you-media-input"
                className="btn btn--sm btn--secondary"
              >
                <Upload size={14} aria-hidden="true" />
                {media.kind === 'none' ? 'Choose File' : 'Replace File'}
              </label>
              <input
                id="thank-you-media-input"
                type="file"
                accept=".png,.jpg,.jpeg,.gif,.json,image/png,image/jpeg,image/gif,application/json"
                className="sr-only"
                onChange={handleFileChange}
              />

              {media.kind !== 'none' && (
                <>
                  <span className="media-meta">
                    {media.name} ({media.kind})
                  </span>
                  <button
                    type="button"
                    className="icon-btn icon-btn--danger"
                    aria-label="Remove uploaded media"
                    onClick={handleClearMedia}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {media.error && (
              <p className="field-error" role="alert">
                {media.error}
              </p>
            )}
          </div>

          <div className="field-row">
            <label htmlFor="thank-you-title" className="field-label">
              Title
            </label>
            <input
              id="thank-you-title"
              type="text"
              className="field-input"
              value={thankYou.title}
              onChange={(e) => updateThankYou({ title: e.target.value })}
              placeholder="Thank you for your feedback!"
            />
          </div>

          <div className="field-row">
            <label htmlFor="thank-you-subtitle" className="field-label">
              Subtitle
            </label>
            <textarea
              id="thank-you-subtitle"
              className="field-textarea"
              rows={2}
              value={thankYou.subtitle}
              onChange={(e) => updateThankYou({ subtitle: e.target.value })}
              placeholder="Your response has been recorded."
            />
          </div>

          <div className="field-grid field-grid--two">
            <div className="field-row">
              <label htmlFor="thank-you-cta-text" className="field-label">
                CTA Button Text
              </label>
              <input
                id="thank-you-cta-text"
                type="text"
                className="field-input"
                value={thankYou.ctaText}
                onChange={(e) => updateThankYou({ ctaText: e.target.value })}
                placeholder="Done"
              />
            </div>

            <div className="field-row">
              <label htmlFor="thank-you-redirect" className="field-label">
                CTA Redirect Target
              </label>
              <select
                id="thank-you-redirect"
                className="field-select"
                value={thankYou.ctaRedirectUrl}
                onChange={(e) =>
                  updateThankYou({ ctaRedirectUrl: e.target.value })
                }
              >
                <option value="https://example.com">
                  External URL (https://example.com)
                </option>
                <option value="https://appversal.com">
                  AppVersal (https://appversal.com)
                </option>
                <option value="#restart">Restart Survey Preview</option>
                <option value="#close">Close Survey Widget</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
