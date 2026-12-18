import { FileText, Palette } from 'lucide-react';
import { useCampaign } from '../context/CampaignContext';

export function BuilderTabs() {
  const { state, dispatch } = useCampaign();
  const activeTab = state.activeTab;

  function selectTab(tab) {
    dispatch({ type: 'SET_ACTIVE_TAB', payload: tab });
  }

  return (
    <div className="builder-tabs" role="tablist" aria-label="Campaign builder sections">
      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'content'}
        className={`builder-tabs__btn ${activeTab === 'content' ? 'is-active' : ''}`}
        onClick={() => selectTab('content')}
      >
        <FileText size={16} aria-hidden="true" />
        Content
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={activeTab === 'styling'}
        className={`builder-tabs__btn ${activeTab === 'styling' ? 'is-active' : ''}`}
        onClick={() => selectTab('styling')}
      >
        <Palette size={16} aria-hidden="true" />
        Styling
      </button>
    </div>
  );
}
