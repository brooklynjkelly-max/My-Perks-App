import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import type { UserRole } from "@shared/schema";
import { Checkbox } from "@/components/ui/checkbox";

interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRoleSelect: (roles: string[], school?: string, specificRole?: string, customDescription?: string) => void;
  initialRoles?: string[];
  initialSchool?: string;
  initialSpecificRole?: string;
  initialCustomDescription?: string;
}

export function RoleSelectionModal({ isOpen, onClose, onRoleSelect, initialRoles = [], initialSchool = "", initialSpecificRole = "", initialCustomDescription = "" }: RoleSelectionModalProps) {
  const [selectedRoles, setSelectedRoles] = useState<string[]>(initialRoles);
  const [schoolName, setSchoolName] = useState<string>(initialSchool);
  const [customDescription, setCustomDescription] = useState<string>(initialCustomDescription);
  const [specificRole, setSpecificRole] = useState<string>(initialSpecificRole);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const { data: roles, isLoading } = useQuery<UserRole[]>({
    queryKey: ["/api/roles"],
  });

  // Sync state when modal opens with initial values
  useEffect(() => {
    if (isOpen) {
      setSelectedRoles(initialRoles);
      setSchoolName(initialSchool);
      setCustomDescription(initialCustomDescription);
      setSpecificRole(initialSpecificRole);
      setStep(1);
    }
  }, [isOpen, initialRoles, initialSchool, initialCustomDescription, initialSpecificRole]);

  const toggleRole = (roleName: string) => {
    setSelectedRoles(prev => 
      prev.includes(roleName)
        ? prev.filter(r => r !== roleName)
        : [...prev, roleName]
    );
  };

  const requiresSchool = () => {
    return selectedRoles.some(role => 
      role.toLowerCase().includes('student') || role.toLowerCase().includes('teacher')
    );
  };

  const requiresSpecificRole = () => {
    return selectedRoles.some(role => 
      role.toLowerCase().includes('healthcare') || role.toLowerCase().includes('fitness')
    );
  };

  const getSpecificRoleOptions = () => {
    const hasHealthcare = selectedRoles.some(r => r.toLowerCase().includes('healthcare'));
    const hasFitness = selectedRoles.some(r => r.toLowerCase().includes('fitness'));
    
    if (hasHealthcare && hasFitness) {
      return [
        ...getHealthcareOptions(),
        ...getFitnessOptions()
      ];
    } else if (hasHealthcare) {
      return getHealthcareOptions();
    } else if (hasFitness) {
      return getFitnessOptions();
    }
    return [];
  };

  const getHealthcareOptions = () => [
    { value: 'doctor', label: 'Doctor/Physician' },
    { value: 'nurse', label: 'Nurse (RN/LPN)' },
    { value: 'medical-assistant', label: 'Medical Assistant' },
    { value: 'therapist', label: 'Physical/Occupational Therapist' },
    { value: 'pharmacist', label: 'Pharmacist' },
    { value: 'technician', label: 'Medical Technician' },
    { value: 'other-healthcare', label: 'Other Healthcare Professional' }
  ];

  const getFitnessOptions = () => [
    { value: 'personal-trainer', label: 'Personal Trainer' },
    { value: 'yoga-instructor', label: 'Yoga Instructor' },
    { value: 'group-fitness', label: 'Group Fitness Instructor' },
    { value: 'pilates-instructor', label: 'Pilates Instructor' },
    { value: 'nutrition-coach', label: 'Nutrition Coach' },
    { value: 'gym-manager', label: 'Gym/Studio Manager' },
    { value: 'other-fitness', label: 'Other Fitness Professional' }
  ];

  const handleContinue = () => {
    if (selectedRoles.length === 0 && !customDescription.trim()) return;
    
    if (selectedRoles.length === 0 && customDescription.trim()) {
      // User only provided custom description
      onRoleSelect([], undefined, undefined, customDescription);
      resetModal();
      return;
    }
    
    if (requiresSpecificRole()) {
      setStep(2);
    } else if (requiresSchool()) {
      setStep(3);
    } else {
      onRoleSelect(selectedRoles, undefined, undefined, customDescription);
      resetModal();
    }
  };

  const handleSpecificRoleSelection = () => {
    if (requiresSchool()) {
      setStep(3);
    } else {
      onRoleSelect(selectedRoles, undefined, specificRole, customDescription);
      resetModal();
    }
  };

  const handleComplete = () => {
    onRoleSelect(selectedRoles, schoolName, specificRole, customDescription);
    resetModal();
  };

  const resetModal = () => {
    setSelectedRoles([]);
    setSchoolName("");
    setCustomDescription("");
    setSpecificRole("");
    setStep(1);
  };

  const handleBack = () => {
    if (step === 3) {
      if (requiresSpecificRole()) {
        setStep(2);
        setSchoolName("");
      } else {
        setStep(1);
        setSchoolName("");
      }
    } else if (step === 2) {
      setStep(1);
      setSpecificRole("");
    }
  };

  if (!isOpen) return null;

  const getIconComponent = (iconName: string) => {
    const colorMap: Record<string, string> = {
      "academic-cap": "text-blue-600",
      "light-bulb": "text-green-600",
      "heart": "text-red-600",
      "bolt": "text-orange-600",
      "shield": "text-indigo-600",
      "user-group": "text-purple-600",
      "accessibility": "text-teal-600",
      "trophy": "text-yellow-600"
    };
    
    const color = colorMap[iconName] || "text-gray-600";
    
    const icons: Record<string, JSX.Element> = {
      "academic-cap": (
        <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
      ),
      "light-bulb": (
        <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      "heart": (
        <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      "bolt": (
        <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      "shield": (
        <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      "user-group": (
        <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      "accessibility": (
        <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
      ),
      "trophy": (
        <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      )
    };
    
    return icons[iconName] || (
      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    );
  };

  const getColorClass = (colorClass: string) => {
    const colorMap: Record<string, string> = {
      "blue": "bg-blue-100 group-hover:bg-primary/20",
      "green": "bg-green-100 group-hover:bg-primary/20",
      "red": "bg-red-100 group-hover:bg-primary/20",
      "orange": "bg-orange-100 group-hover:bg-primary/20",
      "indigo": "bg-indigo-100 group-hover:bg-primary/20",
      "purple": "bg-purple-100 group-hover:bg-primary/20",
      "teal": "bg-teal-100 group-hover:bg-primary/20",
      "yellow": "bg-yellow-100 group-hover:bg-primary/20"
    };
    return colorMap[colorClass] || "bg-gray-100 group-hover:bg-primary/20";
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center min-h-screen p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6">
        {step === 1 ? (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 text-center">What describes you best?</h2>
            <p className="text-slate-600 text-center mb-6">Select all that apply to see personalized offers</p>
          </>
        ) : step === 2 ? (
          <>
            <div className="flex items-center mb-4">
              <button onClick={handleBack} className="text-slate-600 hover:text-slate-800 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="text-2xl font-bold text-slate-900 text-center flex-1">Specialty</h2>
            </div>
            <p className="text-slate-600 text-center mb-6">What's your specific role?</p>
          </>
        ) : (
          <>
            <div className="flex items-center mb-4">
              <button onClick={handleBack} className="text-slate-600 hover:text-slate-800 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="text-2xl font-bold text-slate-900 text-center flex-1">School Information</h2>
            </div>
            <p className="text-slate-600 text-center mb-6">What school do you attend or teach at?</p>
          </>
        )}
        
        {step === 1 ? (
          isLoading ? (
            <div className="space-y-3">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-full p-4 border-2 border-slate-200 rounded-lg animate-pulse">
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 bg-slate-200 rounded"></div>
                    <div className="w-10 h-10 bg-slate-200 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-slate-200 rounded mb-2"></div>
                      <div className="h-3 bg-slate-200 rounded w-3/4"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                {roles?.map((role) => (
                  <div
                    key={role.id}
                    className="p-4 text-left border-2 border-slate-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors group cursor-pointer"
                    data-testid={`checkbox-role-${role.id}`}
                    onClick={() => toggleRole(role.name)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="pointer-events-none">
                        <Checkbox
                          checked={selectedRoles.includes(role.name)}
                          data-testid={`checkbox-${role.id}`}
                        />
                      </div>
                      <div className={`w-10 h-10 ${getColorClass(role.colorClass || "")} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        {getIconComponent(role.icon || "")}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-slate-900">{role.name}</div>
                        <div className="text-sm text-slate-600">{role.description}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-slate-200 pt-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Or describe yourself (optional)
                </label>
                <textarea
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  placeholder="e.g., Part-time student and yoga instructor, Retired educator, etc."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  rows={3}
                  data-testid="textarea-custom-description"
                />
                <p className="text-xs text-slate-500 mt-1">
                  This helps us personalize your experience even further
                </p>
              </div>

              <button
                onClick={handleContinue}
                disabled={selectedRoles.length === 0 && !customDescription.trim()}
                className="w-full bg-primary text-white py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-continue"
              >
                Continue ({selectedRoles.length} selected)
              </button>
            </div>
          )
        ) : step === 2 ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Your Specialty (optional)
              </label>
              <select
                value={specificRole}
                onChange={(e) => setSpecificRole(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                data-testid="select-specific-role"
              >
                <option value="">Choose your specialty...</option>
                {getSpecificRoleOptions().map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="text-xs text-slate-500">
              This helps us show you offers specifically relevant to your field.
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleSpecificRoleSelection}
                className="flex-1 bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors font-medium"
                data-testid="button-continue-specific-role"
              >
                Continue
              </button>
              <button
                onClick={() => {
                  setSpecificRole("");
                  if (requiresSchool()) {
                    setStep(3);
                  } else {
                    onRoleSelect(selectedRoles, undefined, undefined, customDescription);
                    resetModal();
                  }
                }}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                data-testid="button-skip-specific-role"
              >
                Skip
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                School Name (optional)
              </label>
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="Enter your school name"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                data-testid="input-school-name"
              />
            </div>
            <div className="text-xs text-slate-500">
              This helps us show you relevant offers from your institution and nearby businesses.
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => handleComplete()}
                className="flex-1 bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors font-medium"
                data-testid="button-complete-profile"
              >
                Complete Setup
              </button>
              <button
                onClick={() => {
                  onRoleSelect(selectedRoles, undefined, specificRole, customDescription);
                  resetModal();
                }}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                data-testid="button-skip-school"
              >
                Skip
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
