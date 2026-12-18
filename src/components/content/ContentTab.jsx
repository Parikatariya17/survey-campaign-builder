import { useCampaign } from '../../context/CampaignContext';
import { IntroSection } from './IntroSection';
import { QuestionSection } from './QuestionSection';
import { ThankYouSection } from './ThankYouSection';

export function ContentTab() {
  const { state } = useCampaign();
  const questions = state.content.questions;

  return (
    <div className="tab-panel" role="tabpanel" aria-label="Content settings">
      <IntroSection />

      {questions.map((question, index) => (
        <QuestionSection
          key={question.id}
          question={question}
          index={index}
        />
      ))}

      <ThankYouSection />
    </div>
  );
}
