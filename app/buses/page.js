'use client';
import { buses } from '../../data/buses';

export default function BusesPage() {
    return (
        <div className="page-container">
            <div className="container">
                <h1 className="page-title">Bus Schedule</h1>
                <div className="table-container glass-panel">
                    <table className="bus-table">
                        <thead>
                            <tr>
                                <th>Bus Name</th>
                                <th>Route</th>
                                <th>Time</th>
                                <th>Contact</th>
                            </tr>
                        </thead>
                        <tbody>
                            {buses.map((bus) => (
                                <tr key={bus.id}>
                                    <td className="highlight-text">{bus.name}</td>
                                    <td>{bus.route}</td>
                                    <td>{bus.time}</td>
                                    <td>{bus.contact}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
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
        .table-container {
          overflow-x: auto;
          padding: 20px;
        }
        .bus-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 600px;
        }
        th {
          text-align: left;
          padding: 15px;
          color: var(--text-muted);
          border-bottom: 1px solid var(--border);
          font-weight: 600;
        }
        td {
          padding: 15px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          color: var(--text-main);
        }
        .highlight-text {
          color: var(--primary);
          font-weight: 600;
        }
        tr:last-child td {
          border-bottom: none;
        }
        tr:hover td {
          background: rgba(255,255,255,0.02);
        }
      `}</style>
        </div>
    );
}
