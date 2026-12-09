import React, { useRef, useState } from "react";

import VideoPlayerContainer from "./VideoPlayerContainer";
import "./Main.css";

const archiveBaseUrl = "https://d2skwsfewsc9s1.cloudfront.net/Videos";
const archiveGroups = [
  [
    ["Messenger", "Messenger", "i3qxz_B8CB0"],
    ["Monday_clothes", "Laundry"],
    ["Monday_meatshop", "Meat shop"],
  ],
  [
    ["Monday_duck_2", "Rubber duck"],
    ["Marathon_ring", "Girl on the staircase"],
    ["Monday_garden", "Garden"],
  ],
].map((group) =>
  group.map(([filename, title, youtubeId]) => ({
    title,
    youtubeId,
    url: `${archiveBaseUrl}/${filename}.mp4`,
    video: true,
  }))
);

const featuredBaseUrl =
  "https://iverychendotcombucket.s3.us-east-2.amazonaws.com/Videos";

const openingWorks = [
  {
    url: `${featuredBaseUrl}/Burden.png`,
    title: "Burden",
    year: 2026,
    width: 2048,
    height: 1536,
  },
  {
    url: `${featuredBaseUrl}/Flying.MP4`,
    title: "Flying",
    year: 2025,
    video: true,
    width: 796,
    height: 960,
  },
];

const secondRowWorks = [
  {
    url: `${featuredBaseUrl}/Couch-cropped.mp4`,
    title: "Blender experiment",
    year: 2026,
    video: true,
    width: 1680,
    height: 1652,
  },
  {
    url: `${featuredBaseUrl}/WorkLifeBalance.PNG`,
    title: "Work Life Balance",
    year: 2026,
    width: 1126,
    height: 844,
  },
];

const additionalWorks = [
  {
    url: `${featuredBaseUrl}/Beach-square.png`,
    title: "Beach house",
    year: 2026,
    width: 1080,
    height: 1080,
  },
  {
    url: `${featuredBaseUrl}/Corridor.MP4`,
    title: "Untitled",
    year: 2025,
    video: true,
    width: 720,
    height: 1280,
  },
];

const vimeoWorks = [
  {
    url: "https://vimeo.com/507393886",
    title: "Walking Man",
    thumbnail: "https://i.vimeocdn.com/video/1050178529-6f9d90fb5b89b7da9aa797205f621db4e62e184842c262530dc33e14e1d28d4b-d_960?region=us",
  },
  {
    url: "https://vimeo.com/507346535",
    title: "Talking to Myself",
    thumbnail: "https://i.vimeocdn.com/video/1050086771-ca3d47234e772cff06a8acaa50a12979a78c53595b94e428ba1c0d0a741bc370-d_960?region=us",
  },
];

function FeaturedWork({ work, onOpen }) {
  return (
    <figure className="featured-figure">
      <button
        aria-label={`Enlarge ${work.title}`}
        className="featured-photo"
        onClick={() => onOpen(work)}
        type="button"
      >
        {work.video ? (
          <video
            autoPlay
            height={work.height}
            loop
            muted
            playsInline
            src={work.url}
            width={work.width}
          />
        ) : (
          <img alt={work.title} height={work.height} src={work.url} width={work.width} />
        )}
      </button>
      <figcaption>
        <cite>{work.title}</cite>
        {work.year && `, ${work.year}`}
      </figcaption>
    </figure>
  );
}

export default function MainPage() {
  const dialog = useRef(null);
  const [selectedWork, setSelectedWork] = useState(null);

  function openWork(work) {
    setSelectedWork(work);
    dialog.current.showModal();
  }

  return (
    <>
      <section aria-label="Featured work">
        <div className="featured-photos">
          {openingWorks.map((work) => (
            <FeaturedWork key={work.url} work={work} onOpen={openWork} />
          ))}
        </div>
        <div className="featured-photos featured-second-row">
          {secondRowWorks.map((work) => (
            <FeaturedWork key={work.url} work={work} onOpen={openWork} />
          ))}
        </div>
      </section>
      <section aria-label="Additional work" className="featured-photos additional-works">
        {additionalWorks.map((work) => (
          <FeaturedWork key={work.url} work={work} onOpen={openWork} />
        ))}
      </section>
      <VideoPlayerContainer groups={archiveGroups} onOpen={openWork} />
      <section aria-label="Films on Vimeo" className="featured-photos vimeo-works">
        {vimeoWorks.map((work) => (
          <figure className="featured-figure" key={work.url}>
            <a
              aria-label={`Watch ${work.title} on Vimeo (opens in a new tab)`}
              className="featured-photo vimeo-tile"
              href={work.url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <img alt="" loading="lazy" src={work.thumbnail} />
            </a>
            <figcaption><cite>{work.title}</cite>, 2021</figcaption>
          </figure>
        ))}
      </section>
      <dialog
        aria-label={selectedWork?.title || "Featured work"}
        className="featured-photo-dialog"
        onClose={() => setSelectedWork(null)}
        ref={dialog}
      >
        <form method="dialog">
          <button aria-label="Close viewer" type="submit">×</button>
        </form>
        {selectedWork?.youtubeId ? (
          <div className="gallery-youtube">
            <iframe
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              src={`https://www.youtube-nocookie.com/embed/${selectedWork.youtubeId}?autoplay=1`}
              title={`${selectedWork.title} on YouTube`}
            />
            <a
              href={`https://www.youtube.com/watch?v=${selectedWork.youtubeId}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open in YouTube
            </a>
          </div>
        ) : selectedWork?.video ? (
          <video
            aria-label={selectedWork.title}
            autoPlay
            controls
            playsInline
            src={selectedWork.url}
          />
        ) : (
          selectedWork && <img alt={selectedWork.title} src={selectedWork.url} />
        )}
      </dialog>
    </>
  );
}
