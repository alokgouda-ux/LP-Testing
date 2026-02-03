import { AlertTriangle, ChevronRight } from 'lucide-react';
import './KYCBanner.css';

export function KYCBanner() {
  return (
    <a href="#kyc" className="kyc-banner">
      <AlertTriangle size={20} strokeWidth={2} />
      <span className="kyc-banner__text">Complete your KYC</span>
      <ChevronRight size={20} strokeWidth={2} />
    </a>
  );
}
