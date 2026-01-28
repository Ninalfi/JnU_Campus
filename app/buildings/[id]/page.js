'use client';
import { use, useState, useEffect } from 'react';
import { buildings } from '../../../data/buildings';
import Link from 'next/link';

export default function BuildingDetails({ params }) {
    // Unwrap params using React.use() or just access it if it's not a promise yet (Next.js 15 changes this, but let's assume standard behavior or handle it)
    // In Next.js 15, params is a Promise. In 14, it's an object. 
    // To be safe and compatible with latest Next.js (which creates-next-app uses), we should await it or use `use`.
    // However, `use` hook is React canary. 
    // Let's try standard async component or client component with unwrapping.
    // Since this is a client component ('use client'), we receive params as a prop.
    // In Next.js 15, params is a Promise.

    const [id, setId] = useState(null);

    useEffect(() => {
        if (params && params.id) {
            setId(parseInt(params.id));
        } else if (params && typeof params.then === 'function') {
            params.then(p => setId(parseInt(p.id)));
        }
    }, [params]);

    if (!id) return <div className="container pt-20">Loading...</div>;

    const building = buildings.find(b => b.id === id);

    if (!building) {
        return (
            <div className="container pt-20">
                <h1>Building not found</h1>
                <Link href="/buildings">Back to Buildings</Link>
            </div>
        );
    }

    return (
        <div className="page-container">
            <div className="container">
                <Link href="/buildings" className="back-link">← Back to Buildings</Link>
                <h1 className="page-title">{building.name}</h1>

                <div className="sections-grid">
                    <div className="section glass-panel">
                        <h2>Departments</h2>
                        <ul>
                            {building.departments.map((dept, index) => (
                                <li key={index}>{dept}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="section glass-panel">
                        <h2>Labs</h2>
                        <ul>
                            {building.labs.map((lab, index) => (
                                <li key={index}>{lab}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="section glass-panel">
                        <h2>Classrooms</h2>
                        <div className="tags">
                            {building.classrooms.map((room, index) => (
                                <span key={index} className="tag">{room}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .page-container {
          padding-top: 120px;
          min-height: 100vh;
          padding-bottom: 50px;
        }
        .pt-20 { padding-top: 120px; }
        .back-link {
          color: var(--text-muted);
          margin-bottom: 20px;
          display: inline-block;
        }
        .back-link:hover { color: var(--primary); }
        .page-title {
          font-size: 3rem;
          margin-bottom: 40px;
          color: var(--primary);
        }
        .sections-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }
        .section {
          padding: 30px;
        }
        .section h2 {
          border-bottom: 1px solid var(--border);
          padding-bottom: 15px;
          margin-bottom: 20px;
          color: var(--text-main);
        }
        ul {
          list-style: none;
        }
        li {
          padding: 10px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          color: var(--text-muted);
        }
        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .tag {
          background: rgba(255,215,0,0.1);
          color: var(--primary);
          padding: 5px 15px;
          border-radius: 15px;
          font-size: 0.9rem;
        }
      `}</style>
        </div>
    );
}
