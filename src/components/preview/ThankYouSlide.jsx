import { useCampaign } from '../../context/CampaignContext';
import { buildButtonCss, buildTypographyCss } from '../../utils/styleBuilders';
import { MediaRenderer } from './MediaRenderer';

export function ThankYouSlide({ onRestart, onClose }) {
  const { state } = useCampaign();
  const thankYou = state.content.thankYou;
  const thankYouStyle = state.styling.thankYou;

  const titleCss = buildTypographyCss(thankYouStyle.title);
  const subtitleCss = buildTypographyCss(thankYouStyle.subtitle);
  const buttonCss = buildButtonCss(thankYouStyle.button);

  const btnAlign = thankYouStyle.button?.align || 'center';
  const btnRowJustify =
    btnAlign === 'left'
      ? 'flex-start'
      : btnAlign === 'right'
        ? 'flex-end'
        : 'center';

  function handleCtaClick() {
    const target = thankYou.ctaRedirectUrl || '';
    if (target === '#restart') {
      onRestart();
      return;
    }
    if (target === '#close') {
      onClose();
      return;
    }
    if (target.startsWith('http://') || target.startsWith('https://')) {
      window.open(target, '_blank', 'noopener,noreferrer');
      return;
    }
    onRestart();
  }

  return (
    <div className="preview-slide preview-slide--thank-you">
      <MediaRenderer media={thankYou.media} mediaStyle={thankYouStyle.media} />

      <h3 className="preview-thank-you-title" style={titleCss}>
        {thankYou.title || 'Thank you!'}
      </h3>

      {thankYou.subtitle && (
        <p className="preview-thank-you-subtitle" style={subtitleCss}>
          {thankYou.subtitle}
        </p>
      )}

      <div className="preview-cta-row" style={{ justifyContent: btnRowJustify }}>
        <button type="button" style={buttonCss} onClick={handleCtaClick}>
          {thankYou.ctaText || 'Done'}
        </button>
      </div>
    </div>
  );
}
