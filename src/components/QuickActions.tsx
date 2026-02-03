import { Building2, MessageCircle } from 'lucide-react';
import './QuickActions.css';

const actions = [
  { id: 'bank', label: 'Bank', icon: Building2, href: '#bank' },
  { id: 'complaints', label: 'My complaints', icon: MessageCircle, href: '#complaints' },
];

export function QuickActions() {
  return (
    <section className="quick-actions">
      {actions.map(({ id, label, icon: Icon, href }) => (
        <a key={id} href={href} className="quick-actions__card">
          <Icon size={28} strokeWidth={2} className="quick-actions__icon" />
          <span className="quick-actions__label">{label}</span>
        </a>
      ))}
    </section>
  );
}
