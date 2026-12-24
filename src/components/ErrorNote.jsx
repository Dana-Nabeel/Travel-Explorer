/** Inline failure message that says what failed and offers a retry. */
export default function ErrorNote({ what, onRetry, dark = false }) {
  return (
    <div role="alert" className={`flex flex-wrap items-center justify-center gap-3 rounded-2xl px-6 py-5 text-sm ${dark ? "bg-white/5 text-white/70" : "bg-sand text-muted"}`}>
      <span>Couldn't load {what}. Check your connection, then try again.</span>
      {onRetry && (
        <button onClick={onRetry} className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs tracking-[1px] transition-colors ${dark ? "border-white/30 hover:bg-white/10" : "border-brown text-brown hover:bg-brown hover:text-white"}`}>
          Try again
        </button>
      )}
    </div>
  );
}
