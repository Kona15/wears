import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-white">
          <Navigation />
          <HomePage />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
