import Link from "next/link";

// Tiny inline formatter for content strings:
//   **Bold text**        → <strong> (used for the app's exact button / menu names)
//   [link text](/path/)  → link (internal paths use Next.js <Link>)
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

export function Md({ children }) {
  if (typeof children !== "string") return children ?? null;
  const parts = children.split(TOKEN).filter((p) => p !== "");
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) {
      const [, text, href] = m;
      return href.startsWith("/") ? (
        <Link key={i} href={href} className="link">{text}</Link>
      ) : (
        <a key={i} href={href} className="link" target="_blank" rel="noopener noreferrer">{text}</a>
      );
    }
    return p;
  });
}

// Plain text version (for search and meta descriptions)
export function plain(s) {
  return String(s).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}
