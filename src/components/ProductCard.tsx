import type { Database } from '../lib/database.types';

type Product = Database['public']['Tables']['products']['Row'];

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.image_url || 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=600';

  return (
    <a
      href={`/product/${product.id}`}
      className="group block bg-white overflow-hidden transition-all duration-300 hover:shadow-xl"
    >
      <div className="aspect-[3/4] overflow-hidden bg-slate-100">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-medium text-slate-900 group-hover:text-slate-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
          <span className="text-lg font-bold whitespace-nowrap">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {product.description && (
          <p className="text-sm text-slate-600 line-clamp-2 mb-3">
            {product.description}
          </p>
        )}

        <div className="flex items-center gap-2 text-xs text-slate-500">
          {product.colors.length > 0 && (
            <div className="flex items-center gap-1">
              <span>{product.colors.length} colors</span>
            </div>
          )}
          {product.sizes.length > 0 && (
            <div className="flex items-center gap-1">
              <span>•</span>
              <span>{product.sizes.length} sizes</span>
            </div>
          )}
        </div>

        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-xs text-orange-600 mt-2 font-medium">
            Only {product.stock} left in stock
          </p>
        )}

        {product.stock === 0 && (
          <p className="text-xs text-red-600 mt-2 font-medium">
            Out of stock
          </p>
        )}
      </div>
    </a>
  );
}
