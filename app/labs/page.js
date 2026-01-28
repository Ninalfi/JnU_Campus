'use client';
import Link from 'next/link';
import { buildings } from '../../data/buildings';

export default function LabsPage() {
    // Flatten all labs with their building info
    const allLabs = buildings.flatMap(building =>
        building.labs.map(lab => ({
            labName: lab,
            buildingName: building.name,
            buildingId: building.id
        }))
    );

    return (
        <div className="page-container">
            <div className="container">
                <h1 className="page-title">All Labs</h1>
                <div className="grid">
                    {allLabs.map((item, index) => (
                        <Link href={`/buildings/${item.buildingId}`} key={index} className="card glass-panel">
                            <div className="card-content">
                                <div className="lab-name">{item.labName}</div>
                                <div className="building-name">{item.buildingName}</div>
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
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }
        .card {
          display: block;
          padding: 25px;
          transition: transform 0.3s ease, border-color 0.3s ease;
          text-decoration: none;
        }
        .card:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
        }
        .lab-name {
          font-size: 1.2rem;
          font-weight: 600;
          color: var(--text-main);
          margin-bottom: 10px;
        }
        .building-name {
          font-size: 0.9rem;
          color: var(--text-muted);
        }
      `}</style>
        </div>
    );
}
