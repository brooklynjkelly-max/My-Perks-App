import { useQuery } from "@tanstack/react-query";
import type { Category } from "@shared/schema";

interface CategoryGridProps {
  onCategorySelect: (category: string) => void;
}

export function CategoryGrid({ onCategorySelect }: CategoryGridProps) {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  if (isLoading) {
    return (
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-4 border border-slate-200 animate-pulse">
              <div className="w-full h-20 bg-slate-200 rounded-lg mb-3"></div>
              <div className="h-4 bg-slate-200 rounded mb-2"></div>
              <div className="h-3 bg-slate-200 rounded w-16"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Browse by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories?.map((category) => (
          <div 
            key={category.id}
            className="bg-white rounded-xl p-4 border border-slate-200 hover:shadow-md transition-shadow cursor-pointer group"
            onClick={() => onCategorySelect(category.id)}
            data-testid={`category-${category.id}`}
          >
            <img 
              src={category.imageUrl || ''} 
              alt={category.name} 
              className="w-full h-20 object-cover rounded-lg mb-3"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
            <h3 className="font-semibold text-slate-900 text-sm group-hover:text-primary transition-colors">
              {category.name}
            </h3>
            <p className="text-xs text-slate-600">{category.offerCount} offers</p>
          </div>
        ))}
      </div>
    </section>
  );
}
