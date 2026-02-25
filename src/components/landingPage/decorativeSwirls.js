const DecorativeSwirls = () => {
  return (
    <>
      {/* Top left swirl */}
      <svg
        className="absolute top-0 left-0 w-80 h-80 opacity-60"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20 20 Q 60 10, 80 50 T 120 80 T 100 140 T 60 100"
          stroke="hsl(var(--swirl-color))"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          className="animate-draw-swirl"
          style={{ strokeDasharray: 1000, strokeDashoffset: 1000 }}
        />
      </svg>

      {/* Bottom left swirl */}
      <svg
        className="absolute bottom-10 left-0 w-64 h-64 opacity-50"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M30 180 Q 50 140, 40 100 T 80 60"
          stroke="hsl(var(--swirl-color))"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          className="animate-draw-swirl"
          style={{ strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '0.5s' }}
        />
      </svg>

      {/* Top right swirl */}
      <svg
        className="absolute top-20 right-0 w-72 h-72 opacity-50"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M180 30 Q 160 60, 170 100 T 140 140 T 100 160"
          stroke="hsl(var(--swirl-color))"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          className="animate-draw-swirl"
          style={{ strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '0.3s' }}
        />
      </svg>

      {/* Bottom right swirl */}
      <svg
        className="absolute bottom-20 right-10 w-96 h-96 opacity-40"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M200 200 Q 160 180, 140 150 T 100 100 T 120 50 T 180 30"
          stroke="hsl(var(--swirl-color))"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          className="animate-draw-swirl"
          style={{ strokeDasharray: 1000, strokeDashoffset: 1000, animationDelay: '0.7s' }}
        />
      </svg>
    </>
  );
};

export default DecorativeSwirls;
