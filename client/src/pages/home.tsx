import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { SearchFilters } from "@/components/search-filters";
import { CategoryGrid } from "@/components/category-grid";
import { OfferCard } from "@/components/offer-card";
import { OfferDetailModal } from "@/components/offer-detail-modal";
import { RoleSelectionModal } from "@/components/role-selection-modal";
import type { Offer } from "@shared/schema";

export default function Home() {
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [selectedSchool, setSelectedSchool] = useState<string>("");
  const [selectedSpecificRole, setSelectedSpecificRole] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);

  // Show role selection on first visit
  useEffect(() => {
    if (!selectedRole) {
      const timer = setTimeout(() => {
        setIsRoleModalOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [selectedRole]);

  // Build query parameters for filtering
  const queryParams = new URLSearchParams();
  if (selectedCategory) queryParams.set('category', selectedCategory);
  if (selectedRole) queryParams.set('role', selectedRole.toLowerCase());
  if (selectedStatus) queryParams.set('offerType', selectedStatus);
  if (searchQuery) queryParams.set('search', searchQuery);
  if (selectedSchool) queryParams.set('school', selectedSchool);

  const queryString = queryParams.toString();
  const apiUrl = queryString ? `/api/offers?${queryString}` : '/api/offers';

  const { data: offers, isLoading } = useQuery<Offer[]>({
    queryKey: [apiUrl],
  });

  const { data: stats } = useQuery<{
    totalOffers: number;
    freeOffers: number;
    newOffers: number;
    expiringSoon: number;
  }>({
    queryKey: ["/api/stats", selectedRole ? { role: selectedRole.toLowerCase() } : {}],
  });

  const handleViewOfferDetails = (offer: Offer) => {
    setSelectedOffer(offer);
    setIsOfferModalOpen(true);
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
  };

  const handleRoleChange = (role: string, school?: string, specificRole?: string) => {
    setSelectedRole(role);
    setSelectedSchool(school || "");
    setSelectedSpecificRole(specificRole || "");
  };

  const sortedOffers = offers ? [...offers].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
      case 'company':
        return a.company.localeCompare(b.company);
      case 'popular':
        return b.name.localeCompare(a.name); // Simple sort by name as popularity proxy
      case 'expiring':
        return a.expirationDate?.localeCompare(b.expirationDate || '') || 0;
      default:
        return 0;
    }
  }) : [];

  return (
    <div className="font-inter bg-slate-50 text-slate-800 min-h-screen">
      <Header 
        selectedRole={selectedRole}
        selectedSchool={selectedSchool}
        selectedSpecificRole={selectedSpecificRole}
        onRoleChange={handleRoleChange}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Unlock <span className="text-primary">Free</span> & Discounted Offers
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Discover exclusive deals and free premium services available to students, teachers, and professionals
          </p>
        </div>

        {/* Search and Filters */}
        <SearchFilters
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedStatus={selectedStatus}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onStatusChange={setSelectedStatus}
        />

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-2xl font-bold text-primary" data-testid="stat-total-offers">
              {stats?.totalOffers || 0}
            </div>
            <div className="text-sm text-slate-600">Available Offers</div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-2xl font-bold text-secondary" data-testid="stat-free-offers">
              {stats?.freeOffers || 0}
            </div>
            <div className="text-sm text-slate-600">Completely Free</div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-2xl font-bold text-orange-600" data-testid="stat-new-offers">
              {stats?.newOffers || 0}
            </div>
            <div className="text-sm text-slate-600">New This Week</div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-slate-200">
            <div className="text-2xl font-bold text-purple-600" data-testid="stat-expiring-offers">
              {stats?.expiringSoon || 0}
            </div>
            <div className="text-sm text-slate-600">Expiring Soon</div>
          </div>
        </div>

        {/* Featured Categories */}
        <CategoryGrid onCategorySelect={handleCategorySelect} />

        {/* Offer Cards Grid */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Available Offers</h2>
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <span>Sort by:</span>
              <select 
                className="border border-slate-300 rounded px-2 py-1 text-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                data-testid="select-sort"
              >
                <option value="newest">Newest</option>
                <option value="expiring">Expiring Soon</option>
                <option value="popular">Most Popular</option>
                <option value="company">Company A-Z</option>
              </select>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 animate-pulse">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-slate-200 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-slate-200 rounded mb-2"></div>
                      <div className="h-3 bg-slate-200 rounded w-20"></div>
                    </div>
                  </div>
                  <div className="h-16 bg-slate-200 rounded mb-4"></div>
                  <div className="h-10 bg-slate-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : sortedOffers.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No offers found</h3>
              <p className="text-slate-600">Try adjusting your search criteria or browse different categories.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedOffers.map((offer) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  onViewDetails={handleViewOfferDetails}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900">MyPerks</h3>
              </div>
              <p className="text-slate-600 mb-4">Discover exclusive discounts and free offers available to students, teachers, and professionals. Save money on the tools and services you need.</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Categories</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-primary">Software & Tools</a></li>
                <li><a href="#" className="hover:text-primary">Education</a></li>
                <li><a href="#" className="hover:text-primary">Entertainment</a></li>
                <li><a href="#" className="hover:text-primary">Fitness & Health</a></li>
                <li><a href="#" className="hover:text-primary">Food & Dining</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-primary">Help Center</a></li>
                <li><a href="#" className="hover:text-primary">Submit Offer</a></li>
                <li><a href="#" className="hover:text-primary">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-slate-600">© 2024 MyPerks. All rights reserved.</p>
            <p className="text-sm text-slate-600 mt-2 md:mt-0">
              Made with ❤️ for students and educators
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <RoleSelectionModal 
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        onRoleSelect={(role: string, school?: string, specificRole?: string) => {
          handleRoleChange(role, school, specificRole);
          setIsRoleModalOpen(false);
        }}
      />

      <OfferDetailModal
        offer={selectedOffer}
        isOpen={isOfferModalOpen}
        onClose={() => {
          setIsOfferModalOpen(false);
          setSelectedOffer(null);
        }}
      />
    </div>
  );
}
