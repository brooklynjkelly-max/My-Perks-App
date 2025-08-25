import type { Offer } from "@shared/schema";

interface OfferDetailModalProps {
  offer: Offer | null;
  isOpen: boolean;
  onClose: () => void;
}

export function OfferDetailModal({ offer, isOpen, onClose }: OfferDetailModalProps) {
  if (!isOpen || !offer) return null;

  const getCompanyInitial = (company: string) => {
    return company.charAt(0).toUpperCase();
  };

  const getCompanyColorClass = (company: string) => {
    const colors = [
      'bg-purple-600', 'bg-green-500', 'bg-red-600', 'bg-gray-800',
      'bg-blue-600', 'bg-black', 'bg-indigo-600', 'bg-yellow-500'
    ];
    const index = company.length % colors.length;
    return colors[index];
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

  const handleRedeemNow = () => {
    if (offer.redemptionUrl) {
      window.open(offer.redemptionUrl, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center min-h-screen p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center">
                <div className={`w-10 h-10 ${getCompanyColorClass(offer.company)} rounded-lg text-white font-bold flex items-center justify-center`}>
                  {getCompanyInitial(offer.company)}
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">{offer.name}</h2>
                <p className="text-slate-600">{offer.company}</p>
                <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full mt-1 ${getOfferTypeClass(offer.offerType)}`}>
                  {offer.discountAmount}
                </span>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600"
              data-testid="button-close-modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-slate-700 mb-4">{offer.fullDescription || offer.description}</p>
            </div>

            {offer.benefits && offer.benefits.length > 0 && (
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">What's Included</h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {offer.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center">
                      <svg className="w-4 h-4 mr-2 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {offer.redemptionSteps && offer.redemptionSteps.length > 0 && (
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">How to Redeem</h3>
                <ol className="space-y-2 text-sm text-slate-700">
                  {offer.redemptionSteps.map((step, index) => (
                    <li key={index} className="flex">
                      <span className="flex-shrink-0 w-6 h-6 bg-primary text-white text-xs rounded-full flex items-center justify-center mr-3 mt-0.5">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {offer.requirements && offer.requirements.length > 0 && (
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Requirements</h3>
                <ul className="space-y-1 text-sm text-slate-700">
                  {offer.requirements.map((requirement, index) => (
                    <li key={index}>• {requirement}</li>
                  ))}
                </ul>
              </div>
            )}

            {offer.verificationRequired && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium text-amber-800">Important Note</p>
                    <p className="text-sm text-amber-700">This offer requires verification of your eligibility. Make sure to have your credentials ready.</p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex space-x-3">
              <button 
                onClick={handleRedeemNow}
                className="flex-1 bg-primary text-white py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors font-medium"
                data-testid="button-redeem-now"
              >
                Redeem Now
              </button>
              <button 
                className="px-4 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                data-testid="button-save-offer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
