import { useState } from 'react';
import { products, type Category } from '@/lib/products';
import ProductCard from './ProductCard';

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Roasts', value: 'roasts' },
  { label: 'Gear', value: 'gear' },
  { label: 'Subscriptions', value: 'subscriptions' },
];

const ShopSection = () => {
  const [active, setActive] = useState<Category>('all');

  const filtered = active === 'all' ? products : products.filter(p => p.category === active);

  return (
    <section id="shop" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <h2 className="mb-4 text-center font-heading text-3xl font-semibold lg:text-4xl">Shop All</h2>
        <p className="mx-auto mb-12 max-w-md text-center font-body text-sm text-muted-foreground">
          Ethically sourced, small-batch roasted. From bean to cup, crafted with care.
        </p>

        {/* Filter Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => setActive(cat.value)}
              className={`rounded-full px-5 py-2 font-body text-xs font-medium uppercase tracking-widest transition-all ${
                active === cat.value
                  ? 'bg-foreground text-background'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopSection;
