import React from "react";

import VideoPlayer from "./VideoPlayer";

export default function VideoPlayerContainer({ groups, onOpen }) {
  return (
    <section aria-label="Earlier videos" className="archive-gallery">
      {groups.map(([lead, ...support], index) => (
        <div className="archive-group" key={lead.url}>
          <div className="archive-lead">
            <VideoPlayer work={lead} onOpen={onOpen} />
          </div>
          {index === 0 && (
            <p className="archive-caption archive-caption-lead">
              <cite>Messenger</cite>, 2023
            </p>
          )}
          <div
            className="archive-support"
            data-count={support.length}
          >
            {support.map((work) => (
              <VideoPlayer key={work.url} work={work} onOpen={onOpen} />
            ))}
          </div>
          <p className={index === 0 ? "archive-caption archive-caption-support" : "archive-caption archive-caption-group"}>
            <cite>Monday</cite>, 2024
          </p>
        </div>
      ))}
    </section>
  );
}
