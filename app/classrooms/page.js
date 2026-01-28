'use client';
import Link from 'next/link';
import { buildings } from '../../data/buildings';

export default function ClassroomsPage() {
    // Flatten all classrooms with their building info
    const allClassrooms = buildings.flatMap(building =>
        building.classrooms.map(room => ({
            roomNumber: room,
            buildingName: building.name,
            buildingId: building.id
        }))
    );

    return (
        <div className="page-container">
            <div className="container">
                <h1 className="page-title">All Classrooms</h1>
                <div className="grid">
                    {allClassrooms.map((item, index) => (
                        <Link href={`/buildings/${item.buildingId}`} key={index} className="card glass-panel">
                            <div className="card-content">
                                <div className="room-number">{item.roomNumber}</div>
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
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
        }
        .card {
          display: block;
          padding: 20px;
          text-align: center;
          transition: transform 0.3s ease, border-color 0.3s ease;
          text-decoration: none;
        }
        .card:hover {
          transform: translateY(-5px);
          border-color: var(--primary);
        }
        .room-number {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 5px;
        }
        .building-name {
          font-size: 0.9rem;
          color: var(--text-muted);
        }
      `}</style>
        </div>
    );
}
