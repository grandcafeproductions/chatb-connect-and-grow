const DataTransferEffect = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Curved lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
        {/* Left side curves */}
        <path
          d="M 0 200 Q 200 300 300 400"
          fill="none"
          stroke="hsl(168 70% 50% / 0.2)"
          strokeWidth="2"
          className="animate-pulse"
        />
        <path
          d="M 0 400 Q 150 350 250 500"
          fill="none"
          stroke="hsl(168 70% 50% / 0.15)"
          strokeWidth="1.5"
        />
        <path
          d="M 0 600 Q 100 500 200 450"
          fill="none"
          stroke="hsl(168 70% 50% / 0.2)"
          strokeWidth="2"
        />
        
        {/* Right side curves */}
        <path
          d="M 1200 200 Q 1000 300 900 400"
          fill="none"
          stroke="hsl(168 70% 50% / 0.2)"
          strokeWidth="2"
          className="animate-pulse"
        />
        <path
          d="M 1200 400 Q 1050 350 950 500"
          fill="none"
          stroke="hsl(168 70% 50% / 0.15)"
          strokeWidth="1.5"
        />
        <path
          d="M 1200 600 Q 1100 500 1000 450"
          fill="none"
          stroke="hsl(168 70% 50% / 0.2)"
          strokeWidth="2"
        />
      </svg>

      {/* Moving particles along paths */}
      <div className="absolute top-1/4 left-0 w-2 h-2 rounded-full bg-primary animate-data-stream" style={{ animationDelay: '0s' }} />
      <div className="absolute top-1/3 left-0 w-1.5 h-1.5 rounded-full bg-primary/80 animate-data-stream" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-1/2 left-0 w-2 h-2 rounded-full bg-primary animate-data-stream" style={{ animationDelay: '1s' }} />
      <div className="absolute top-2/3 left-0 w-1 h-1 rounded-full bg-primary/60 animate-data-stream" style={{ animationDelay: '1.5s' }} />
      
      <div className="absolute top-1/4 right-0 w-2 h-2 rounded-full bg-primary animate-data-stream" style={{ animationDelay: '0.3s', animationDirection: 'reverse' }} />
      <div className="absolute top-1/3 right-0 w-1.5 h-1.5 rounded-full bg-primary/80 animate-data-stream" style={{ animationDelay: '0.8s', animationDirection: 'reverse' }} />
      <div className="absolute top-1/2 right-0 w-2 h-2 rounded-full bg-primary animate-data-stream" style={{ animationDelay: '1.3s', animationDirection: 'reverse' }} />

      {/* Corner decorative curves */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-primary/20 rounded-tl-[100px]" />
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-primary/20 rounded-tr-[100px]" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-primary/20 rounded-bl-[100px]" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-primary/20 rounded-br-[100px]" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
    </div>
  );
};

export default DataTransferEffect;
