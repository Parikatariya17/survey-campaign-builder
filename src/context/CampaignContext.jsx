import { createContext, useContext, useMemo, useReducer } from 'react';
import { campaignReducer } from '../state/campaignReducer';
import { createQuestion, initialCampaignState } from '../state/initialCampaignState';

const CampaignContext = createContext(null);

function initCampaignState() {
  return {
    ...initialCampaignState,
    content: {
      ...initialCampaignState.content,
      questions: [createQuestion(0), createQuestion(1)],
    },
  };
}

export function CampaignProvider({ children }) {
  const [state, dispatch] = useReducer(
    campaignReducer,
    undefined,
    initCampaignState
  );

  const value = useMemo(
    () => ({
      state,
      dispatch,
    }),
    [state]
  );

  return (
    <CampaignContext.Provider value={value}>
      {children}
    </CampaignContext.Provider>
  );
}

export function useCampaign() {
  const context = useContext(CampaignContext);
  if (!context) {
    throw new Error('useCampaign must be used inside a CampaignProvider');
  }
  return context;
}
