import styled from "@emotion/styled";
import React from "react";

import images from "../../imageImports";

import Box from "../Box";
import Text from "../Text";

const StyledImageBox = styled(Box)`
  min-height: 30vh;
  border-bottom: 1px solid black;

  @media (min-width: 768px) {
    min-height: 92vh;
    border-bottom: 0;
    border-right: 1px solid black;
  }
`;

const StyledAbout = styled(Box)`
  display: grid;

  @media (min-width: 768px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
`;

const StyledSection = styled(Box)`
  min-width: 0;
  padding: 20px clamp(16px, 3vw, 44px);
  border-bottom: 1px solid black;
`;

const introduction = [
  ["I’m Ivery, a software engineer and 3D artist."],
  [
    "I like to play with fabrics, textures, patterns, the human figure, and interior spaces across photography, sketching, and Blender.",
  ],
  [
    "My inspiration comes from real life. I think there’s nothing more beautiful than the ordinary.",
  ],
];

const education = [
  ["B.A Computer Science @ Brown University (2024)"],
  ["B.F.A Film/Animation/Video @ Rhode Island School of Design (2024)"],
];

const work = [
  ["Simulation @ Tesla"],
  ["Research Engineer @ Brown HCI"],
  ["Technical Director Intern @ Pixar"],
  ["VR Software Engineering Intern @ Bayer"],
  ["AR Developer @ NASA"],
];

const skills = [
  [
    "C#, C++, Python, OpenCV, JavaScript, Scala, Three.js, React, HTML, CSS, Git, WebGL, GLSL, SQL, AFrame, Qt, Linux",
  ],
  [
    " Figma, Unity, Blender, Maya, Houdini, Nuke, Katana, Substance Painter, Adobe Suite (PR, AE, PS, AI, AU), Arduino",
  ],
];

const config = [
  ["01 — INTRODUCTION", "introduction", introduction],
  ["02 — EDUCATION", "education", education],
  ["03 — WORK", "work", work],
  ["04 — SKILLS", "skills", skills],
];

export default function About() {
  return (
    <StyledAbout>
      <StyledImageBox position="relative">
        <img
          alt="Ivery's profile pic"
          src={images["ivery"]}
          style={{
            height: "100%",
            left: 0,
            objectFit: "cover",
            position: "absolute",
            top: 0,
            width: "100%",
          }}
        />
      </StyledImageBox>
      <Box minWidth={0}>
        {config.map(([title, type, data]) => (
          <StyledSection as="section" aria-labelledby={type} key={type}>
            <Text
              as="h2"
              id={type}
              fontSize={19}
              fontWeight={600}
              mb="12px"
              mt={0}
              textAlign="left"
            >
              {title}
            </Text>
            <Box display="grid" gap={8} maxWidth="62ch">
              {data.map(([line]) => (
                <Text
                  as="p"
                  fontSize={16}
                  fontWeight={400}
                  key={line}
                  lineHeight={1.55}
                  m={0}
                  textAlign="left"
                >
                  {line.trimStart()}
                </Text>
              ))}
            </Box>
          </StyledSection>
        ))}
      </Box>
      {/*
        <img
          src={images["smiley_balloon"]}
          alt={"smiley balloon"}
          style={{
            justifySelf: "center",
            borderRadius: "inherit",
            height: "auto",
            maxWidth: "80%",
            padding: "7px",
            transition: "filter 0.3s ease-out",
          }}
        />
      */}
    </StyledAbout>
  );
}
