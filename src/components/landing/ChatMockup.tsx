interface ChatMockupProps {
  side: 'left' | 'right';
}

const ChatMockup = ({ side }: ChatMockupProps) => {
  const isLeft = side === 'left';
  
  return (
    <div className={`glass-card p-4 w-72 ${isLeft ? 'floating' : 'floating-delayed'}`}>
      {/* Phone header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-muted-foreground">9:41</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center text-[8px] text-primary-foreground font-bold">
            A
          </div>
          <span className="text-xs text-primary font-medium">New Message</span>
        </div>
        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
          <span className="text-primary text-xs">+</span>
        </div>
      </div>

      {/* Chat header */}
      <div className="flex items-center gap-2 pb-3 border-b border-border/50">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
          B
        </div>
        <div>
          <p className="text-sm font-medium">Business Chat</p>
          <p className="text-xs text-primary">Online</p>
        </div>
      </div>

      {/* Messages */}
      <div className="py-4 space-y-3">
        {/* Customer message */}
        <div className="flex gap-2">
          <div className="w-6 h-6 rounded-full bg-primary/30 flex items-center justify-center text-xs text-primary font-bold">
            S
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium">Sarah Johnson</span>
              <span className="text-[10px] text-muted-foreground">+1 (555) 123-4567</span>
            </div>
            <div className="glass-card px-3 py-2 mt-1 text-sm">
              Hi! I'd like to check my order status 📦
            </div>
          </div>
        </div>

        {/* Order card */}
        <div className="ml-8 glass-card p-3 border-l-2 border-primary">
          <p className="text-xs font-semibold text-primary">Order #12847</p>
          <p className="text-xs text-muted-foreground mt-1">📍 123 Main St, NYC</p>
          <p className="text-xs text-muted-foreground">📅 Dec 28, 2025</p>
          <p className="text-xs text-primary mt-1">✓ Shipped - Out for delivery</p>
        </div>

        {/* Business reply */}
        <div className="ml-8 bg-primary/20 rounded-2xl rounded-bl-sm px-3 py-2 text-sm">
          Your order arrives today! 🎉
        </div>
      </div>

      {/* Quick reply */}
      <div className="flex items-center gap-2 pt-3 border-t border-border/50">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs">
          B
        </div>
        <div>
          <span className="text-xs font-medium">Quick Reply</span>
          <p className="text-[10px] text-muted-foreground">Sent instantly</p>
        </div>
      </div>
    </div>
  );
};

export default ChatMockup;
