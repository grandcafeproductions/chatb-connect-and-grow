const SpeedConnectAnimations = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Speed lines */}
      <div className="absolute top-1/4 left-0 right-0">
        {[0, 1, 2].map((i) => (
          <div
            key={`speed-${i}`}
            className="absolute h-[2px] w-20 bg-gradient-to-r from-transparent via-primary to-transparent animate-speed-line"
            style={{
              top: `${i * 30}px`,
              animationDelay: `${i * 0.3}s`,
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      {/* Connection pulse rings */}
      <div className="absolute top-1/3 left-1/4 hidden md:block">
        <div className="relative">
          <div className="w-4 h-4 rounded-full bg-primary/60 animate-connection-dot" />
          <div className="absolute inset-0 w-4 h-4 rounded-full border-2 border-primary/40 animate-pulse-ring" />
          <div 
            className="absolute inset-0 w-4 h-4 rounded-full border-2 border-primary/30 animate-pulse-ring"
            style={{ animationDelay: '0.5s' }}
          />
        </div>
      </div>

      {/* Data flow particles */}
      <div className="absolute bottom-1/3 right-1/4 hidden md:block">
        {[0, 1, 2].map((i) => (
          <div
            key={`data-${i}`}
            className="absolute w-2 h-2 rounded-full bg-primary/50 animate-data-flow"
            style={{
              left: `${i * 15}px`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full hidden lg:block" style={{ opacity: 0.15 }}>
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 0 300 Q 200 250 400 300 T 800 280"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="1.5"
          className="animate-draw-swirl"
          style={{ strokeDasharray: 1000, animationDuration: '3s' }}
        />
        <path
          d="M 100 500 Q 300 450 500 500 T 900 480"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="1.5"
          className="animate-draw-swirl"
          style={{ strokeDasharray: 1000, animationDuration: '3.5s', animationDelay: '0.5s' }}
        />
      </svg>

      {/* Floating connection nodes */}
      <div className="absolute top-1/2 left-10 hidden lg:flex flex-col gap-8">
        {[0, 1, 2].map((i) => (
          <div
            key={`node-left-${i}`}
            className="w-3 h-3 rounded-full bg-primary/40 animate-connection-dot"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}
      </div>

      <div className="absolute top-1/2 right-10 hidden lg:flex flex-col gap-8">
        {[0, 1, 2].map((i) => (
          <div
            key={`node-right-${i}`}
            className="w-3 h-3 rounded-full bg-primary/40 animate-connection-dot"
            style={{ animationDelay: `${i * 0.3 + 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
};

export default SpeedConnectAnimations;
