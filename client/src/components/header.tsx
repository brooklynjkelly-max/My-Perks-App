import { useState } from "react";
import { RoleSelectionModal } from "./role-selection-modal";

interface HeaderProps {
  selectedRoles?: string[];
  selectedSchool?: string;
  selectedSpecificRole?: string;
  customDescription?: string;
  onRoleChange: (roles: string[], school?: string, specificRole?: string, customDescription?: string) => void;
}

export function Header({ selectedRoles, selectedSchool, selectedSpecificRole, customDescription, onRoleChange }: HeaderProps) {
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);

  const handleToggleProfile = () => {
    setIsRoleModalOpen(true);
  };

  return (
    <>
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-slate-900">MyPerks</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              {selectedRoles && selectedRoles.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  {selectedRoles.slice(0, 2).map((role, index) => (
                    <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                      {selectedSpecificRole && index === 0 
                        ? selectedSpecificRole.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) 
                        : role}
                    </span>
                  ))}
                  {selectedRoles.length > 2 && (
                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                      +{selectedRoles.length - 2}
                    </span>
                  )}
                  {selectedSchool && (
                    <span className="px-3 py-1 bg-secondary/10 text-secondary text-sm font-medium rounded-full">
                      {selectedSchool}
                    </span>
                  )}
                </div>
              )}
              <button 
                onClick={handleToggleProfile}
                className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center hover:bg-slate-300 transition-colors"
                data-testid="button-toggle-profile"
              >
                <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <RoleSelectionModal 
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        onRoleSelect={(roles: string[], school?: string, specificRole?: string, customDescription?: string) => {
          onRoleChange(roles, school, specificRole, customDescription);
          setIsRoleModalOpen(false);
        }}
        initialRoles={selectedRoles}
        initialSchool={selectedSchool}
        initialSpecificRole={selectedSpecificRole}
        initialCustomDescription={customDescription}
      />
    </>
  );
}
