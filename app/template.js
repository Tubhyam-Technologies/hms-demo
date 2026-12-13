// Runs on every page change: the new page rises into place.
export default function Template({ children }) {
  return <div className="animate-page">{children}</div>;
}
