const LightningEffects = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Lightning bolts */}
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.6 }}>
        <defs>
          <linearGradient id="lightningGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="30%" stopColor="hsl(var(--primary))" stopOpacity="1" />
            <stop offset="70%" stopColor="hsl(var(--mint-glow))" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Left lightning bolt */}
        <g className="animate-lightning-bolt" style={{ transformOrigin: 'top', animationDelay: '0s' }}>
          <path
            d="M 80 0 L 70 120 L 90 120 L 60 250 L 100 130 L 75 130 L 95 0"
            fill="url(#lightningGradient)"
            filter="url(#glow)"
          />
        </g>
        
        {/* Right lightning bolt */}
        <g className="animate-lightning-bolt" style={{ transformOrigin: 'top', animationDelay: '1.2s' }}>
          <path
            d="M 85% 0 L 83% 100 L 87% 100 L 80% 220 L 88% 110 L 84% 110 L 86% 0"
            fill="url(#lightningGradient)"
            filter="url(#glow)"
            style={{ transform: 'translateX(-50px)' }}
          />
        </g>

        {/* Center small bolt */}
        <g className="animate-lightning-bolt hidden lg:block" style={{ transformOrigin: 'top', animationDelay: '2s' }}>
          <path
            d="M 50% 50 L 48% 120 L 52% 120 L 46% 200 L 53% 125 L 49% 125 L 51% 50"
            fill="url(#lightningGradient)"
            filter="url(#glow)"
            style={{ opacity: 0.5 }}
          />
        </g>
      </svg>

      {/* Electric flash overlays */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent animate-lightning-flash"
        style={{ animationDelay: '0s' }}
      />
      <div 
        className="absolute inset-0 bg-gradient-to-b from-primary/3 via-transparent to-transparent animate-lightning-flash"
        style={{ animationDelay: '1.5s' }}
      />

      {/* Speed streaks */}
      <div className="absolute top-20 left-[10%] hidden md:block">
        <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent animate-speed-line" style={{ animationDelay: '0.2s' }} />
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-speed-line mt-3" style={{ animationDelay: '0.5s' }} />
      </div>
      
      <div className="absolute top-32 right-[15%] hidden md:block">
        <div className="w-28 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-speed-line" style={{ animationDelay: '0.8s' }} />
        <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-speed-line mt-2" style={{ animationDelay: '1.1s' }} />
      </div>

      {/* Electric spark points */}
      <div className="absolute top-1/4 left-[20%] hidden lg:block">
        <div className="relative">
          <div className="w-2 h-2 rounded-full bg-primary animate-electric-pulse" />
          <div className="absolute inset-0 w-2 h-2 rounded-full bg-mint-glow animate-electric-pulse" style={{ animationDelay: '0.2s' }} />
        </div>
      </div>
      
      <div className="absolute top-1/3 right-[25%] hidden lg:block">
        <div className="relative">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-electric-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-mint-glow animate-electric-pulse" style={{ animationDelay: '0.7s' }} />
        </div>
      </div>

      <div className="absolute bottom-1/3 left-[30%] hidden lg:block">
        <div className="relative">
          <div className="w-2 h-2 rounded-full bg-primary animate-electric-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      {/* Diagonal speed lines */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden hidden md:block" style={{ opacity: 0.15 }}>
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent rotate-[25deg] animate-speed-line"
          style={{ top: '20%', left: '-50%', animationDuration: '2s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent rotate-[25deg] animate-speed-line"
          style={{ top: '60%', left: '-50%', animationDuration: '2.5s', animationDelay: '0.8s' }}
        />
        <div 
          className="absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent rotate-[-20deg] animate-speed-line"
          style={{ top: '40%', left: '-50%', animationDuration: '2.2s', animationDelay: '1.5s' }}
        />
      </div>
    </div>
  );
};

export default LightningEffects;
