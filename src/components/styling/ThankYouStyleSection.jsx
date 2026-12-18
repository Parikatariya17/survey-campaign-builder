import { useCampaign } from '../../context/CampaignContext';
import { BoxSpacingInputs } from './BoxSpacingInputs';
import { ButtonStyleControls } from './ButtonStyleControls';
import { TypographyControls } from './TypographyControls';

export function ThankYouStyleSection() {
  const { state, dispatch } = useCampaign();
  const thankYouStyle = state.styling.thankYou;

  function setMediaProp(key, rawValue, fallback) {
    const parsed = Number.parseInt(rawValue, 10);
    const value = Number.isNaN(parsed)
      ? fallback
      : Math.min(320, Math.max(24, parsed));
    dispatch({
      type: 'UPDATE_STYLING_PATH',
      payload: { path: ['thankYou', 'media', key], value },
    });
  }

  return (
    <section className="panel-card" aria-labelledby="thank-you-style-heading">
      <div className="panel-card__header">
        <div>
          <h2 id="thank-you-style-heading" className="panel-card__title">
            Thank You Page Styling
          </h2>
          <p className="panel-card__hint">
            Title, subtitle, uploaded media dimensions, and completion button.
          </p>
        </div>
      </div>

      <TypographyControls
        title="Thank You Title"
        basePath={['thankYou', 'title']}
        value={thankYouStyle.title}
      />

      <TypographyControls
        title="Thank You Subtitle"
        basePath={['thankYou', 'subtitle']}
        value={thankYouStyle.subtitle}
      />

      <div className="sub-card">
        <h4 className="sub-card__title">Media / Image Styling</h4>
        <div className="field-grid field-grid--two">
          <label className="mini-field">
            <span className="mini-field__label">Width (px)</span>
            <input
              type="number"
              className="field-input field-input--sm"
              min={24}
              max={320}
              value={thankYouStyle.media?.width ?? 120}
              onChange={(e) => setMediaProp('width', e.target.value, 120)}
            />
          </label>

          <label className="mini-field">
            <span className="mini-field__label">Height (px)</span>
            <input
              type="number"
              className="field-input field-input--sm"
              min={24}
              max={320}
              value={thankYouStyle.media?.height ?? 120}
              onChange={(e) => setMediaProp('height', e.target.value, 120)}
            />
          </label>
        </div>

        <BoxSpacingInputs
          label="Media Margins (px)"
          path={['thankYou', 'media', 'margins']}
          values={thankYouStyle.media?.margins}
        />
      </div>

      <ButtonStyleControls
        title="Thank You Button Styling"
        basePath={['thankYou', 'button']}
        value={thankYouStyle.button}
      />
    </section>
  );
}
