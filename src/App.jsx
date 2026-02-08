export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 via-rose-400 to-red-400">
      <div className="relative bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl px-10 py-14 max-w-xl text-center border border-white/30">
        
        {/* Glow */}
        <div className="absolute -inset-1 rounded-3xl bg-white/30 blur-xl opacity-40"></div>

        {/* Content */}
        <div className="relative">
          <p className="text-sm tracking-widest uppercase text-white/80 mb-4">
            From my heart
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg">
         love you
          </h1>

          <h2 className="mt-2 text-3xl md:text-4xl font-semibold text-white">
          sirji💖
          </h2>

          <p className="mt-6 text-white/90 leading-relaxed text-lg">
            Every smile of yours makes my world brighter.
            <br />
            Every moment with you feels like home.
          </p>

          <div className="mt-8 flex justify-center gap-3 text-2xl">
            <span>💖</span>
            <span>✨</span>
            <span>🌸</span>
            <span>💫</span>
          </div>
        </div>
      </div>
    </div>
  );
}