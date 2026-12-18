import { RotateCcw, RefreshCw } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';

export function BuilderHeader() {
  const { state, dispatch } = useCampaign();

  return (
    <header className="builder-header">
      <div className="builder-header__meta">
        <h1 className="builder-header__title">Survey Campaign Builder</h1>
        <p className="builder-header__subtitle">
          Live sync active &middot; {state.content.pageCount}{' '}
          {state.content.pageCount === 1 ? 'page' : 'pages'}
        </p>
      </div>

      <div className="builder-header__actions">
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => dispatch({ type: 'RESTART_PREVIEW' })}
        >
          <RefreshCw size={15} aria-hidden="true" />
          Restart Preview
        </button>

        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => dispatch({ type: 'RESET_CAMPAIGN' })}
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset All
        </button>
      </div>
    </header>
  );
}
