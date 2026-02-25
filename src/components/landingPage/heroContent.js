const HeroContent = () => {
  return (
    <div className="text-center space-y-4 max-w-2xl">
      {/* Tagline */}
      <p 
        className="text-primary text-base md:text-lg font-medium opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
      >
        Connect instantly with any business
      </p>

      {/* Main headline */}
      <h1 
        className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
      >
        Chat with{" "}
        <span className="font-script text-primary text-5xl md:text-7xl lg:text-8xl">
          Business
        </span>{" "}
        <br />
        the{" "}
        <span className="font-script text-primary text-5xl md:text-7xl lg:text-8xl">
          smart
        </span>{" "}
        way
      </h1>

      {/* Subheadline */}
      <p 
        className="text-muted-foreground text-sm md:text-xl max-w-md mx-auto opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}
      >
        One app to connect with all your favorite businesses. Get support, make orders, and stay updated.
      </p>

      {/* Mobile Chat Interface */}
      <div 
        className="md:hidden pt-4 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
      >
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-3 border border-border/30 max-w-xs mx-auto">
          {/* Customer Info */}
          <div className="bg-primary/10 rounded-xl p-2 border border-primary/20 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center">
                <span className="text-primary text-sm">👤</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Sarah Johnson</p>
                <p className="text-xs text-muted-foreground">+1 (555) 123-4567</p>
              </div>
            </div>
          </div>

          {/* Chat Message */}
          <div className="flex justify-start mb-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '1s', animationFillMode: 'forwards' }}>
            <div className="bg-card rounded-2xl rounded-bl-sm px-3 py-2 max-w-[85%] border border-border/50">
              <p className="text-sm text-foreground">Hi! I'd like to check my order status 📦</p>
            </div>
          </div>

          {/* Order Details */}
          <div className="bg-card rounded-xl p-2 border border-border/50 mb-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.2s', animationFillMode: 'forwards' }}>
            <p className="text-xs font-semibold text-primary mb-1">Order #12847</p>
            <div className="space-y-0.5 text-xs text-muted-foreground">
              <p>📍 123 Main St, NYC</p>
              <p>📅 Dec 28, 2025</p>
              <p className="text-primary font-medium">✓ Out for delivery</p>
            </div>
          </div>

          {/* Typing indicator */}
          <div className="flex justify-end mb-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.4s', animationFillMode: 'forwards' }}>
            <div className="bg-primary/20 rounded-2xl px-4 py-2 flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-typing" style={{ animationDelay: '0s' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-typing" style={{ animationDelay: '0.2s' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-typing" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>

          {/* Response */}
          <div className="flex justify-end opacity-0 animate-fade-in-up" style={{ animationDelay: '1.8s', animationFillMode: 'forwards' }}>
            <div className="bg-primary rounded-2xl rounded-br-sm px-3 py-2 max-w-[85%]">
              <p className="text-sm text-primary-foreground">Your order arrives today! 🎉</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social proof */}
      <div 
        className="pt-4 flex items-center justify-center gap-4 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '1s', animationFillMode: 'forwards' }}
      >
        <div className="flex -space-x-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-full bg-primary/30 border-2 border-background flex items-center justify-center text-xs text-primary font-bold"
            >
              {String.fromCharCode(64 + i)}
            </div>
          ))}
        </div>
        <p className="text-muted-foreground text-sm">
          <span className="text-foreground font-semibold">10k+</span> businesses connected
        </p>
      </div>
    </div>
  );
};

export default HeroContent;
