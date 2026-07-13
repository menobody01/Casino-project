// GameNameMarkdownRenderer.jsx

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useMarkdownRenderer } from "./useMarkdownRenderer";

/**
 * GameNameMarkdownRenderer
 * -------------------------
 * This component safely renders markdown text for game names.
 * It supports GitHub Flavored Markdown (via remark-gfm) and preserves
 * table formatting if the markdown text contains table syntax.
 *
 * Props:
 *  - children: The markdown string to render.
 */
const GameNameMarkdownRenderer = ({ children }) => {
  // Get custom renderer components for markdown (e.g., <a>, <strong>, etc.)
  const { components } = useMarkdownRenderer();

  // Detect if the markdown text contains a table structure.
  const containsTable = children?.includes("|") && children?.includes("---");

  // Adjust newline spacing for correct markdown paragraph rendering.
  // If there’s a table, don’t modify newlines to preserve formatting.
  const formattedText = containsTable
    ? children
    : children?.replace(/\n/g, "\n\n");

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {formattedText}
    </ReactMarkdown>
  );
};

export default GameNameMarkdownRenderer;
