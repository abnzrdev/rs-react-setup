import { useTheme } from '../context/ThemeContext';
import { selectItemCount } from '../store/selectors';
import { useAppSelector } from '../store';

export type ActiveView = 'shop' | 'about';

interface HeaderProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
}

export function Header({ activeView, onNavigate }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const itemCount = useAppSelector(selectItemCount);

  return (
    <header className="topbar">
      <div className="brand">Mini-Shop</div>
      <nav aria-label="Primary" className="nav-links">
        <button
          type="button"
          aria-current={activeView === 'shop' ? 'page' : undefined}
          onClick={() => onNavigate('shop')}
        >
          Catalog
        </button>
        <button
          type="button"
          aria-current={activeView === 'about' ? 'page' : undefined}
          onClick={() => onNavigate('about')}
        >
          Architecture
        </button>
      </nav>
      <div className="topbar-actions">
        <span data-testid="header-cart-count">Cart: {itemCount}</span>
        <button type="button" onClick={toggleTheme}>
          Theme: {theme === 'light' ? 'Light' : 'Dark'}
        </button>
      </div>
    </header>
  );
}
