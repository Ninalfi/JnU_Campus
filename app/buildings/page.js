'use client';
import Link from 'next/link';
import { buildings } from '../../data/buildings';

export default function BuildingsPage() {
    return (
        <div className="page-container">
            <div className="container">
                <h1 className="page-title">Campus Buildings</h1>
                <div className="grid">
                    {buildings.map((building) => (
                        <Link href={`/buildings/${building.id}`} key={building.id} className="card glass-panel">
                            <div className="card-content">
                                <h2>{building.name}</h2>
                                <p>{building.departments.length} Departments</p>
                                <div className="arrow">→</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .page-container {
          padding-top: 120px;
          min-height: 100vh;
          padding-bottom: 50px;
        }
        .page-title {
          font-size: 2.5rem;
          margin-bottom: 40px;
          color: var(--primary);
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        .card {
          display: block;
          padding: 30px;
          transition: transform 0.3s ease, border-color 0.3s ease;
          text-decoration: none;
          color: var(--text-main);
        }
        .card:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
        }
        .card h2 {
          font-size: 1.5rem;
          margin-bottom: 10px;
        }
        .card p {
          color: var(--text-muted);
        }
        .arrow {
          margin-top: 20px;
          color: var(--primary);
          font-size: 1.2rem;
        }
      `}</style>
        </div>
    );
}
