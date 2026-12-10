const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        {/* Logo with glow effect */}
        <div className="relative flex items-center gap-2">
          <div className="absolute inset-0 bg-primary/40 blur-xl rounded-full scale-150" />
          <img 
            src={"/assets/img/landing/chatb_logo.png"} 
            alt="ChatB Logo" 
            className="relative h-12 w-auto drop-shadow-[0_0_15px_hsl(var(--primary)/0.6)]" 
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
