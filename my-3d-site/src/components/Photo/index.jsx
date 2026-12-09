import styled from "@emotion/styled";
import React, { useRef, useState } from "react";

import Box from "../Box";

const images = [
  ["ariel.jpeg", true],
  ["scarlet.jpeg", true],
  ["yufan.jpg", true],
  ["mami8.jpg"],
  ["mami9.jpeg"],
  ["cake2.jpg"],
  ["mami7.jpg"],
  ["mami4.jpg"],
  ["nikki.jpeg"],
  //   ["cake1.jpg"],
  ["bolex2.png"],
  // ["bolex3.png"],
  ["bolex4.png"],
  ["mami5.jpg"],
  //   ["mami3.jpg"],
  //   ["mami6.jpg", true],
  //   ["glory1.jpg", true],
  //   ["glory3.jpg", true],
  //   ["glory2.jpg"],

  ["china2.jpg"],
  ["china3.jpg"],
  ["china1.jpg"],
  ["mami2.jpg"],
  ["yearbook1.jpg"],
  ["yearbook2.jpg"],
];

const StyledBox = styled(Box)`
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));

  @media (min-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(500px, 1fr));
  }
`;

const photoBaseUrl = "https://d2skwsfewsc9s1.cloudfront.net/Photography";

export default function Photo() {
  const dialog = useRef(null);
  const [selectedImage, setSelectedImage] = useState(null);

  function openImage(image) {
    setSelectedImage(image);
    dialog.current.showModal();
  }

  return (
    <>
      <StyledBox display="grid" gap="16px" p="16px">
        {images.map(([image, isVertical]) => (
          <Box alignContent="center" key={image} overflow="hidden">
            <button
              aria-label={`Enlarge ${image}`}
              className="featured-photo"
              onClick={() => openImage(image)}
              type="button"
            >
              <img
                alt={image}
                style={{
                  aspectRatio: isVertical ? "9/16" : "16/9",
                  objectFit: "cover",
                }}
                src={`${photoBaseUrl}/${image}`}
              />
            </button>
          </Box>
        ))}
      </StyledBox>
      <dialog
        aria-label={selectedImage || "Photo viewer"}
        className="featured-photo-dialog"
        onClose={() => setSelectedImage(null)}
        ref={dialog}
      >
        <form method="dialog">
          <button aria-label="Close viewer" type="submit">×</button>
        </form>
        {selectedImage && (
          <img alt={selectedImage} src={`${photoBaseUrl}/${selectedImage}`} />
        )}
      </dialog>
    </>
  );
}
