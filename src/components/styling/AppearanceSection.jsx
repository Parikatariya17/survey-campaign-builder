import { useCampaign } from '../../context/CampaignContext';
import { CornerRadiusInputs } from './CornerRadiusInputs';

export function AppearanceSection() {
  const { state, dispatch } = useCampaign();
  const appearance = state.styling.appearance;

  function setAppearanceProp(key, value) {
    dispatch({
      type: 'UPDATE_STYLING_PATH',
      payload: { path: ['appearance', key], value },
    });
  }

  return (
    <section className="panel-card" aria-labelledby="appearance-heading">
      <div className="panel-card__header">
        <div>
          <h2 id="appearance-heading" className="panel-card__title">
            Appearance
          </h2>
          <p className="panel-card__hint">
            Sheet surface, corner radii, display delay, and preview backdrop.
          </p>
        </div>
      </div>

      <div className="field-grid field-grid--two">
        <label className="mini-field">
          <span className="mini-field__label">Card Background</span>
          <input
            type="color"
            className="color-input"
            value={appearance.backgroundColor || '#ffffff'}
            onChange={(e) => setAppearanceProp('backgroundColor', e.target.value)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">Display Delay (sec)</span>
          <input
            type="number"
            className="field-input field-input--sm"
            min={0}
            max={30}
            step={0.5}
            value={appearance.displayDelaySec ?? 0}
            onChange={(e) =>
              dispatch({
                type: 'UPDATE_APPEARANCE_DELAY',
                payload: e.target.value,
              })
            }
          />
        </label>
      </div>

      <div className="field-grid field-grid--two">
        <label className="mini-field">
          <span className="mini-field__label">Backdrop Color</span>
          <input
            type="color"
            className="color-input"
            value={appearance.backdropColor || '#0f172a'}
            onChange={(e) => setAppearanceProp('backdropColor', e.target.value)}
          />
        </label>

        <label className="mini-field">
          <span className="mini-field__label">
            Backdrop Opacity ({Math.round((appearance.backdropOpacity ?? 0.45) * 100)}%)
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={appearance.backdropOpacity ?? 0.45}
            onChange={(e) =>
              dispatch({
                type: 'UPDATE_BACKDROP_OPACITY',
                payload: e.target.value,
              })
            }
          />
        </label>
      </div>

      <CornerRadiusInputs
        label="Sheet Corner Radius (TL, TR, BR, BL)"
        path={['appearance', 'radius']}
        values={appearance.radius}
      />
    </section>
  );
}
