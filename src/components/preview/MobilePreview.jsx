import { useEffect, useState } from 'react';
import { useCampaign } from '../../context/CampaignContext';
import { buildAppearanceCss, hexToRgba } from '../../utils/styleBuilders';
import { CrossButton } from './CrossButton';
import { SurveyRunner } from './SurveyRunner';

export function MobilePreview() {
  const { state, dispatch } = useCampaign();
  const appearance = state.styling.appearance;
  const delaySec = Number(appearance?.displayDelaySec) || 0;

  const [delayElapsed, setDelayElapsed] = useState(delaySec === 0);

  useEffect(() => {
    if (state.previewDismissed) {
      return undefined;
    }

    if (delaySec <= 0) {
      setDelayElapsed(true);
      return undefined;
    }

    setDelayElapsed(false);
    const timerId = window.setTimeout(() => {
      setDelayElapsed(true);
    }, delaySec * 1000);

    return () => window.clearTimeout(timerId);
  }, [delaySec, state.previewDismissed]);

  const backdropStyle = {
    backgroundColor: hexToRgba(
      appearance?.backdropColor || '#0f172a',
      appearance?.backdropOpacity ?? 0.45
    ),
  };

  const sheetStyle = buildAppearanceCss(appearance);

  function handleDismiss() {
    dispatch({ type: 'SET_PREVIEW_DISMISSED', payload: true });
  }

  function handleReopen() {
    dispatch({ type: 'RESTART_PREVIEW' });
    setDelayElapsed(delaySec <= 0);
  }

  return (
    <aside className="preview-pane" aria-label="Live mobile preview">
      <div className="preview-pane__header">
        <span className="preview-pane__title">Live Mobile Preview</span>
        {delaySec > 0 && !state.previewDismissed && (
          <span className="preview-pane__meta">Delay: {delaySec}s</span>
        )}
      </div>

      <div className="phone-frame">
        <div className="phone-frame__notch" aria-hidden="true" />

        <div className="phone-frame__screen" style={backdropStyle}>
          {state.previewDismissed ? (
            <div className="preview-dismissed">
              <p className="preview-dismissed__text">Survey dismissed in preview.</p>
              <button
                type="button"
                className="btn btn--sm btn--secondary"
                onClick={handleReopen}
              >
                Reopen Survey
              </button>
            </div>
          ) : !delayElapsed ? (
            <div className="preview-delay-state" role="status">
              Showing survey after {delaySec}s delay...
            </div>
          ) : (
            <div className="preview-sheet" style={sheetStyle}>
              <CrossButton onClose={handleDismiss} />
              <SurveyRunner onClose={handleDismiss} />
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
