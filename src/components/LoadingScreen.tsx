import Nav from "./Nav";

// Shown while Sanity content is loading, so visitors never see the
// hardcoded fallback copy flash before the real content replaces it.
export default function LoadingScreen() {
  return (
    <div role="status" aria-live="polite">
      <Nav />
      <div className="min-h-screen flex items-center justify-center pt-20">
        <p className="font-display text-3xl tracking-wide animate-pulse">loading…</p>
      </div>
      <span className="sr-only">Loading portfolio content</span>
    </div>
  );
}
