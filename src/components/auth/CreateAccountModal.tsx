import React, { useState } from 'react';
import { GIGLogo } from '../common/GIGLogo';
import {
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  FileCheck,
  Sparkles,
  ArrowRight,
  X
} from 'lucide-react';

interface CreateAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccountCreated?: (newAccountName: string) => void;
}

export const CreateAccountModal: React.FC<CreateAccountModalProps> = ({
  isOpen,
  onClose,
  onAccountCreated
}) => {
  const [fullName, setFullName] = useState('');
  const [desiredUsername, setDesiredUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+251 9');
  const [department, setDepartment] = useState('Information Technology & Systems');
  const [positionTitle, setPositionTitle] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [accountType, setAccountType] = useState<'EMPLOYEE' | 'MANAGER'>('EMPLOYEE');
  const [twoFactorPreference, setTwoFactorPreference] = useState<'SMS_OTP' | 'EMAIL_OTP'>('SMS_OTP');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !desiredUsername.trim() || !email.trim()) {
      setErrorMsg('Please fill in all required corporate registration fields.');
      return;
    }
    setErrorMsg('');
    setIsSubmitted(true);
    if (onAccountCreated) {
      onAccountCreated(fullName);
    }
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center space-y-1.5 mb-6">
          <GIGLogo className="justify-center" size="md" variant="full" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-2">
            New to GIG ? Create an Account
          </h2>
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">
            Getasew Investment Group · Employee Information Management System (EIMS)
          </div>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Official onboarding credential enrollment for new group staff and regional managerial personnel.
          </p>
        </div>

        {isSubmitted ? (
          <div className="text-center space-y-4 py-4 animate-in fade-in">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-9 h-9" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Enrolment Application Submitted</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Thank you, <strong className="text-slate-900">{fullName}</strong>. Your account registration
                request (Username: <span className="font-mono text-blue-700">{desiredUsername}</span>) has been routed to Corporate HR (Dawit Bekele) and IT Systems Security for identity verification.
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-left text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-700">
                <span className="font-medium text-slate-500">Selected Role:</span>
                <span className="font-bold text-slate-900">{accountType === 'MANAGER' ? 'Managerial Level' : 'Staff Level'}</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="font-medium text-slate-500">2FA Security:</span>
                <span className="font-bold text-blue-700">{twoFactorPreference === 'SMS_OTP' ? 'SMS OTP (+251)' : 'Email OTP'}</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="font-medium text-slate-500">Department:</span>
                <span className="text-slate-800">{department}</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="font-medium text-slate-500">Verification Status:</span>
                <span className="inline-flex items-center gap-1 text-amber-700 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  <Sparkles className="w-3 h-3" /> Pending Biometric & HR Approval
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsSubmitted(false);
                onClose();
              }}
              className="w-full py-2.5 px-4 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-xs shadow-sm cursor-pointer transition-colors"
            >
              Return to Login Screen
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs flex items-center gap-2 border border-red-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Account Type Selector */}
            <div className="space-y-1">
              <label className="block font-semibold text-slate-700">Account Category & Clearance Level</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setAccountType('EMPLOYEE')}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    accountType === 'EMPLOYEE'
                      ? 'bg-blue-50 border-blue-600 text-blue-950 font-bold ring-2 ring-blue-500/20'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold">Staff Employee Account</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Self-dossier, contract & leave only</div>
                </button>
                <button
                  type="button"
                  onClick={() => setAccountType('MANAGER')}
                  className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                    accountType === 'MANAGER'
                      ? 'bg-amber-50 border-amber-600 text-amber-950 font-bold ring-2 ring-amber-500/20'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold">Managerial Account</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Departmental oversight & approval</div>
                </button>
              </div>
            </div>

            {/* Full Name & Username */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-blue-700" />
                  <span>Full Legal Name *</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Bethlehem Demelash"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:outline-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <span>👤 Desired Username *</span>
                </label>
                <input
                  type="text"
                  required
                  value={desiredUsername}
                  onChange={(e) => setDesiredUsername(e.target.value)}
                  placeholder="e.g. bethlehem.demelash"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:outline-blue-600 font-mono"
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-blue-700" />
                  <span>Official Email *</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@getasewinvestment.com"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:outline-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-blue-700" />
                  <span>Mobile (for SMS OTP) *</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+251 91 123 4567"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:outline-blue-600 font-mono"
                />
              </div>
            </div>

            {/* Department & National ID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-blue-700" />
                  <span>Department / Operating Unit</span>
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:outline-blue-600 bg-white"
                >
                  <option value="Information Technology & Systems">Information Technology & Systems</option>
                  <option value="Operations & Engineering Management">Operations & Engineering Management</option>
                  <option value="Corporate Human Resources">Corporate Human Resources</option>
                  <option value="Commodity Quality & Grading (Hawassa)">Commodity Quality & Grading (Hawassa)</option>
                  <option value="Fleet Maintenance & Transport (Bahir Dar)">Fleet Maintenance & Transport (Bahir Dar)</option>
                  <option value="Finance & Accounting">Finance & Accounting</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-blue-700" />
                  <span>Position Title</span>
                </label>
                <input
                  type="text"
                  value={positionTitle}
                  onChange={(e) => setPositionTitle(e.target.value)}
                  placeholder="e.g. Systems Analyst / Inspector"
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:outline-blue-600"
                />
              </div>
            </div>

            {/* Two-Factor Authentication Channel Preference */}
            <div className="space-y-1 pt-1">
              <label className="block font-semibold text-slate-700 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Mandatory Two-Factor Authentication (2FA) Channel</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label
                  className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer text-xs ${
                    twoFactorPreference === 'SMS_OTP'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="twoFactorMethod"
                    checked={twoFactorPreference === 'SMS_OTP'}
                    onChange={() => setTwoFactorPreference('SMS_OTP')}
                    className="text-emerald-600"
                  />
                  <span>SMS OTP Code</span>
                </label>
                <label
                  className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer text-xs ${
                    twoFactorPreference === 'EMAIL_OTP'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="twoFactorMethod"
                    checked={twoFactorPreference === 'EMAIL_OTP'}
                    onChange={() => setTwoFactorPreference('EMAIL_OTP')}
                    className="text-emerald-600"
                  />
                  <span>Email OTP Code</span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
              >
                <span>Submit Account Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Mandatory Credit Footer */}
        <div className="mt-6 pt-4 border-t border-slate-200 text-center">
          <div className="text-[11px] font-semibold text-slate-500">
            Developed by <span className="text-amber-800 font-bold">Ethio Innovation And Research Hub</span>
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            Strict Role-Based Access Control · Protected Under Ethiopian Labour & Data Privacy Standards
          </div>
        </div>
      </div>
    </div>
  );
};
