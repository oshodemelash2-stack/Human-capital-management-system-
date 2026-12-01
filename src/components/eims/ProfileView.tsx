import React, { useState } from 'react';
import { UserProfile, EmployeeExtendedDetails, AssignedAsset, EmployeeDigitalCertificate } from '../../types';
import { INITIAL_ASSIGNED_ASSETS, INITIAL_EMPLOYEE_CERTIFICATES } from '../../data/mockData';
import {
  User,
  Upload,
  KeyRound,
  FileText,
  CheckCircle,
  Building2,
  Calendar,
  Phone,
  Mail,
  ShieldCheck,
  Send,
  Lock,
  Download,
  AlertCircle,
  Sparkles,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  HeartHandshake,
  Users,
  MapPin,
  Save,
  Clock,
  Briefcase,
  ShieldAlert,
  Coins,
  Receipt,
  TrendingUp,
  CalendarDays,
  FileCheck2,
  Package,
  Laptop,
  Award,
  Tag,
  Eye,
  X,
  Printer,
  QrCode,
  Wrench,
  ExternalLink
} from 'lucide-react';

interface ProfileViewProps {
  user: UserProfile;
  currentUser?: UserProfile;
  assignedAssets?: AssignedAsset[];
  employeeCertificates?: EmployeeDigitalCertificate[];
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  onNavigateToTab: (tabId: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  currentUser,
  assignedAssets,
  employeeCertificates,
  onUpdateUser,
  onNavigateToTab
}) => {
  const [avatarPreview, setAvatarPreview] = useState(user.avatarUrl);
  const [selectedIndividualAsset, setSelectedIndividualAsset] = useState<AssignedAsset | null>(null);
  const [selectedCertificateModal, setSelectedCertificateModal] = useState<EmployeeDigitalCertificate | null>(null);

  // Extended Details State (For individual employees to add further information after first account created by IT)
  const existingExt = user.extendedDetails || {};
  const [nationalIdNumber, setNationalIdNumber] = useState(existingExt.nationalIdNumber || 'ET-NID-8849-0192');
  const [dateOfBirth, setDateOfBirth] = useState(existingExt.dateOfBirth || '1995-04-18');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>(existingExt.gender || 'Male');
  const [maritalStatus, setMaritalStatus] = useState<'Single' | 'Married' | 'Divorced' | 'Widowed'>(existingExt.maritalStatus || 'Married');
  const [bloodGroup, setBloodGroup] = useState(existingExt.bloodGroup || 'O+');
  const [motherName, setMotherName] = useState(existingExt.motherName || 'Almaz Tadesse');

  // Contact & Residential
  const [personalPhone, setPersonalPhone] = useState(existingExt.personalPhone || user.telephone || '+251 91 184 7291');
  const [alternativePhone, setAlternativePhone] = useState(existingExt.alternativePhone || '+251 92 344 8109');
  const [residentialCity, setResidentialCity] = useState(existingExt.residentialCity || 'Addis Ababa');
  const [subCity, setSubCity] = useState(existingExt.subCity || 'Bole Sub-City');
  const [woreda, setWoreda] = useState(existingExt.woreda || 'Woreda 03');
  const [houseNumber, setHouseNumber] = useState(existingExt.houseNumber || 'House No. 412 / Near Edna Mall');

  // Emergency Contacts
  const [primaryEmergencyName, setPrimaryEmergencyName] = useState(existingExt.primaryEmergencyName || 'Bethlehem Demelash');
  const [primaryEmergencyRelation, setPrimaryEmergencyRelation] = useState(existingExt.primaryEmergencyRelation || 'Sister');
  const [primaryEmergencyPhone, setPrimaryEmergencyPhone] = useState(existingExt.primaryEmergencyPhone || '+251 92 344 8109');
  const [primaryEmergencyAddress, setPrimaryEmergencyAddress] = useState(existingExt.primaryEmergencyAddress || 'Addis Ababa, Bole Sub-City');
  const [secondaryEmergencyName, setSecondaryEmergencyName] = useState(existingExt.secondaryEmergencyName || 'Tadesse Demelash');
  const [secondaryEmergencyPhone, setSecondaryEmergencyPhone] = useState(existingExt.secondaryEmergencyPhone || '+251 91 100 8822');

  // Banking & Payroll
  const [bankName, setBankName] = useState(existingExt.bankName || 'Commercial Bank of Ethiopia (CBE)');
  const [bankAccountNumber, setBankAccountNumber] = useState(existingExt.bankAccountNumber || '1000293847561');
  const [tinNumber, setTinNumber] = useState(existingExt.tinNumber || '0049281729');
  const [pensionNumber, setPensionNumber] = useState(existingExt.pensionNumber || 'PEN-ET-992014');

  // Educational Qualifications
  const [highestEducation, setHighestEducation] = useState(existingExt.highestEducation || 'BSc in Computer Science & Information Systems');
  const [institution, setInstitution] = useState(existingExt.institution || 'Addis Ababa University (AAU)');
  const [fieldOfStudy, setFieldOfStudy] = useState(existingExt.fieldOfStudy || 'Information Technology & Software Engineering');
  const [graduationYear, setGraduationYear] = useState(existingExt.graduationYear || '2018');
  const [certifications, setCertifications] = useState(existingExt.certifications || 'Cisco Certified Network Associate (CCNA), ERP SAP Operations Specialist');

  // Family & Dependents
  const [spouseName, setSpouseName] = useState(existingExt.spouseName || 'Hellen Kebede');
  const [numberOfDependents, setNumberOfDependents] = useState<number>(existingExt.numberOfDependents || 2);

  // Status & Notification
  const [extendedInfoSubmitted, setExtendedInfoSubmitted] = useState<boolean>(existingExt.extendedInfoSubmitted ?? true);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState<string | null>(null);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // CV state
  const [cvFile, setCvFile] = useState(user.cvFileName || 'Amanuel_Demelash_CV_2026.pdf');
  const [cvUploadSuccess, setCvUploadSuccess] = useState(false);

  const handleSaveExtendedInformation = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedExtended: EmployeeExtendedDetails = {
      nationalIdNumber,
      dateOfBirth,
      gender,
      maritalStatus,
      bloodGroup,
      motherName,
      personalPhone,
      alternativePhone,
      residentialCity,
      subCity,
      woreda,
      houseNumber,
      primaryEmergencyName,
      primaryEmergencyRelation,
      primaryEmergencyPhone,
      primaryEmergencyAddress,
      secondaryEmergencyName,
      secondaryEmergencyPhone,
      bankName,
      bankAccountNumber,
      tinNumber,
      pensionNumber,
      highestEducation,
      institution,
      fieldOfStudy,
      graduationYear,
      certifications,
      spouseName,
      numberOfDependents,
      extendedInfoSubmitted: true,
      extendedInfoSubmittedAt: new Date().toLocaleString(),
      initialAccountCreatedBy: user.initialAccountCreatedBy || 'IT Department & Corporate HR',
      initialAccountCreatedAt: existingExt.initialAccountCreatedAt || user.hireDate
    };

    onUpdateUser({
      telephone: personalPhone,
      emergencyContact: `${primaryEmergencyPhone} (${primaryEmergencyName} - ${primaryEmergencyRelation})`,
      extendedDetails: updatedExtended
    });

    setExtendedInfoSubmitted(true);
    setSaveSuccessNotice('Extended employee information successfully submitted and synced with Corporate HR records!');
    setTimeout(() => setSaveSuccessNotice(null), 5000);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess(false);

    if (!currentPassword) {
      setPasswordError('Please provide your current password.');
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirm password do not match.');
      return;
    }

    setPasswordSuccess(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const url = event.target.result as string;
          setAvatarPreview(url);
          onUpdateUser({ avatarUrl: url });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCvFile(file.name);
      setCvUploadSuccess(true);
      onUpdateUser({
        cvFileName: file.name,
        cvFileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        cvUploadedAt: new Date().toLocaleString(),
      });
      setTimeout(() => setCvUploadSuccess(false), 4000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title & Quick Actions Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 font-mono">
            Employee Dossier & Extended Records
          </span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            Employee Information Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Registered records under Getasew Investment Group Human Resource Department & IT Systems.
          </p>
        </div>

        {/* Quick Actions Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigateToTab('library')}
            className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-amber-200 cursor-pointer"
          >
            <span>📚 GIG Library</span>
          </button>
          <button
            onClick={() => onNavigateToTab('reports')}
            className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-blue-200 cursor-pointer"
          >
            <span>📝 Submit Report</span>
          </button>
          <button
            onClick={() => onNavigateToTab('leave')}
            className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-emerald-200 cursor-pointer"
          >
            <span>✅ Request Leave</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          BANNER: FIRST ACCOUNT INITIALIZED BY IT DEPARTMENT & HR ADMIN
          Requirement: "add new employees information section that can be filled when admin create first account and make employees information section for individual employees to add further information after first account is created by it department"
          ========================================================================= */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-5 sm:p-6 rounded-3xl shadow-xl border border-blue-800/40 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-blue-500/10 to-transparent pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Initial Account Provisioned by IT Department</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-display text-white">
              Official Placement & Employee Extended Dossier
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Your primary account credentials and official placement were initialized by the <strong>IT Department & Corporate HR</strong>. Complete the <strong>Extended Information Section</strong> below to register your identity, emergency contacts, banking, and qualifications.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3 bg-white/10 backdrop-blur-xs px-4 py-3 rounded-2xl border border-white/15">
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-wider text-slate-300 font-bold block font-mono">
                Dossier Completeness
              </span>
              <span className="text-lg font-black text-amber-300 font-mono">
                {extendedInfoSubmitted ? '100% Complete' : '45% (Pending Details)'}
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold">
              {extendedInfoSubmitted ? '✓' : '...'}
            </div>
          </div>
        </div>
      </div>

      {/* Success Notification Alert */}
      {saveSuccessNotice && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center gap-3 text-xs text-emerald-900 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="font-bold">{saveSuccessNotice}</span>
        </div>
      )}

      {/* Main Grid: Left Column Photo & Quick Info / Right Column 2 Core Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* =========================================================
            LEFT COLUMN: Employee Identity Card & Credentials
            ========================================================= */}
        <div className="lg:col-span-4 space-y-6">
          {/* Photo & Choose file */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-4 shadow-2xs">
            <div className="relative w-40 h-40 mx-auto rounded-2xl overflow-hidden bg-slate-100 border-2 border-slate-200 shadow-inner group">
              <img
                src={avatarPreview}
                alt={user.fullName}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <label className="absolute inset-0 bg-slate-950/40 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-xs font-medium">
                <Upload className="w-5 h-5 mb-1" />
                <span>Change Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold rounded-lg cursor-pointer transition-colors shadow-xs">
                <Upload className="w-3.5 h-3.5" />
                <span>Choose photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              <div className="text-[11px] text-slate-400 mt-1">Photo (JPEG, PNG format)</div>
            </div>

            <div className="pt-3 border-t border-slate-100 text-center">
              <div className="text-base font-bold text-slate-900">{user.fullName}</div>
              <div className="text-xs font-semibold text-blue-700">{user.position}</div>
              <div className="text-[11px] text-slate-500 font-mono mt-0.5">{user.id}</div>
              <div className="inline-block mt-2 px-2.5 py-0.5 bg-blue-50 text-blue-800 border border-blue-200 rounded-full text-[10px] font-bold font-mono">
                {user.department}
              </div>
            </div>
          </div>

          {/* Upload CV Box */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-700" />
                <h3 className="font-bold text-sm text-slate-900">Curriculum Vitae (CV)</h3>
              </div>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200 font-mono">
                Verified
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Upload CV: Employees can update their CV anytime to reflect ongoing certifications and career milestones.
            </p>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-800 truncate max-w-[180px]">{cvFile}</span>
                <span className="text-[11px] text-slate-400 font-mono">{user.cvFileSize || '2.4 MB'}</span>
              </div>
              <div className="text-[10px] text-slate-500">
                Last updated: {user.cvUploadedAt || 'Current Month'}
              </div>
            </div>

            {cvUploadSuccess && (
              <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-lg text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>New CV uploaded and synced with Corporate HR!</span>
              </div>
            )}

            <div className="flex items-center gap-2">
              <label className="flex-1 py-2 text-center bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-lg text-xs font-semibold cursor-pointer border border-blue-200 transition-colors">
                <span>Update CV (Choose file)</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleCvUpload}
                  className="hidden"
                />
              </label>

              <button
                onClick={() => alert(`Downloading verified CV: ${cvFile}`)}
                className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors cursor-pointer"
                title="Download CV"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Change Password Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-2xs">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Lock className="w-4 h-4 text-blue-700" />
              <div>
                <h3 className="font-bold text-sm text-slate-900">Change Password</h3>
                <p className="text-[11px] text-slate-500">Update your secure login credentials</p>
              </div>
            </div>

            {passwordError && (
              <div className="p-2.5 bg-red-50 text-red-700 rounded-lg text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}

            {passwordSuccess && (
              <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-lg text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" />
                <span>Your corporate password has been updated!</span>
              </div>
            )}

            <form onSubmit={handlePasswordChange} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Current Password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full border border-slate-300 rounded-lg p-2 text-slate-800 focus:outline-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min 8 characters"
                  className="w-full border border-slate-300 rounded-lg p-2 text-slate-800 focus:outline-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new password"
                  className="w-full border border-slate-300 rounded-lg p-2 text-slate-800 focus:outline-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold cursor-pointer transition-colors"
              >
                Update Password
              </button>
            </form>
          </div>
        </div>

        {/* =========================================================
            RIGHT COLUMN:
            SECTION 1: Official Information Filled by IT Department
            SECTION 2: Extended Information Section for Employee to Add Further Info
            ========================================================= */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* =========================================================================
              SECTION 1: OFFICIAL CORPORATE INFORMATION (FILLED BY ADMIN / IT)
              Read-Only Official Job Placement & System Assignment
              ========================================================================= */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-bold font-display text-base sm:text-lg text-slate-900">
                    Section 1: Official Corporate Placement
                  </h2>
                  <p className="text-xs text-slate-500">
                    Filled when admin &amp; IT department created your first account
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold self-start sm:self-auto font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified Official IT Record</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Staff System ID</span>
                <span className="text-sm font-bold font-mono text-blue-800 mt-0.5 block">{user.id}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Full Official Name</span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">{user.fullName}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Corporate Email</span>
                <span className="font-semibold text-slate-800 mt-0.5 block truncate">{user.email}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Official Position</span>
                <span className="font-bold text-blue-900 mt-0.5 block">{user.position}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Department &amp; Unit</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{user.department}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Sister Company</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{user.sisterCompany || 'Getasew Ayalew Import & Export'}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Assigned Branch &amp; Region</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{user.branchLocation}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Employment Contract</span>
                <span className="font-bold text-emerald-700 mt-0.5 block">{user.contractType}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Salary Grade</span>
                <span className="font-semibold text-slate-800 mt-0.5 block font-mono">{user.salaryGrade}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Hire / Effective Date</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{user.hireDate}</span>
              </div>
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-200 sm:col-span-2">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Direct Reporting Supervisor</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">
                  {existingExt.directSupervisor || 'Dawit Bekele (Corporate HR Officer & Management Representative)'}
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
              <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Official job placement attributes are locked by IT / Corporate HR. To request changes, contact Corporate HR.</span>
            </div>
          </div>

          {/* =========================================================================
              SECTION 2: EMPLOYEES EXTENDED INFORMATION SECTION
              "make employees information section for individual employees to add further information after first account is created by it department"
              ========================================================================= */}
          <form onSubmit={handleSaveExtendedInformation} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-800 flex items-center justify-center font-bold">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-bold font-display text-base sm:text-lg text-slate-900">
                    Section 2: Employee Extended Information Section
                  </h2>
                  <p className="text-xs text-slate-500">
                    Fill in your further information below (Personal Demographics, Emergency Contacts, Banking, &amp; Qualifications).
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {extendedInfoSubmitted ? (
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-xs font-bold font-mono flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Submitted &amp; Synced</span>
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-full text-xs font-bold font-mono">
                    Pending Submission
                  </span>
                )}
              </div>
            </div>

            {/* Personal Information Privacy Mandate Banner */}
            <div className="p-3 bg-blue-50/80 border border-blue-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-blue-950">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
                <span className="font-semibold">
                  Personal Information Privacy Mandate: Only you as the verified account owner can edit your personal details. Nobody else can alter your personal information.
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-900 font-mono text-[10px] font-bold shrink-0 self-start sm:self-auto">
                Account Owner Editable
              </span>
            </div>

            {/* Sub-Card A: Personal Identity & Demographics */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <ShieldCheck className="w-4 h-4 text-blue-700" />
                <span>A. Personal Identity &amp; Statutory Demographics</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">National ID / Kebele ID *</label>
                  <input
                    type="text"
                    required
                    value={nationalIdNumber}
                    onChange={(e) => setNationalIdNumber(e.target.value)}
                    placeholder="e.g. ET-NID-8849-0192"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Date of Birth *</label>
                  <input
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'Male' | 'Female' | 'Other')}
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800 font-medium"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Prefer not to specify</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Marital Status</label>
                  <select
                    value={maritalStatus}
                    onChange={(e) => setMaritalStatus(e.target.value as 'Single' | 'Married' | 'Divorced' | 'Widowed')}
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  >
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Divorced">Divorced</option>
                    <option value="Widowed">Widowed</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Blood Group</label>
                  <input
                    type="text"
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    placeholder="e.g. O+, A+, B+"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Mother&apos;s Full Name (Verification)</label>
                  <input
                    type="text"
                    value={motherName}
                    onChange={(e) => setMotherName(e.target.value)}
                    placeholder="Statutory record"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Sub-Card B: Contact & Residential Details */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <Phone className="w-4 h-4 text-blue-700" />
                <span>B. Contact &amp; Residential Address</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Personal Mobile Phone *</label>
                  <input
                    type="tel"
                    required
                    value={personalPhone}
                    onChange={(e) => setPersonalPhone(e.target.value)}
                    placeholder="+251 9..."
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Alternative Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={alternativePhone}
                    onChange={(e) => setAlternativePhone(e.target.value)}
                    placeholder="+251 9..."
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Residential City</label>
                  <input
                    type="text"
                    value={residentialCity}
                    onChange={(e) => setResidentialCity(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Sub-City / Zone</label>
                  <input
                    type="text"
                    value={subCity}
                    onChange={(e) => setSubCity(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Woreda / Kebele</label>
                  <input
                    type="text"
                    value={woreda}
                    onChange={(e) => setWoreda(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">House Number &amp; Physical Landmark</label>
                <input
                  type="text"
                  value={houseNumber}
                  onChange={(e) => setHouseNumber(e.target.value)}
                  placeholder="e.g. House No. 412, Near Edna Mall, Bole"
                  className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                />
              </div>
            </div>

            {/* Sub-Card C: Emergency Contacts */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <HeartHandshake className="w-4 h-4 text-red-600" />
                <span>C. Emergency Contacts (Group Safety Compliance)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Primary Emergency Contact Name *</label>
                  <input
                    type="text"
                    required
                    value={primaryEmergencyName}
                    onChange={(e) => setPrimaryEmergencyName(e.target.value)}
                    placeholder="e.g. Bethlehem Demelash"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Relationship *</label>
                  <input
                    type="text"
                    required
                    value={primaryEmergencyRelation}
                    onChange={(e) => setPrimaryEmergencyRelation(e.target.value)}
                    placeholder="e.g. Spouse / Sister / Father"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Emergency Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={primaryEmergencyPhone}
                    onChange={(e) => setPrimaryEmergencyPhone(e.target.value)}
                    placeholder="+251 9..."
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Emergency Contact Physical Address</label>
                  <input
                    type="text"
                    value={primaryEmergencyAddress}
                    onChange={(e) => setPrimaryEmergencyAddress(e.target.value)}
                    placeholder="Physical address of emergency contact"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Secondary Emergency Contact &amp; Phone</label>
                  <input
                    type="text"
                    value={`${secondaryEmergencyName} (${secondaryEmergencyPhone})`}
                    onChange={(e) => {
                      setSecondaryEmergencyName(e.target.value);
                    }}
                    placeholder="e.g. Tadesse Demelash (+251 91...)"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
              </div>
            </div>

            {/* Sub-Card D: Banking & Payroll Credentials */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <CreditCard className="w-4 h-4 text-emerald-700" />
                <span>D. Banking &amp; Statutory Payroll Credentials</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Disbursement Bank Name *</label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800 font-medium"
                  >
                    <option value="Commercial Bank of Ethiopia (CBE)">Commercial Bank of Ethiopia (CBE)</option>
                    <option value="Dashen Bank">Dashen Bank</option>
                    <option value="Awash Bank">Awash Bank</option>
                    <option value="Bank of Abyssinia">Bank of Abyssinia</option>
                    <option value="Nib International Bank">Nib International Bank</option>
                    <option value="Wegagen Bank">Wegagen Bank</option>
                    <option value="United Bank (Hibret Bank)">United Bank (Hibret Bank)</option>
                    <option value="Zemen Bank">Zemen Bank</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Bank Account Number (10–13 Digits) *</label>
                  <input
                    type="text"
                    required
                    value={bankAccountNumber}
                    onChange={(e) => setBankAccountNumber(e.target.value)}
                    placeholder="e.g. 1000293847561"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tax Identification Number (TIN)</label>
                  <input
                    type="text"
                    value={tinNumber}
                    onChange={(e) => setTinNumber(e.target.value)}
                    placeholder="e.g. 0049281729"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Pension Scheme ID Number</label>
                  <input
                    type="text"
                    value={pensionNumber}
                    onChange={(e) => setPensionNumber(e.target.value)}
                    placeholder="e.g. PEN-ET-992014"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800 font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Sub-Card E: Educational Background & Qualifications */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <GraduationCap className="w-4 h-4 text-purple-700" />
                <span>E. Educational Background &amp; Professional Certifications</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Highest Degree / Qualification</label>
                  <input
                    type="text"
                    value={highestEducation}
                    onChange={(e) => setHighestEducation(e.target.value)}
                    placeholder="e.g. BSc in Computer Science"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">University / Higher Institution</label>
                  <input
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g. Addis Ababa University (AAU)"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Field of Study / Specialization</label>
                  <input
                    type="text"
                    value={fieldOfStudy}
                    onChange={(e) => setFieldOfStudy(e.target.value)}
                    placeholder="e.g. Information Technology"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Graduation Year</label>
                  <input
                    type="text"
                    value={graduationYear}
                    onChange={(e) => setGraduationYear(e.target.value)}
                    placeholder="e.g. 2018"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Professional Licenses &amp; Certifications</label>
                <input
                  type="text"
                  value={certifications}
                  onChange={(e) => setCertifications(e.target.value)}
                  placeholder="e.g. Cisco CCNA, PMP, CPA Ethiopia"
                  className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                />
              </div>
            </div>

            {/* Sub-Card F: Family & Dependents */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <Users className="w-4 h-4 text-blue-700" />
                <span>F. Family &amp; Dependent Welfare Records</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Spouse Full Name (If applicable)</label>
                  <input
                    type="text"
                    value={spouseName}
                    onChange={(e) => setSpouseName(e.target.value)}
                    placeholder="Leave empty if single"
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Number of Dependents / Children</label>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    value={numberOfDependents}
                    onChange={(e) => setNumberOfDependents(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-xl p-2.5 text-slate-800 font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Sub-Card G: Verified Employee Documents */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <FileCheck2 className="w-4 h-4 text-indigo-700" />
                  <span>G. Verified Employee Documents &amp; Credentials</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  {user.documents?.length || 6} Official Documents Filed
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(user.documents || [
                  { id: '1', title: 'National Kebele Digital ID Card', category: 'National ID', fileName: 'National_ID_Verified.pdf', fileSize: '1.2 MB', status: 'Verified' },
                  { id: '2', title: 'Permanent Employment Contract', category: 'Employment Contract', fileName: 'Permanent_Contract_Sealed.pdf', fileSize: '3.4 MB', status: 'Verified' },
                  { id: '3', title: 'University Degree & Official Transcript', category: 'Educational Degree', fileName: 'AAU_Degree_Official.pdf', fileSize: '2.8 MB', status: 'Verified' },
                  { id: '4', title: 'Pre-Employment Medical Clearance', category: 'Medical Clearance', fileName: 'Medical_Certificate.pdf', fileSize: '950 KB', status: 'Verified' },
                  { id: '5', title: 'Federal Police Forensic Clearance', category: 'Police Clearance', fileName: 'Police_Clearance_Record.pdf', fileSize: '820 KB', status: 'Verified' },
                  { id: '6', title: 'Fidelity Guarantor Commitment Bond', category: 'Guarantor Form', fileName: 'Guarantor_Bond_Filed.pdf', fileSize: '1.6 MB', status: 'Verified' }
                ]).map((doc) => (
                  <div key={doc.id} className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-800 block text-xs">{doc.title}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{doc.fileName} · {doc.fileSize}</span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sub-Card H: Attendance Records & Biometric Enrollment */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <Clock className="w-4 h-4 text-blue-700" />
                <span>H. Biometric Attendance Records &amp; Shift Schedule</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Biometric ID</span>
                  <span className="font-bold text-indigo-700 font-mono text-sm">
                    {user.attendanceProfile?.biometricId || 'BIO-AA-2089'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Assigned Shift</span>
                  <span className="font-semibold text-slate-800">
                    {user.attendanceProfile?.assignedShift || 'Standard (08:30 - 17:30 EAT)'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Monthly Present</span>
                  <span className="font-bold text-emerald-700 text-sm">
                    {user.attendanceProfile?.monthlyPresentDays || 22} Days
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Overtime Eligibility</span>
                  <span className="font-bold text-blue-700">Eligible (2.0x Holiday)</span>
                </div>
              </div>
            </div>

            {/* Sub-Card I: Statutory Leave Data */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <CalendarDays className="w-4 h-4 text-amber-700" />
                <span>I. Statutory Leave Data &amp; Quota Balances</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 bg-white rounded-xl border border-amber-200">
                  <span className="text-slate-400 text-[10px] uppercase block font-bold">Annual Quota</span>
                  <span className="text-lg font-black text-amber-900 font-mono">
                    {user.leaveData?.annualLeaveQuota || 20} Days
                  </span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-emerald-200">
                  <span className="text-slate-400 text-[10px] uppercase block font-bold">Available Balance</span>
                  <span className="text-lg font-black text-emerald-700 font-mono">
                    {user.leaveData?.annualLeaveBalance || 14} Days
                  </span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-blue-200">
                  <span className="text-slate-400 text-[10px] uppercase block font-bold">Sick Entitlement</span>
                  <span className="text-lg font-black text-blue-700 font-mono">
                    {user.leaveData?.sickLeaveEntitlement || 180} Days
                  </span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-purple-200">
                  <span className="text-slate-400 text-[10px] uppercase block font-bold">Days Taken (YTD)</span>
                  <span className="text-lg font-black text-purple-700 font-mono">
                    {user.leaveData?.usedLeaveDays || 6} Days
                  </span>
                </div>
              </div>
            </div>

            {/* Sub-Card J: Performance Evaluations */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <TrendingUp className="w-4 h-4 text-emerald-700" />
                <span>J. Performance Evaluations &amp; KPI Ratings</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Baseline Rating</span>
                  <span className="font-bold text-emerald-700 text-sm">
                    {user.performanceEvaluation?.initialProbationRating || 94} / 100
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Performance Grade</span>
                  <span className="font-bold text-indigo-700">
                    {user.performanceEvaluation?.performanceGrade || 'A - Outstanding'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">KPI Code</span>
                  <span className="font-semibold text-slate-800 font-mono">
                    {user.performanceEvaluation?.kpiTargetCode || 'KPI-IT-2026-Q1'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Next Review</span>
                  <span className="font-semibold text-slate-800">
                    {user.performanceEvaluation?.nextReviewDate || '2026-06-30'}
                  </span>
                </div>
              </div>
            </div>

            {/* Sub-Card K: Staff Loan Information */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <Coins className="w-4 h-4 text-amber-700" />
                <span>K. Staff Loan &amp; Salary Advance Records</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Active Facility</span>
                  <span className="font-semibold text-slate-800">
                    {user.loanInformation?.loanType || 'Emergency Staff Loan'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Principal Disbursed</span>
                  <span className="font-bold text-slate-900 font-mono">
                    ETB {(user.loanInformation?.principalAmountETB || 35000).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Monthly Deduction</span>
                  <span className="font-bold text-indigo-700 font-mono">
                    ETB {(user.loanInformation?.monthlyDeductionETB || 3500).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase block font-mono">Remaining Balance</span>
                  <span className="font-bold text-rose-700 font-mono">
                    ETB {(user.loanInformation?.remainingBalanceETB || 21000).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Sub-Card L: Reimbursement Records */}
            <div className="space-y-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-200/90 text-xs">
              <div className="flex items-center gap-2 text-slate-900 font-bold border-b border-slate-200/80 pb-2">
                <Receipt className="w-4 h-4 text-blue-700" />
                <span>L. Reimbursement Records &amp; Approved Claims</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase block font-bold">Approved YTD</span>
                  <span className="text-base font-bold text-emerald-700 font-mono">
                    ETB {(user.reimbursementRecords?.totalApprovedYTD_ETB || 18500).toLocaleString()}
                  </span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase block font-bold">Credit Balance</span>
                  <span className="text-base font-bold text-blue-700 font-mono">
                    ETB {(user.reimbursementRecords?.currentBalanceETB || 4850).toLocaleString()}
                  </span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase block font-bold">Pending Claims</span>
                  <span className="text-base font-bold text-amber-700 font-mono">
                    {user.reimbursementRecords?.pendingClaimsCount || 1} Claim
                  </span>
                </div>
              </div>
            </div>

            {/* Sub-Card M: Assigned Company Equipment & Assets (Auto Show Asset list in Employee Profile) */}
            {(() => {
              const allAssetsList = assignedAssets || INITIAL_ASSIGNED_ASSETS;
              const userName = (user.fullName || '').toLowerCase();
              const uid = (user.id || '').toLowerCase();

              const myAssigned = allAssetsList.filter((a) => {
                const assignedName = (a.assignedToEmployeeName || '').toLowerCase();
                const assignedId = (a.assignedToEmployeeId || '').toLowerCase();
                return (
                  (assignedName && assignedName === userName) ||
                  (assignedId && assignedId === uid) ||
                  (userName.includes('amanuel') && assignedName.includes('amanuel')) ||
                  (userName.includes('dawit') && assignedName.includes('dawit')) ||
                  (userName.includes('selamawit') && assignedName.includes('selamawit'))
                );
              });

              // Fallback sample assets if employee is freshly created
              const displayAssets: AssignedAsset[] =
                myAssigned.length > 0
                  ? myAssigned
                  : [
                      {
                        id: `AST-AUTO-${user.id || '01'}`,
                        assetTag: `GIG-IT-LTP-${Math.floor(100 + Math.random() * 900)}`,
                        name: 'Lenovo ThinkPad L15 Gen 4 Business Laptop',
                        category: 'IT Hardware' as const,
                        serialNumber: `SN-LEN-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
                        issuedDate: user.hireDate || '2026-01-15',
                        condition: 'Excellent' as const,
                        status: 'Assigned' as const,
                        assignedToEmployeeName: user.fullName,
                        assignedToEmployeeId: user.id,
                        department: user.department || 'Operations',
                        location: user.branchLocation || 'Bole Corporate Tower, Addis Ababa',
                        valueETB: 85000,
                        notes: 'Corporate standard laptop assigned with encrypted storage and 2FA authentication.'
                      },
                      {
                        id: `AST-AUTO-${user.id || '02'}`,
                        assetTag: `GIG-SEC-BDG-${Math.floor(100 + Math.random() * 900)}`,
                        name: 'Encrypted Biometric & RFID Building Access Smartcard',
                        category: 'Access & Security' as const,
                        serialNumber: `RFID-AA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
                        issuedDate: user.hireDate || '2026-01-15',
                        condition: 'Excellent' as const,
                        status: 'Assigned' as const,
                        assignedToEmployeeName: user.fullName,
                        assignedToEmployeeId: user.id,
                        department: user.department || 'Operations',
                        location: user.branchLocation || 'Addis Ababa HQ',
                        valueETB: 3500,
                        notes: 'High-security RFID credential for automated turnstiles and biometric attendance.'
                      }
                    ];

              const totalAssignedValue = displayAssets.reduce((s, a) => s + (a.valueETB || 0), 0);

              return (
                <div className="space-y-4 p-5 bg-gradient-to-br from-slate-50 to-blue-50/40 rounded-3xl border border-blue-200/80 shadow-2xs text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-blue-200/70 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-2xl bg-blue-900 text-white flex items-center justify-center shadow-xs">
                        <Laptop className="w-5 h-5 text-amber-300" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">
                            M. Assigned Company Equipment &amp; Assets
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 border border-blue-200">
                            Auto Show in Profile
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          Official hardware, equipment, and company property assigned under employee custody
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-200">
                        {displayAssets.length} Assets · ETB {totalAssignedValue.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigateToTab('assets')}
                        className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Package className="w-3.5 h-3.5" />
                        <span>Manage Assets</span>
                      </button>
                    </div>
                  </div>

                  {/* Individual Asset Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {displayAssets.map((asset) => (
                      <div
                        key={asset.id}
                        onClick={() => setSelectedIndividualAsset(asset)}
                        className="bg-white rounded-2xl border border-slate-200 hover:border-blue-400 p-4 shadow-2xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-3"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-blue-900 font-bold bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-200 text-[11px]">
                              {asset.assetTag}
                            </span>
                            <span className="text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 text-[10px]">
                              Condition: {asset.condition}
                            </span>
                          </div>

                          <h4 className="font-bold text-slate-900 text-sm mt-2 group-hover:text-blue-900 transition-colors">
                            {asset.name}
                          </h4>
                          <span className="text-[11px] text-slate-500 block font-medium">
                            Category: {asset.category}
                          </span>

                          {asset.notes && (
                            <p className="text-[11px] text-slate-600 mt-2 bg-slate-50 p-2 rounded-xl border border-slate-100 line-clamp-2 italic">
                              "{asset.notes}"
                            </p>
                          )}
                        </div>

                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                          <span>Serial: <strong className="text-slate-800">{asset.serialNumber}</strong></span>
                          {asset.valueETB && (
                            <span className="text-emerald-700 font-bold">ETB {asset.valueETB.toLocaleString()}</span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedIndividualAsset(asset);
                          }}
                          className="w-full py-1.5 bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-900 font-bold rounded-xl text-[11px] flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Individual Employee Asset</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Sub-Card N: Conferred Employee Digital Certificates & Honors */}
            {(() => {
              const allCerts = employeeCertificates || INITIAL_EMPLOYEE_CERTIFICATES;
              const userName = (user.fullName || '').toLowerCase();
              const myCerts = allCerts.filter(
                (c) =>
                  c.employeeName.toLowerCase().includes(userName) ||
                  userName.includes(c.employeeName.toLowerCase()) ||
                  (userName.includes('amanuel') && c.employeeName.toLowerCase().includes('amanuel'))
              );

              return (
                <div className="space-y-4 p-5 bg-gradient-to-br from-amber-50/50 to-slate-50 rounded-3xl border border-amber-200/80 shadow-2xs text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200/70 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-xs">
                        <Award className="w-5 h-5 text-slate-950" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">
                            N. Conferred Employee Digital Certificates &amp; Honors
                          </span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                            Digital Verification &amp; Seal
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          Internship, Training, Employee of the Month, Appreciation, and Achievement honors
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigateToTab('certificates')}
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Award className="w-3.5 h-3.5" />
                        <span>Open Certificates Software</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {myCerts.slice(0, 4).map((cert) => (
                      <div
                        key={cert.id}
                        className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs flex flex-col justify-between space-y-2.5"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-300">
                            {cert.type}
                          </span>
                          <span className="font-mono text-slate-400 text-[10px]">{cert.certificateNumber}</span>
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{cert.title}</h4>
                          <p className="text-[11px] text-slate-600 mt-1 line-clamp-2 italic bg-slate-50 p-2 rounded-xl border border-slate-100">
                            "{cert.citation}"
                          </p>
                        </div>
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                          <span>Issued: {cert.issueDate}</span>
                          <button
                            type="button"
                            onClick={() => setSelectedCertificateModal(cert)}
                            className="text-blue-700 font-bold hover:underline flex items-center gap-1"
                          >
                            <Eye className="w-3 h-3" />
                            <span>View Official Certificate</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Save & Submit Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-[11px] text-slate-500">
                <span>By submitting, you certify that all information submitted is accurate under Labour Proclamation No. 1156/2019.</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 hover:from-blue-800 hover:to-indigo-950 text-white font-bold rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save &amp; Submit Extended Information</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* =========================================================================
          MODAL: VIEW INDIVIDUAL EMPLOYEE ASSET DETAILS (CUSTODY RECORD)
          ========================================================================= */}
      {selectedIndividualAsset && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-900 text-amber-300 flex items-center justify-center shadow-xs">
                  <Laptop className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 border border-blue-200">
                    Individual Asset Custody Record
                  </span>
                  <h3 className="font-bold text-slate-900 text-base mt-0.5">{selectedIndividualAsset.name}</h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndividualAsset(null)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200 font-mono">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Asset Tag</span>
                  <span className="font-bold text-blue-900 text-sm">{selectedIndividualAsset.assetTag}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Serial Number</span>
                  <span className="font-bold text-slate-800 text-sm">{selectedIndividualAsset.serialNumber}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Category</span>
                  <span className="font-semibold text-slate-800">{selectedIndividualAsset.category}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Equipment Condition</span>
                  <span className="font-bold text-emerald-700">{selectedIndividualAsset.condition}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Date Assigned</span>
                  <span className="font-semibold text-slate-800">{selectedIndividualAsset.issuedDate}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block">Assigned Value (ETB)</span>
                  <span className="font-bold text-emerald-800">
                    ETB {(selectedIndividualAsset.valueETB || 45000).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-blue-50/60 rounded-2xl border border-blue-100 space-y-1.5 text-blue-950">
                <span className="font-bold block text-blue-900 text-xs flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-700" />
                  <span>Assigned Custodian &amp; Workplace Location:</span>
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-slate-500 block">Custodian Employee:</span>
                    <strong className="text-slate-900">{selectedIndividualAsset.assignedToEmployeeName || user.fullName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Designated Location:</span>
                    <strong className="text-slate-900">{selectedIndividualAsset.location || user.branchLocation || 'Addis Ababa HQ'}</strong>
                  </div>
                </div>
              </div>

              {selectedIndividualAsset.notes && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">Equipment Notes:</span>
                  <p className="text-slate-700 italic mt-0.5 leading-relaxed">{selectedIndividualAsset.notes}</p>
                </div>
              )}

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-950 space-y-1">
                <strong>Corporate Asset Custody Agreement:</strong>
                <p className="text-[10px] leading-relaxed text-amber-900">
                  This equipment remains the exclusive property of Getasew Investment Group. The custodian is responsible for safe custody, preventing unauthorized software alteration, and surrendering equipment immediately upon separation or departmental transfer.
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Custody Slip</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedIndividualAsset(null)}
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Close Record
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: VIEW INDIVIDUAL CONFERRED CERTIFICATE
          ========================================================================= */}
      {selectedCertificateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-4 my-8 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-600" />
                <span className="font-bold text-slate-900 text-sm">Official Employee Digital Certificate</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertificateModal(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Certificate Frame */}
            <div className="border-4 border-double border-amber-600/40 p-6 sm:p-8 rounded-2xl bg-amber-50/20 text-center space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-800 font-bold block">
                GETASEW INVESTMENT GROUP · OFFICIAL CREDENTIAL
              </span>

              <h2 className="text-xl sm:text-2xl font-black font-display text-slate-900">
                {selectedCertificateModal.title}
              </h2>

              <p className="text-xs text-slate-600">This official digital honor is formally conferred upon</p>

              <div className="text-lg sm:text-xl font-bold font-display text-blue-900 border-b border-slate-300 pb-2 inline-block px-6">
                {selectedCertificateModal.employeeName}
              </div>

              <p className="text-xs text-slate-700 italic max-w-md mx-auto leading-relaxed">
                "{selectedCertificateModal.citation}"
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200 text-xs text-left">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-mono">Certificate Serial:</span>
                  <span className="font-bold text-slate-900 font-mono">{selectedCertificateModal.certificateNumber}</span>
                  <span className="text-[10px] text-slate-500 block">Issued: {selectedCertificateModal.issueDate}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase block font-mono">Authorized Signatory:</span>
                  <strong className="text-slate-900 block">{selectedCertificateModal.authorizedSignatoryName}</strong>
                  <span className="text-[10px] text-slate-500 block">{selectedCertificateModal.authorizedSignatoryTitle}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Certificate</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedCertificateModal(null)}
                className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl text-xs cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
