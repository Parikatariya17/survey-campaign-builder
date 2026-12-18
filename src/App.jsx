import { BuilderHeader } from './components/BuilderHeader';
import { BuilderTabs } from './components/BuilderTabs';
import { ContentTab } from './components/content/ContentTab';
import { MobilePreview } from './components/preview/MobilePreview';
import { StylingTab } from './components/styling/StylingTab';
import { CampaignProvider, useCampaign } from './context/CampaignContext';

function BuilderWorkspace() {
  const { state } = useCampaign();

  return (
    <div className="builder-shell">
      <BuilderHeader />

      <main className="builder-workspace">
        <section className="editor-pane" aria-label="Survey campaign editor">
          <BuilderTabs />
          {state.activeTab === 'styling' ? <StylingTab /> : <ContentTab />}
        </section>

        <MobilePreview />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <CampaignProvider>
      <BuilderWorkspace />
    </CampaignProvider>
  );
}
