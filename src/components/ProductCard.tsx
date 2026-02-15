import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import type { Product } from '@/lib/products';

const ProductCard = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group hover-lift"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative mb-4 overflow-hidden rounded bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <button
          onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image })}
          className={`absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 rounded bg-foreground/90 py-2.5 font-body text-xs font-medium uppercase tracking-widest text-background backdrop-blur-sm transition-all duration-300 ${
            hovered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          <Plus size={14} />
          Quick Add
        </button>
      </div>
      <h3 className="font-body text-sm font-medium text-foreground">{product.name}</h3>
      <p className="font-body text-sm text-muted-foreground">${product.price}</p>
    </div>
  );
};

export default ProductCard;
