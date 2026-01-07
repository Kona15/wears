import { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, isAdmin } = useAuth();
  const { itemCount } = useCart();

  const categories = [
    { name: 'Men', value: 'men' },
    { name: 'Women', value: 'women' },
    { name: 'Accessories', value: 'accessories' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <a href="/" className="text-2xl font-bold tracking-tight">
              WEARS
            </a>

            <div className="hidden lg:flex items-center gap-6">
              {categories.map((category) => (
                <a
                  key={category.value}
                  href={`/category/${category.value}`}
                  className="text-sm font-medium text-slate-700 hover:text-black transition-colors"
                >
                  {category.name}
                </a>
              ))}
              {isAdmin && (
                <a
                  href="/admin"
                  className="text-sm font-medium text-slate-700 hover:text-black transition-colors"
                >
                  Admin
                </a>
              )}
            </div>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-full focus:outline-none focus:border-black transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 rounded-md hover:bg-slate-100 transition-colors">
              <Search className="w-5 h-5" />
            </button>

            <a
              href="/cart"
              className="relative p-2 rounded-md hover:bg-slate-100 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </a>

            <a
              href={user ? '/profile' : '/login'}
              className="p-2 rounded-md hover:bg-slate-100 transition-colors"
            >
              <User className="w-5 h-5" />
            </a>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-200">
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-full focus:outline-none focus:border-black transition-colors"
                />
              </div>

              {categories.map((category) => (
                <a
                  key={category.value}
                  href={`/category/${category.value}`}
                  className="text-sm font-medium text-slate-700 hover:text-black transition-colors py-2"
                >
                  {category.name}
                </a>
              ))}
              {isAdmin && (
                <a
                  href="/admin"
                  className="text-sm font-medium text-slate-700 hover:text-black transition-colors py-2"
                >
                  Admin Dashboard
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
