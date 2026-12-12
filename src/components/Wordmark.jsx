/**
 * The public wordmark. The trailing dot is decorative, and the link label
 * explains where the anchor goes so screen readers do not read "dot".
 */
export default function Wordmark({ className = '', onClick }) {
  return (
    <a
      className={`wordmark ${className}`.trim()}
      href="#top"
      aria-label="Apdow Jr — back to top"
      onClick={onClick}
    >
      apdow jr<span aria-hidden="true">.</span>
    </a>
  );
}
