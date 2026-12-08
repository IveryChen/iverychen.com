import React from "react";

import VideoPlayer from "./VideoPlayer";

export default function VideoPlayerContainer({ groups, onOpen }) {
  return (
    <section aria-label="Earlier videos" className="archive-gallery">
      {groups.map(([lead, ...support]) => (
        <div className="archive-group" key={lead.url}>
          <div className="archive-lead">
            <VideoPlayer work={lead} onOpen={onOpen} />
          </div>
          <div
            className="archive-support"
            data-count={support.length}
          >
            {support.map((work) => (
              <VideoPlayer key={work.url} work={work} onOpen={onOpen} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
