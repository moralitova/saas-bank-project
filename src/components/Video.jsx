import React from 'react';

const Video = ({ 
  src,
  type,
  client_id,
  classNames = '',
  className = '',
  componentData = {},
  properties = {},
  poster,
  controls = false,
  autoplay = false,
  loop = false,
  muted = false,
  seoTitle = '',
  onClick,
  ...props 
}) => {
  // Extract videoEmbed from componentData if available
  const { videoEmbed = {} } = componentData;
  const {
    src: embedSrc = src || '',
    seoTitle: embedSeoTitle = seoTitle,
    poster: embedPoster = poster,
    controls: embedControls = controls,
    autoplay: embedAutoplay = autoplay,
    loop: embedLoop = loop,
    muted: embedMuted = muted,
  } = videoEmbed;

  const isBuilder = type === 'builder';
  const defaultVideoPoster =
    'https://assets-v2.codedesign.ai/storage/v1/object/public/codedesign_assets/defaultVideoPoster.svg';

  // Use componentData values if available, otherwise use direct props
  const videoSrc = embedSrc || src || '';
  const videoPoster = embedPoster || poster || defaultVideoPoster;
  const videoControls = embedControls ?? controls;
  const videoAutoplay = isBuilder ? false : (embedAutoplay ?? autoplay);
  const videoLoop = embedLoop ?? loop;
  const videoMuted = embedMuted ?? muted;
  const videoTitle = embedSeoTitle || seoTitle;

  // Combine classNames and className for compatibility
  const combinedClassName = classNames || className;

  return (
    <video
      src={videoSrc}
      className={combinedClassName}
      data-clientId={client_id}
      id={client_id ? `${client_id}-id` : undefined}
      controls={videoControls}
      autoPlay={videoAutoplay}
      loop={videoLoop}
      muted={videoMuted}
      title={videoTitle}
      poster={videoPoster}
      playsInline={true}
      onClick={onClick}
      {...properties}
      {...props}
    />
  );
};

export default Video;


