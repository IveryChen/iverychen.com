import React from "react";

import Box from "../Box";

export default class VideoPlayer extends React.PureComponent {
  render() {
    const { alt, id, isActive, url, onClick, width, height } = this.props;

    const mediaStyle = {
      height: height,
      objectFit: "cover",
      width: width,
    };

    return (
      <Box isActive={isActive} index={id}>
        {alt ? (
          <img alt={alt} onClick={onClick} src={url} style={mediaStyle} />
        ) : (
          <video
            autoPlay
            loop
            muted
            onClick={onClick}
            src={`https://d2skwsfewsc9s1.cloudfront.net/Videos/${url}.mp4`}
            style={mediaStyle}
            type="video/mp4"
          />
        )}
      </Box>
    );
  }
}
