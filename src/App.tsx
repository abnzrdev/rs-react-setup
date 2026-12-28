import { useState } from 'react';
import { CartFlyout } from './components/CartFlyout';
import { Header, type ActiveView } from './components/Header';
import { ProductList } from './components/ProductList';

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>('shop');

  return (
    <div className="app-shell">
      <Header activeView={activeView} onNavigate={setActiveView} />
      <div className="app-body">
        <main className="main-content">
          {activeView === 'shop' ? (
            <ProductList />
          ) : (
            <section className="about-card">
              <h1>Context vs. Store Rationale</h1>
              <p>
                Theme lives in React Context because it is an infrequent, cross-cutting UI
                preference where whole-app updates are acceptable.
              </p>
              <p>
                Products and cart live in Redux Toolkit so components subscribe selectively to
                narrow slices and avoid unnecessary re-renders.
              </p>
            </section>
          )}
        </main>
        <CartFlyout />
      </div>
    </div>
  );
}

export default App;
