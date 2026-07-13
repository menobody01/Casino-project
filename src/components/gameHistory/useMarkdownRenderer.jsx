// useMarkdownRenderer.jsx
import React from "react";
import { useTheme, Box } from "@mui/material";
import { Link } from "react-router-dom";

/**
 * Custom hook for Markdown rendering with highlighted quoted text
 * @returns {Object} components - ReactMarkdown custom components
 */
export const useMarkdownRenderer = () => {
  const theme = useTheme();

  /**
   * Highlights any quoted text within a string.
   * Matches both single ('...') and double ("...") quotes.
   */
  const highlightQuotedText = (text) => {
    if (!text) return text;

    // Non-greedy regex to find all quoted segments
    const regex = /("[^"]*"|'[^']*')/g;
    const parts = text.split(regex);

    return parts.map((part, index) => {
      // If this part is inside quotes, color it using theme
      if (
        (part.startsWith('"') && part.endsWith('"')) ||
        (part.startsWith("'") && part.endsWith("'"))
      ) {
        return (
          <Box
            component="span"
            key={index}
            sx={{ color: theme.palette.primary.dark }}
          >
            {part}
          </Box>
        );
      }
      return part;
    });
  };

  // Custom markdown renderers
  const components = {
    // Paragraphs
    p: ({ children }) => (
      <p>{children ? highlightQuotedText(String(children)) : null}</p>
    ),

    // Headings (h1–h6)
    h1: ({ children }) => (
      <h1>{children ? highlightQuotedText(String(children)) : null}</h1>
    ),
    h2: ({ children }) => (
      <h2>{children ? highlightQuotedText(String(children)) : null}</h2>
    ),
    h3: ({ children }) => (
      <h3>{children ? highlightQuotedText(String(children)) : null}</h3>
    ),
    h4: ({ children }) => (
      <h4>{children ? highlightQuotedText(String(children)) : null}</h4>
    ),
    h5: ({ children }) => (
      <h5>{children ? highlightQuotedText(String(children)) : null}</h5>
    ),
    h6: ({ children }) => (
      <h6>{children ? highlightQuotedText(String(children)) : null}</h6>
    ),

    // Italic and bold
    em: ({ children }) => (
      <em>{children ? highlightQuotedText(String(children)) : null}</em>
    ),
    strong: ({ children }) => (
      <strong>{children ? highlightQuotedText(String(children)) : null}</strong>
    ),

    // Inline code
    code: ({ children }) => (
      <code>{children ? highlightQuotedText(String(children)) : null}</code>
    ),

    // Links
    a: ({ children, href }) => (
      <Link to={href || ""}>
        {children ? highlightQuotedText(String(children)) : null}
      </Link>
    ),

    // List items
    li: ({ children }) => (
      <li>{children ? highlightQuotedText(String(children)) : null}</li>
    ),

    // Table structure
    table: ({ children }) => (
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        {children}
      </table>
    ),
    thead: ({ children }) => <thead>{children}</thead>,
    tbody: ({ children }) => <tbody>{children}</tbody>,
    tr: ({ children }) => <tr>{children}</tr>,
    th: ({ children }) => (
      <th
        style={{
          border: "1px solid #ddd",
          padding: "8px",
          textAlign: "left",
        }}
      >
        {children ? highlightQuotedText(String(children)) : null}
      </th>
    ),
    td: ({ children }) => (
      <td style={{ border: "1px solid #ddd", padding: "8px" }}>
        {children ? highlightQuotedText(String(children)) : null}
      </td>
    ),
  };

  return { components, highlightQuotedText };
};
