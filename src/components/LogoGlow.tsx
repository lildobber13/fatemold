export const LogoGlow = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
      <style>{`
        @keyframes glow-breathe {
          0%, 100% { 
            opacity: 0.7;
            filter: blur(25px);
          }
          50% { 
            opacity: 0.9;
            filter: blur(30px);
          }
        }
      `}</style>
      
      {/* Main edge glow - follows logo shape */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: '105%',
          height: '120%',
          background: `
            radial-gradient(ellipse 100% 100% at 50% 50%, 
              transparent 40%,
              hsl(28, 100%, 50%, 0.5) 60%,
              hsl(25, 95%, 45%, 0.3) 75%,
              transparent 90%
            )
          `,
          filter: 'blur(20px)',
          animation: 'glow-breathe 4s ease-in-out infinite',
        }}
      />
      
      {/* Subtle inner warmth */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: '90%',
          height: '90%',
          background: 'radial-gradient(ellipse, hsl(30, 100%, 55%, 0.15) 0%, transparent 60%)',
          filter: 'blur(15px)',
        }}
      />
    </div>
  );
};
