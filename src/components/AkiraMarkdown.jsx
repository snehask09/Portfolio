import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";

const ALLOWED_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

function getSafeMarkdownHref(rawHref) {
  if (typeof rawHref !== "string") return null;
  const trimmed = rawHref.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

function normalizeNonCodeSegment(segment) {
  return segment
    .replace(/\r\n/g, "\n")
    .replace(/\\r\\n|\\n/g, "\n")
    .replace(/^[ \t]*\\([-*+])[ \t]+/gm, "$1 ")
    .replace(/^[ \t]*(\d+)\\\.[ \t]+/gm, "$1. ")
    .replace(/^[ \t]*\\(#{1,6})[ \t]+/gm, "$1 ")
    .replace(/\\\*\\\*([^*\n]+?)\\\*\\\*/g, "**$1**")
    .replace(/\n{3,}/g, "\n\n");
}

/**
 * Normalizes Gemini/LLM markdown text outside of code blocks/inline code:
 * - Converts literal "\n" sequences into real newlines
 * - Unescapes leading list/heading prefixes like "\- Item", "1\. Step", "\## Title"
 * - Unescapes accidentally escaped bold markers ("\*\*Text\*\*")
 */
function normalizeAkiraMarkdown(rawText) {
  if (typeof rawText !== "string" || !rawText) return "";

  const normalizedLineEndings = rawText.replace(/\r\n/g, "\n");
  const tokenPattern = /(```[\s\S]*?```|`[^`\n]+`)/g;
  const parts = normalizedLineEndings.split(tokenPattern);

  return parts
    .map((part, index) => (index % 2 === 1 ? part : normalizeNonCodeSegment(part)))
    .join("")
    .trim();
}

const markdownComponents = {
  a({ href, children }) {
    const safeHref = getSafeMarkdownHref(href);
    if (!safeHref) {
      return <span>{children}</span>;
    }

    const isMailto = safeHref.startsWith("mailto:");
    return (
      <a
        href={safeHref}
        target={isMailto ? undefined : "_blank"}
        rel={isMailto ? undefined : "noopener noreferrer"}
        className="akira-md-link"
      >
        {children}
      </a>
    );
  },
  code({ className, children }) {
    const isBlock = Boolean(className);
    if (isBlock) {
      return <code className={className}>{children}</code>;
    }
    return <code className="akira-md-inline-code">{children}</code>;
  },
  pre({ children }) {
    return <pre className="akira-md-pre">{children}</pre>;
  },
};

export default function AkiraMarkdown({ content }) {
  const normalized = normalizeAkiraMarkdown(content);

  return (
    <div className="akira-md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkBreaks]}
        urlTransform={(url) => getSafeMarkdownHref(url) || ""}
        components={markdownComponents}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
}
