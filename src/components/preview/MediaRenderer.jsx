import { Component } from 'react';
import { Lottie } from 'lottie-react';
import { isValidLottieJson } from '../../utils/media';

class LottieErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="media-fallback" role="status">
          Unable to animate Lottie JSON. Showing fallback preview.
        </div>
      );
    }
    return this.props.children;
  }
}

export function MediaRenderer({ media, mediaStyle }) {
  if (!media || media.kind === 'none') {
    return null;
  }

  const margins = mediaStyle?.margins || {};
  const wrapperStyle = {
    width: `${Number(mediaStyle?.width) || 120}px`,
    height: `${Number(mediaStyle?.height) || 120}px`,
    marginTop: `${Number(margins.top) || 0}px`,
    marginRight: `${Number(margins.right) || 0}px`,
    marginBottom: `${Number(margins.bottom) || 0}px`,
    marginLeft: `${Number(margins.left) || 0}px`,
  };

  if (media.kind === 'image' && media.url) {
    return (
      <div className="preview-media" style={wrapperStyle}>
        <img
          src={media.url}
          alt={media.name || 'Thank you media'}
          className="preview-media__img"
        />
      </div>
    );
  }

  if (media.kind === 'lottie') {
    const valid = isValidLottieJson(media.lottieData);

    if (!valid) {
      return (
        <div className="preview-media" style={wrapperStyle}>
          <div className="media-fallback" role="status">
            Invalid Lottie JSON data.
          </div>
        </div>
      );
    }

    return (
      <div className="preview-media" style={wrapperStyle}>
        <LottieErrorBoundary resetKey={media.name}>
          <Lottie
            animationData={media.lottieData}
            loop
            autoplay
            className="preview-media__lottie"
          />
        </LottieErrorBoundary>
      </div>
    );
  }

  return null;
}
