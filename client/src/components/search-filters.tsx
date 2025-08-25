interface SearchFiltersProps {
  searchQuery: string;
  selectedCategory: string;
  selectedStatus: string;
  onSearchChange: (query: string) => void;
  onCategoryChange: (category: string) => void;
  onStatusChange: (status: string) => void;
}

export function SearchFilters({
  searchQuery,
  selectedCategory,
  selectedStatus,
  onSearchChange,
  onCategoryChange,
  onStatusChange
}: SearchFiltersProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search for companies, offers, or services..."
            className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            data-testid="input-search"
          />
        </div>
        
        {/* Category Filter */}
        <select 
          className="px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          data-testid="select-category"
        >
          <option value="">All Categories</option>
          <option value="software">Software & Tools</option>
          <option value="education">Education</option>
          <option value="entertainment">Entertainment</option>
          <option value="fitness">Fitness & Health</option>
          <option value="retail">Retail & Shopping</option>
          <option value="food">Food & Dining</option>
        </select>
        
        {/* Status Filter */}
        <select 
          className="px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          data-testid="select-status"
        >
          <option value="">All Offers</option>
          <option value="free">Free Only</option>
          <option value="discount">Discounts</option>
          <option value="trial">Free Trials</option>
        </select>
      </div>
    </div>
  );
}
