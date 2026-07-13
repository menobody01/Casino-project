import React, { useRef } from "react";
import { useGames } from "../../features/games/useGames";

const HTMLGameFrame = () => {
  const iframeRef = useRef(null);
  const { gameSession } = useGames();

  const srcDocContent = gameSession?.SessionHTML
    ? `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            html, body {
              height: 100%;
              margin: 0;
              padding: 0;
              overflow: hidden;
            }
          </style>
        </head>
        <body>
          ${gameSession.SessionHTML}
        </body>
      </html>
    `
    : "";

  return (
    <iframe
      srcDoc={srcDocContent}
      style={{
        width: "100dvh",
        height: "100dvh",
        border: "none",
        margin: 0,
        padding: 0,
        zIndex: 1000,
      }}
      ref={iframeRef}
      title="Game Content"
    />
  );
};

export default HTMLGameFrame;
