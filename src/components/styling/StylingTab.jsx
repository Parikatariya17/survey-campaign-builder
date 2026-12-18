import { useCampaign } from '../../context/CampaignContext';
import { AppearanceSection } from './AppearanceSection';
import { ButtonStyleControls } from './ButtonStyleControls';
import { CrossButtonSection } from './CrossButtonSection';
import { OptionStyleSection } from './OptionStyleSection';
import { ThankYouStyleSection } from './ThankYouStyleSection';
import { TypographyControls } from './TypographyControls';

export function StylingTab() {
  const { state } = useCampaign();
  const styling = state.styling;

  return (
    <div className="tab-panel" role="tabpanel" aria-label="Styling settings">
      <AppearanceSection />

      <section className="panel-card" aria-labelledby="typography-heading">
        <div className="panel-card__header">
          <div>
            <h2 id="typography-heading" className="panel-card__title">
              Question Typography
            </h2>
            <p className="panel-card__hint">
              Customize question titles and subtitles across all survey pages.
            </p>
          </div>
        </div>

        <TypographyControls
          title="Question Title Styling"
          basePath={['questionTitle']}
          value={styling.questionTitle}
        />

        <TypographyControls
          title="Subtitle Styling"
          basePath={['questionSubtitle']}
          value={styling.questionSubtitle}
        />
      </section>

      <OptionStyleSection />

      <section className="panel-card" aria-labelledby="cta-style-heading">
        <div className="panel-card__header">
          <div>
            <h2 id="cta-style-heading" className="panel-card__title">
              CTA Button
            </h2>
            <p className="panel-card__hint">
              Primary submit/next button appearance, dimensions, and spacing.
            </p>
          </div>
        </div>

        <ButtonStyleControls
          title="Primary CTA Styling"
          basePath={['ctaButton']}
          value={styling.ctaButton}
        />
      </section>

      <CrossButtonSection />

      <ThankYouStyleSection />
    </div>
  );
}
