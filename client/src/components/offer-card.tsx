import type { Offer } from "@shared/schema";

interface OfferCardProps {
  offer: Offer;
  onViewDetails: (offer: Offer) => void;
}

export function OfferCard({ offer, onViewDetails }: OfferCardProps) {
  const getCompanyInitial = (company: string) => {
    return company.charAt(0).toUpperCase();
  };

  const getOfferTypeClass = (offerType: string) => {
    switch (offerType) {
      case 'free':
        return 'bg-secondary/10 text-secondary';
      case 'discount':
        return 'bg-orange-100 text-orange-600';
      case 'trial':
        return 'bg-blue-100 text-blue-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getCompanyColorClass = (company: string) => {
    const colors = [
      'bg-purple-600', 'bg-green-500', 'bg-red-600', 'bg-gray-800',
      'bg-blue-600', 'bg-black', 'bg-indigo-600', 'bg-yellow-500'
    ];
    const index = company.length % colors.length;
    return colors[index];
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <div className={`w-8 h-8 ${getCompanyColorClass(offer.company)} rounded text-white text-xs font-bold flex items-center justify-center`}>
                {getCompanyInitial(offer.company)}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">{offer.name}</h3>
              <p className="text-sm text-slate-600">{offer.company}</p>
            </div>
          </div>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getOfferTypeClass(offer.offerType)}`}>
            {offer.discountAmount}
          </span>
        </div>
        
        <p className="text-slate-700 mb-4 text-sm line-clamp-3">{offer.description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-slate-600">
            <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {offer.expirationDate}
          </div>
          {offer.verificationRequired && (
            <div className="flex items-center text-sm text-slate-600">
              <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verification required
            </div>
          )}
        </div>
        
        <button 
          onClick={() => onViewDetails(offer)}
          className="w-full bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors font-medium"
          data-testid={`button-view-offer-${offer.id}`}
        >
          {offer.offerType === 'free' ? 'Get Free Access' : 
           offer.offerType === 'discount' ? 'Claim Discount' : 
           'Start Free Trial'}
        </button>
      </div>
    </div>
  );
}
