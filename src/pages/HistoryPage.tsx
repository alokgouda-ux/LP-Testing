import { History } from 'lucide-react';

export function HistoryPage() {
  return (
    <div className="page">
      <header className="page-header-simple">
        <h1 className="page-title">History</h1>
      </header>
      <main className="page-content">
        <div className="history-placeholder">
          <History size={64} strokeWidth={2} />
          <p>No history yet</p>
        </div>
      </main>
    </div>
  );
}
