
import {
  Home,
  BookOpen,
  CircuitBoard,
  Factory,
  Activity,
  Cpu,
  ChevronRight,
} from 'lucide-react';

import './Sidebar.css';

export type PageId =
  | 'home'
  | 'learn'
  | 'editor'
  | 'simulator'
  | 'monitoring';

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const navigation = [
  { id: 'home', label: 'Início', icon: Home },
  { id: 'learn', label: 'Aprenda', icon: BookOpen },
  { id: 'editor', label: 'Monte seu circuito', icon: CircuitBoard },
  { id: 'simulator', label: 'Simule', icon: Factory },
  { id: 'monitoring', label: 'Monitoramento', icon: Activity },
] as const;

export function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Cpu size={25} />
        </div>

        <div className="brand-info">
          <h2>ESP32 LAB</h2>
          <span>Industrial Learning</span>
        </div>
      </div>

      <div className="sidebar-section">
        <span className="sidebar-label">PLATAFORMA</span>

        <nav className="sidebar-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;

            return (
              <button
                key={item.id}
                className={`sidebar-link ${active ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.label}</span>

                {active && <ChevronRight size={16} />}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-status">
          <span className="status-dot" />
          <span>Ambiente local ativo</span>
        </div>

        <span className="sidebar-version">ESP32 LAB · v1.0.0</span>
      </div>
    </aside>
  );
}
