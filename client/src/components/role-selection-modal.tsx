import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { UserRole } from "@shared/schema";

interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRoleSelect: (role: string, school?: string, specificRole?: string) => void;
}

export function RoleSelectionModal({ isOpen, onClose, onRoleSelect }: RoleSelectionModalProps) {
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [schoolName, setSchoolName] = useState<string>("");
  const [specificRole, setSpecificRole] = useState<string>("");
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const { data: roles, isLoading } = useQuery<UserRole[]>({
    queryKey: ["/api/roles"],
  });

  const requiresSchool = (role: string) => {
    return role.toLowerCase().includes('student') || role.toLowerCase().includes('teacher');
  };

  const requiresSpecificRole = (role: string) => {
    return role.toLowerCase().includes('healthcare') || role.toLowerCase().includes('fitness');
  };

  const getSpecificRoleOptions = (role: string) => {
    if (role.toLowerCase().includes('healthcare')) {
      return [
        { value: 'doctor', label: 'Doctor/Physician' },
        { value: 'nurse', label: 'Nurse (RN/LPN)' },
        { value: 'medical-assistant', label: 'Medical Assistant' },
        { value: 'therapist', label: 'Physical/Occupational Therapist' },
        { value: 'pharmacist', label: 'Pharmacist' },
        { value: 'technician', label: 'Medical Technician' },
        { value: 'other-healthcare', label: 'Other Healthcare Professional' }
      ];
    } else if (role.toLowerCase().includes('fitness')) {
      return [
        { value: 'personal-trainer', label: 'Personal Trainer' },
        { value: 'yoga-instructor', label: 'Yoga Instructor' },
        { value: 'group-fitness', label: 'Group Fitness Instructor' },
        { value: 'pilates-instructor', label: 'Pilates Instructor' },
        { value: 'nutrition-coach', label: 'Nutrition Coach' },
        { value: 'gym-manager', label: 'Gym/Studio Manager' },
        { value: 'other-fitness', label: 'Other Fitness Professional' }
      ];
    }
    return [];
  };

  const handleRoleSelection = (role: string) => {
    setSelectedRole(role);
    if (requiresSpecificRole(role)) {
      setStep(2);
    } else if (requiresSchool(role)) {
      setStep(3);
    } else {
      onRoleSelect(role);
      resetModal();
    }
  };

  const handleSpecificRoleSelection = () => {
    if (requiresSchool(selectedRole)) {
      setStep(3);
    } else {
      onRoleSelect(selectedRole, undefined, specificRole);
      resetModal();
    }
  };

  const handleComplete = () => {
    onRoleSelect(selectedRole, schoolName, specificRole);
    resetModal();
  };

  const resetModal = () => {
    setSelectedRole("");
    setSchoolName("");
    setSpecificRole("");
    setStep(1);
  };

  const handleBack = () => {
    if (step === 3) {
      if (requiresSpecificRole(selectedRole)) {
        setStep(2);
        setSchoolName("");
      } else {
        setStep(1);
        setSelectedRole("");
        setSchoolName("");
        setSpecificRole("");
      }
    } else if (step === 2) {
      setStep(1);
      setSelectedRole("");
      setSpecificRole("");
    }
  };

  if (!isOpen) return null;

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "academic-cap":
        return (
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        );
      case "light-bulb":
        return (
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        );
      case "heart":
        return (
          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        );
      case "bolt":
        return (
          <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        );
    }
  };

  const getColorClass = (colorClass: string) => {
    switch (colorClass) {
      case "blue": return "bg-blue-100 group-hover:bg-primary/20";
      case "green": return "bg-green-100 group-hover:bg-primary/20";
      case "red": return "bg-red-100 group-hover:bg-primary/20";
      case "orange": return "bg-orange-100 group-hover:bg-primary/20";
      default: return "bg-gray-100 group-hover:bg-primary/20";
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center min-h-screen p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
        {step === 1 ? (
          <>
            <h2 className="text-2xl font-bold text-slate-900 mb-4 text-center">What describes you best?</h2>
            <p className="text-slate-600 text-center mb-6">Select your role to see personalized offers and discounts</p>
          </>
        ) : step === 2 && requiresSpecificRole(selectedRole) ? (
          <>
            <div className="flex items-center mb-4">
              <button onClick={handleBack} className="text-slate-600 hover:text-slate-800 mr-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="text-2xl font-bold text-slate-900 text-center flex-1">
                {selectedRole.toLowerCase().includes('healthcare') ? 'Healthcare Specialty' : 'Fitness Specialty'}
              </h2>
            </div>
            <p className="text-slate-600 text-center mb-6">
              {selectedRole.toLowerCase().includes('healthcare') 
                ? 'What type of healthcare professional are you?'
                : 'What type of fitness professional are you?'
              }
            </p>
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
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-full p-4 border-2 border-slate-200 rounded-lg animate-pulse">
                  <div className="flex items-center space-x-3">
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
            <div className="space-y-3">
              {roles?.map((role) => (
                <button
                  key={role.id}
                  onClick={() => handleRoleSelection(role.name)}
                  className="w-full p-4 text-left border-2 border-slate-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-colors group"
                  data-testid={`button-select-role-${role.id}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${getColorClass(role.colorClass || "")} rounded-lg flex items-center justify-center`}>
                      {getIconComponent(role.icon || "")}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-900">{role.name}</div>
                      <div className="text-sm text-slate-600">{role.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )
        ) : step === 2 && requiresSpecificRole(selectedRole) ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Your Specialty
              </label>
              <select
                value={specificRole}
                onChange={(e) => setSpecificRole(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                data-testid="select-specific-role"
              >
                <option value="">Choose your specialty...</option>
                {getSpecificRoleOptions(selectedRole).map((option) => (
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
                disabled={!specificRole}
                className="flex-1 bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-continue-specific-role"
              >
                Continue
              </button>
              <button
                onClick={() => {
                  onRoleSelect(selectedRole);
                  resetModal();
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
                School Name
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
                disabled={!schoolName.trim()}
                className="flex-1 bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-complete-profile"
              >
                Complete Setup
              </button>
              <button
                onClick={() => {
                  onRoleSelect(selectedRole, undefined, specificRole);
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
