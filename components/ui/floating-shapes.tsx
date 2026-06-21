'use client'

export function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Large orbiting ring */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2">
        <div className="w-[500px] h-[500px] rounded-full border border-primary/8 animate-orbit" />
      </div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2">
        <div className="w-[380px] h-[380px] rounded-full border border-secondary/8 animate-orbit-reverse" />
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute top-[15%] right-[12%] animate-float">
        <div className="w-16 h-16 rounded-2xl border border-primary/20 bg-primary/5 rotate-12 backdrop-blur-sm" />
      </div>
      <div className="absolute top-[30%] left-[8%] animate-float-delayed">
        <div className="w-12 h-12 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-sm" />
      </div>
      <div className="absolute bottom-[25%] right-[18%] animate-float" style={{ animationDelay: '3s' }}>
        <div className="w-20 h-20 rounded-2xl border border-secondary/15 bg-secondary/5 -rotate-6 backdrop-blur-sm" />
      </div>
      <div className="absolute top-[55%] left-[15%] animate-float-delayed">
        <div className="w-10 h-10 rounded-lg border border-primary/15 bg-primary/5 rotate-45 backdrop-blur-sm" />
      </div>

      {/* Glowing orbs */}
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/6 blur-[100px] animate-pulse-glow" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary/5 blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-accent/4 blur-[80px] animate-pulse-glow" style={{ animationDelay: '4s' }} />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid opacity-40" />
    </div>
  )
}
