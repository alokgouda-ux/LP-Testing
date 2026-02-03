import { QrCode } from 'lucide-react';

export function ScanPage() {
  return (
    <div className="page scan-page-full">
      <div className="scan-placeholder">
        <QrCode size={120} strokeWidth={2} />
        <h2>Scan QR Code</h2>
        <p>Point your camera at a QR code to earn points</p>
        <button type="button" className="scan-btn">Open camera</button>
      </div>
    </div>
  );
}
