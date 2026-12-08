import React from "react";

import VideoPlayerContainer from "./VideoPlayerContainer";

const videoUrls = [
  "Messenger",
  "Monday_clothes",
  "Monday_meatshop",
  "Monday_raccoon",
  "Monday_duck_2",
  "Marathon_ring",
  "Monday_garden",
  "Monday_garden_2",
  "Monday_subway_2",
  "Marathon_switch",
  "Marathon_surprise",
  "Monday_corridor_2",
  "Monday_bus_1",
  "Monday_kid",
  "Marathon_threesteps",
  "Marathon_rock",
];

const imageBaseUrl =
  "https://iverychendotcombucket.s3.us-east-2.amazonaws.com/Videos";

const media = [
  ...videoUrls.map((url) => ({ url })),
  { url: `${imageBaseUrl}/Burden.png`, alt: "Burden" },
  { url: `${imageBaseUrl}/WorkLifeBalance.JPG`, alt: "Work Life Balance" },
];

export default class MainPage extends React.PureComponent {
  render() {
    return <VideoPlayerContainer media={media} />;
  }
}
