const BuildDeploy = () => {
  return (
    <section className="py-12 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Build or deploy website
            </h2>
            <p className="text-muted-foreground">
              Connect your repository and deploy with zero configuration. ChatB watches your branches and automatically builds and deploys on every push. Rollback instantly if anything goes wrong.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-primary/10 blur-3xl" />

            <div className="glass-card p-5 w-full max-w-lg mx-auto floating">
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-500/70" />
                  <span className="h-2 w-2 rounded-full bg-yellow-500/70" />
                  <span className="h-2 w-2 rounded-full bg-green-500/70" />
                </div>
                <span className="text-xs text-muted-foreground">deploy.chatb.io</span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4">
                {[
                  { label: "Sites", value: "24", delta: "+3" },
                  { label: "Visitors", value: "12,840", delta: "+18%" },
                  { label: "Deploys", value: "156", delta: "+12" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-muted/40 p-3">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                      {stat.label}
                    </p>
                    <p className="text-lg font-semibold mt-1">{stat.value}</p>
                    <p className="text-[10px] text-primary mt-1">{stat.delta}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-muted/30 p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-medium">Traffic overview</p>
                  <p className="text-[10px] text-muted-foreground">Last 7 days</p>
                </div>
                <div className="flex items-end gap-2 h-24">
                  {[6, 10, 8, 14, 12, 18, 9, 16, 12].map((value, index) => (
                    <div
                      key={`${value}-${index}`}
                      className="w-4 rounded-md bg-primary/30"
                      style={{ height: `${value * 4}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card p-3 w-44 absolute -bottom-6 -right-2 floating-delayed">
              <p className="text-xs font-semibold mb-2">Recent deploys</p>
              <div className="space-y-2 text-[10px] text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>marketing-site</span>
                  <span className="text-primary">live</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>docs-portal</span>
                  <span>just now</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>blog-redesign</span>
                  <span>1h ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuildDeploy;
