
import { Bell, Search, ChevronDown } from 'lucide-react';
import './Header.css';

interface HeaderProps {
  title: string;
  description: string;
}

export function Header({ title, description }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-heading">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      <div className="header-actions">
        <button className="header-icon" aria-label="Pesquisar">
          <Search size={19} />
        </button>

        <button className="header-icon notification" aria-label="Notificações">
          <Bell size={19} />
          <span />
        </button>

        <div className="header-divider" />

        <button className="profile-button">
          <div className="profile-avatar">EL</div>
          <div className="profile-info">
            <strong>Estudante</strong>
            <span>Área de aprendizagem</span>
          </div>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}
