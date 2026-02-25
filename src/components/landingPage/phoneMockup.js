const PhoneMockup = () => {
  return (
    <div className="relative">
      {/* Main phone */}
      <div className="relative z-10 animate-float">
        <div className="relative bg-card rounded-[2.5rem] p-3 shadow-2xl shadow-black/30 border border-border/30">
          {/* Phone frame */}
          <div className="bg-secondary rounded-[2rem] overflow-hidden w-56 h-[28rem]">
            {/* Status bar */}
            <div className="bg-secondary/80 px-5 py-2 flex justify-between items-center text-xs text-muted-foreground">
              <span>9:41</span>
              <div className="flex gap-1 items-center">
                <div className="w-4 h-2 bg-primary rounded-sm" />
              </div>
            </div>
            
            {/* Chat header */}
            <div className="bg-card px-4 py-3 border-b border-border/30">
              <div className="flex items-center gap-2">
                <span className="text-primary text-lg">←</span>
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary text-sm font-bold">B</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Business Chat</p>
                  <p className="text-xs text-muted-foreground">Online</p>
                </div>
              </div>
            </div>
            
            {/* Chat messages */}
            <div className="p-3 space-y-2 h-72 overflow-hidden">
              {/* Customer Info Card */}
              <div className="bg-primary/10 rounded-xl p-2 border border-primary/20">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 rounded-full bg-primary/30 flex items-center justify-center">
                    <span className="text-primary text-xs">👤</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">Sarah Johnson</p>
                    <p className="text-[10px] text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-start">
                <div className="bg-card rounded-2xl rounded-bl-sm px-3 py-1.5 max-w-[85%]">
                  <p className="text-xs text-foreground">Hi! I'd like to check my order status 📦</p>
                </div>
              </div>

              {/* Order Details Card */}
              <div className="bg-card rounded-xl p-2 border border-border/50">
                <p className="text-[10px] font-semibold text-primary mb-1">Order #12847</p>
                <div className="space-y-0.5 text-[10px] text-muted-foreground">
                  <p>📍 123 Main St, NYC</p>
                  <p>📅 Dec 28, 2025</p>
                  <p className="text-primary font-medium">✓ Shipped - Out for delivery</p>
                </div>
              </div>

              <div className="flex justify-end">
                <div className="bg-primary rounded-2xl rounded-br-sm px-3 py-1.5 max-w-[85%]">
                  <p className="text-xs text-primary-foreground">Your order arrives today! 🎉</p>
                </div>
              </div>
            </div>
            
            {/* Input area */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-card rounded-full px-4 py-2 flex items-center gap-2 border border-border/50">
                <span className="text-muted-foreground text-sm">Type a message...</span>
                <div className="ml-auto w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground text-sm">→</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10 scale-75" />
      </div>

      {/* Floating notification cards */}
      <div className="absolute -top-4 -right-16 animate-float-delayed z-20">
        <div className="bg-card rounded-xl px-4 py-3 shadow-lg border border-border/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 overflow-hidden flex items-center justify-center">
            <span className="text-primary font-bold">A</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">New Message</p>
            <p className="text-xs text-primary">Just now</p>
          </div>
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs">
            +
          </div>
        </div>
      </div>

      {/* Second floating card */}
      <div className="absolute -bottom-8 -left-12 animate-float z-20" style={{ animationDelay: '2s' }}>
        <div className="bg-card rounded-xl px-4 py-3 shadow-lg border border-border/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 overflow-hidden flex items-center justify-center">
            <span className="text-primary font-bold">B</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Quick Reply</p>
            <p className="text-xs text-muted-foreground">Sent instantly</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneMockup;
