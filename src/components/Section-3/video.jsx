// VideoComponent.js

import React from 'react';
import "./styles.css";
import flightVideo from "./flightVideo.mp4"

const VideoComponent = () => {
  return (
    <div>
<video width={1080} aria-hidden="true"  className='video1' src={flightVideo} mute loop autoPlay />

    </div>
  );
};

export default VideoComponent;
