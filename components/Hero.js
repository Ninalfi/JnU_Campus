'use client';
export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <h1 className="title animate-fade-in">
          Welcome to <br />
          <span className="text-gradient">Jagannath University</span>
        </h1>
        <p className="subtitle animate-fade-in">
          Navigate your campus with ease. Find classrooms, labs, and bus schedules in one place.
        </p>
        <div className="cta-group animate-fade-in">
          <a href="/classrooms" className="btn btn-primary">Find Classrooms</a>
          <a href="/labs" className="btn btn-secondary">Find Labs</a>
        </div>
      </div>

      <div className="hero-background">
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
      </div>

      <style jsx>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
          padding-top: var(--header-height);
        }
        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          width: 100%;
        }
        .title {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 20px;
        }
        .subtitle {
          font-size: 1.2rem;
          color: var(--text-muted);
          max-width: 600px;
          margin: 0 auto 40px;
        }
        .cta-group {
          display: flex;
          gap: 20px;
          justify-content: center;
        }
        .btn {
          padding: 12px 30px;
          border-radius: 30px;
          font-weight: 600;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
        }
        .btn-primary {
          background: var(--primary);
          color: #000;
        }
        .btn-secondary {
          background: rgba(255,255,255,0.1);
          color: var(--text-main);
          border: 1px solid rgba(255,255,255,0.2);
        }
        
        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }
        .glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.4;
        }
        .glow-1 {
          width: 500px;
          height: 500px;
          background: var(--primary);
          top: -100px;
          left: -100px;
        }
        .glow-2 {
          width: 400px;
          height: 400px;
          background: purple;
          bottom: -50px;
          right: -50px;
        }
      `}</style>
    </section>
  );
}
