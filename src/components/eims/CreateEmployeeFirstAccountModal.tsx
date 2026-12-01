import React, { useState } from 'react';
import { GIGLogo } from '../common/GIGLogo';
import {
  RegionalStaffRecord,
  UserProfile,
  UserRole,
  EmployeeDocument,
  EmployeeAttendanceProfile,
  EmployeeLeaveData,
  EmployeePerformanceEvaluation,
  EmployeeLoanRecord,
  EmployeeReimbursementRecord
} from '../../types';
import { SISTER_COMPANIES } from '../../data/mockData';
import {
  User,
  Mail,
  Lock,
  Building2,
  Briefcase,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MapPin,
  CreditCard,
  X,
  ShieldCheck,
  UserCheck,
  Copy,
  Check,
  FileText,
  Clock,
  CalendarDays,
  TrendingUp,
  Coins,
  Receipt,
  UploadCloud,
  FileCheck2,
  Plus,
  Trash2,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

interface CreateEmployeeFirstAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccountCreated: (staffRecord: RegionalStaffRecord, userProfile: UserProfile) => void;
}

type TabType =
  | 'personal'
  | 'documents'
  | 'login'
  | 'company'
  | 'attendance'
  | 'leave'
  | 'performance'
  | 'loans'
  | 'reimbursements';

const TABS: { id: TabType; label: string; icon: React.ElementType; step: number }[] = [
  { id: 'personal', label: '1. Personal Details', icon: User, step: 1 },
  { id: 'documents', label: '2. Documents', icon: FileText, step: 2 },
  { id: 'login', label: '3. Account Login', icon: Lock, step: 3 },
  { id: 'company', label: '4. Company Details', icon: Building2, step: 4 },
  { id: 'attendance', label: '5. Attendance Records', icon: Clock, step: 5 },
  { id: 'leave', label: '6. Leave Data', icon: CalendarDays, step: 6 },
  { id: 'performance', label: '7. Evaluations', icon: TrendingUp, step: 7 },
  { id: 'loans', label: '8. Loan Info', icon: Coins, step: 8 },
  { id: 'reimbursements', label: '9. Reimbursements', icon: Receipt, step: 9 }
];

export const CreateEmployeeFirstAccountModal: React.FC<CreateEmployeeFirstAccountModalProps> = ({
  isOpen,
  onClose,
  onAccountCreated
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('personal');

  // 1. Personal Details
  const [fullName, setFullName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('1996-05-12');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [maritalStatus, setMaritalStatus] = useState<'Single' | 'Married' | 'Divorced' | 'Widowed'>('Single');
  const [nationalIdNumber, setNationalIdNumber] = useState('ETH-ID-');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [motherName, setMotherName] = useState('');
  const [personalPhone, setPersonalPhone] = useState('+251 91 ');
  const [alternativePhone, setAlternativePhone] = useState('+251 92 ');
  const [residentialCity, setResidentialCity] = useState('Addis Ababa');
  const [subCity, setSubCity] = useState('Bole Sub-City');
  const [woreda, setWoreda] = useState('Woreda 04');
  const [houseNumber, setHouseNumber] = useState('House No. 129/C');
  const [primaryEmergencyName, setPrimaryEmergencyName] = useState('');
  const [primaryEmergencyRelation, setPrimaryEmergencyRelation] = useState('Spouse / Sibling');
  const [primaryEmergencyPhone, setPrimaryEmergencyPhone] = useState('+251 91 ');
  const [highestEducation, setHighestEducation] = useState('Bachelor of Science (BSc)');
  const [institution, setInstitution] = useState('Addis Ababa University (AAU)');
  const [fieldOfStudy, setFieldOfStudy] = useState('Computer Science & Information Systems');
  const [graduationYear, setGraduationYear] = useState('2019');

  // 2. Employee Documents
  const [documents, setDocuments] = useState<EmployeeDocument[]>([
    {
      id: 'DOC-NEW-1',
      title: 'National Digital Kebele ID Card',
      category: 'National ID',
      fileName: 'National_ID_Copy.pdf',
      fileSize: '1.4 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'Verified',
      verifiedBy: 'HR Verification Desk',
      documentNumber: 'ETH-KEBELE-2026'
    },
    {
      id: 'DOC-NEW-2',
      title: 'Official Employment Contract (Executed)',
      category: 'Employment Contract',
      fileName: 'Signed_Employment_Contract.pdf',
      fileSize: '2.8 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'Verified',
      verifiedBy: 'Corporate Legal & HR',
      documentNumber: 'GIG-CTR-2026'
    },
    {
      id: 'DOC-NEW-3',
      title: 'University Degree & Official Transcript',
      category: 'Educational Degree',
      fileName: 'Academic_Degree_AAU.pdf',
      fileSize: '3.1 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'Verified',
      verifiedBy: 'HR Verification Desk',
      documentNumber: 'DEG-AAU-2019'
    },
    {
      id: 'DOC-NEW-4',
      title: 'Curriculum Vitae / Professional Resume',
      category: 'CV / Resume',
      fileName: 'Updated_CV_2026.pdf',
      fileSize: '1.8 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'Verified',
      verifiedBy: 'Talent Acquisition',
      documentNumber: 'CV-2026'
    },
    {
      id: 'DOC-NEW-5',
      title: 'Pre-Employment Medical Fitness Report',
      category: 'Medical Clearance',
      fileName: 'Medical_Clearance_Report.pdf',
      fileSize: '950 KB',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'Verified',
      verifiedBy: 'Occupational Health Clinic',
      documentNumber: 'MED-AA-2026'
    },
    {
      id: 'DOC-NEW-6',
      title: 'Federal Police Fingerprint & Clearance Record',
      category: 'Police Clearance',
      fileName: 'Police_Clearance_Certificate.pdf',
      fileSize: '780 KB',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'Verified',
      verifiedBy: 'Security Department',
      documentNumber: 'POL-FED-2026'
    },
    {
      id: 'DOC-NEW-7',
      title: 'Fidelity Guarantee Bond & Guarantor Commitment',
      category: 'Guarantor Form',
      fileName: 'Guarantor_Bond_Official.pdf',
      fileSize: '1.2 MB',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: 'Verified',
      verifiedBy: 'Corporate Legal Department',
      documentNumber: 'GRT-2026'
    }
  ]);

  // 3. Account Login Information
  const [employeeId, setEmployeeId] = useState(`GIG-EMP-${Math.floor(2100 + Math.random() * 800)}`);
  const [corporateEmail, setCorporateEmail] = useState('');
  const [username, setUsername] = useState('');
  const [initialPassword, setInitialPassword] = useState('gig@secure2026');
  const [role, setRole] = useState<UserRole>('EMPLOYEE');
  const [forcePasswordChange, setForcePasswordChange] = useState(true);
  const [twoFactorRequired, setTwoFactorRequired] = useState(true);

  // 4. Company Details
  const [sisterCompany, setSisterCompany] = useState('Getasew Ayalew Import and Export');
  const [department, setDepartment] = useState('Information Technology & Systems');
  const [positionTitle, setPositionTitle] = useState('');
  const [branchLocation, setBranchLocation] = useState('GIG Corporate Tower, Addis Ababa');
  const [region, setRegion] = useState('Addis Ababa (Corporate HQ)');
  const [hireDate, setHireDate] = useState(new Date().toISOString().split('T')[0]);
  const [contractType, setContractType] = useState<'Permanent' | 'Contract'>('Permanent');
  const [directSupervisor, setDirectSupervisor] = useState('Dawit Bekele (Corporate HR Officer)');
  const [salaryGrade, setSalaryGrade] = useState('Grade VII - Senior Technical Staff');
  const [baseSalaryETB, setBaseSalaryETB] = useState<number>(32500);
  const [hardshipAllowanceETB, setHardshipAllowanceETB] = useState<number>(0);
  const [bankName, setBankName] = useState('Commercial Bank of Ethiopia (CBE)');
  const [bankAccountNumber, setBankAccountNumber] = useState('1000');
  const [tinNumber, setTinNumber] = useState('00');
  const [pensionNumber, setPensionNumber] = useState('PEN-ETH-');

  // 5. Attendance Records
  const [biometricId, setBiometricId] = useState(`BIO-AA-${Math.floor(2000 + Math.random() * 8000)}`);
  const [assignedShift, setAssignedShift] = useState('Standard Day Shift (08:30 - 17:30 EAT)');
  const [workingDays, setWorkingDays] = useState('Monday - Friday (Full), Saturday (Alternate Half)');
  const [deviceLocation, setDeviceLocation] = useState('Corporate Tower Gate A Turnstile Reader');
  const [initialAttendanceStatus, setInitialAttendanceStatus] = useState<'Present' | 'On Leave' | 'Official Travel' | 'Probation'>('Present');
  const [overtimeEligible, setOvertimeEligible] = useState(true);

  // 6. Leave Data
  const [annualLeaveQuota, setAnnualLeaveQuota] = useState(18); // 16 - 30 days based on Ethiopian Labour Proclamation No. 1156/2019
  const [annualLeaveBalance, setAnnualLeaveBalance] = useState(18);
  const [sickLeaveEntitlement, setSickLeaveEntitlement] = useState(180); // 6 months tiered per Proclamation
  const [maternityPaternityDays, setMaternityPaternityDays] = useState(3);
  const [bereavementDays, setBereavementDays] = useState(3);

  // 7. Performance Evaluations
  const [initialProbationRating, setInitialProbationRating] = useState(88);
  const [probationGoal, setProbationGoal] = useState('Complete 60-day operational onboarding, system certification, and departmental workflow setup');
  const [kpiTargetCode, setKpiTargetCode] = useState('KPI-2026-Q2-INIT');
  const [evaluator, setEvaluator] = useState('Dawit Bekele (Corporate HR Officer)');
  const [nextReviewDate, setNextReviewDate] = useState('2026-06-30');
  const [performanceGrade, setPerformanceGrade] = useState<'A - Outstanding' | 'B - Commendable' | 'C - Satisfactory' | 'Under Review'>('B - Commendable');

  // 8. Loan Information
  const [hasActiveLoan, setHasActiveLoan] = useState(false);
  const [loanType, setLoanType] = useState<'Salary Advance' | 'Emergency Staff Loan' | 'Housing Assistance' | 'Education Support'>('Salary Advance');
  const [principalAmountETB, setPrincipalAmountETB] = useState(15000);
  const [monthlyDeductionETB, setMonthlyDeductionETB] = useState(3000);
  const [loanRepaymentTenure, setLoanRepaymentTenure] = useState(5);
  const [loanStatus, setLoanStatus] = useState<'None' | 'Pending HR' | 'Active Disbursed' | 'Fully Paid'>('None');

  // 9. Reimbursement Records
  const [authorizedReimbursements, setAuthorizedReimbursements] = useState<string[]>([
    'Field Per Diem Allowance',
    'Fuel & Transport Commute',
    'Emergency Office Discretionary Spares',
    'Official Mobile Airtime Allowance'
  ]);
  const [initialReimbursementCreditETB, setInitialReimbursementCreditETB] = useState(5000);

  // Submission State
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [createdSummary, setCreatedSummary] = useState<{ email: string; pass: string; name: string; id: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  // Auto-generate email and username when full name changes
  const handleNameChange = (val: string) => {
    setFullName(val);
    if (val.trim()) {
      const parts = val.trim().toLowerCase().split(' ');
      const cleanParts = parts.filter(p => p.length > 0);
      if (cleanParts.length > 1) {
        setCorporateEmail(`${cleanParts[0]}.${cleanParts[1]}@getasewinvestment.com`);
        setUsername(`${cleanParts[0]}.${cleanParts[1]}`);
      } else {
        setCorporateEmail(`${cleanParts[0]}@getasewinvestment.com`);
        setUsername(cleanParts[0]);
      }
    }
  };

  // Quick Autofill Comprehensive Profile (fills all 9 categories with realistic Ethiopian corporate data)
  const handleAutofillCompleteProfile = () => {
    const demoNames = [
      { name: 'Kidist Worku', mother: 'Tirhas Gebre', dob: '1997-03-22', pos: 'Senior Financial Analyst & Tax Auditor', dept: 'Finance & Treasury Management', salary: 38000, company: 'Getasew Ayalew Import and Export', id: 'ETH-ID-88419201' },
      { name: 'Yared Tsegaye', mother: 'Almaz Assefa', dob: '1994-08-14', pos: 'Logistics Fleet Dispatch & Telematics Specialist', dept: 'Operations & Engineering Management', salary: 34000, company: 'PGM Sustainable Harvest Marketing PLC', id: 'ETH-ID-77382019' },
      { name: 'Bethlehem Haile', mother: 'Marta Tesfaye', dob: '1998-11-05', pos: 'Enterprise ERP Database Administrator', dept: 'Information Technology & Systems', salary: 42000, company: 'Getasew Investment Group Corporate', id: 'ETH-ID-66291033' }
    ];
    const pick = demoNames[Math.floor(Math.random() * demoNames.length)];
    
    handleNameChange(pick.name);
    setMotherName(pick.mother);
    setDateOfBirth(pick.dob);
    setPositionTitle(pick.pos);
    setDepartment(pick.dept);
    setBaseSalaryETB(pick.salary);
    setSisterCompany(pick.company);
    setNationalIdNumber(pick.id);
    setPersonalPhone('+251 91 245 8892');
    setPrimaryEmergencyName(`Ato Tesfaye (Father of ${pick.name.split(' ')[0]})`);
    setPrimaryEmergencyPhone('+251 92 119 4038');
    setBankAccountNumber(`1000${Math.floor(100000000 + Math.random() * 900000000)}`);
    setTinNumber(`00${Math.floor(10000000 + Math.random() * 90000000)}`);
    setPensionNumber(`PEN-ETH-${Math.floor(10000 + Math.random() * 90000)}`);
    setHasActiveLoan(true);
    setLoanStatus('Active Disbursed');
    setPrincipalAmountETB(20000);
    setMonthlyDeductionETB(2500);
    setLoanRepaymentTenure(8);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !corporateEmail.trim() || !positionTitle.trim()) {
      setErrorMsg('Please complete required fields (Full Name, Job Title, and Corporate Email).');
      return;
    }

    const finalUsername = username || corporateEmail.split('@')[0] || fullName.toLowerCase().replace(/\s+/g, '.');

    // Build Attendance Profile
    const attendanceProfileData: EmployeeAttendanceProfile = {
      biometricId,
      assignedShift,
      workingDays,
      deviceLocation,
      initialStatus: initialAttendanceStatus,
      overtimeEligible,
      standardCheckInTime: '08:30',
      standardCheckOutTime: '17:30',
      monthlyPresentDays: 22,
      monthlyLateMinutes: 0
    };

    // Build Leave Data
    const leaveDataRecord: EmployeeLeaveData = {
      annualLeaveQuota: Number(annualLeaveQuota),
      annualLeaveBalance: Number(annualLeaveBalance),
      sickLeaveEntitlement: Number(sickLeaveEntitlement),
      sickLeaveBalance: Number(sickLeaveEntitlement),
      maternityPaternityDays: Number(maternityPaternityDays),
      bereavementEmergencyDays: Number(bereavementDays),
      usedLeaveDays: 0,
      leaveYear: new Date().getFullYear()
    };

    // Build Performance Evaluation
    const performanceEvaluationData: EmployeePerformanceEvaluation = {
      initialProbationRating: Number(initialProbationRating),
      probationGoal,
      kpiTargetCode,
      quarterlyScore: Number(initialProbationRating),
      evaluator,
      lastEvaluationDate: hireDate,
      nextReviewDate,
      performanceGrade,
      strengthsNotes: 'Profile initialized during official organization employee onboarding with standard baseline competencies.'
    };

    // Build Loan Information
    const loanInfoData: EmployeeLoanRecord = {
      hasActiveLoan,
      loanType: hasActiveLoan ? loanType : undefined,
      principalAmountETB: hasActiveLoan ? Number(principalAmountETB) : 0,
      disbursedDate: hasActiveLoan ? hireDate : undefined,
      monthlyDeductionETB: hasActiveLoan ? Number(monthlyDeductionETB) : 0,
      repaidAmountETB: 0,
      remainingBalanceETB: hasActiveLoan ? Number(principalAmountETB) : 0,
      repaymentTenureMonths: hasActiveLoan ? Number(loanRepaymentTenure) : 0,
      approvalStatus: hasActiveLoan ? loanStatus : 'None',
      guarantorName: hasActiveLoan ? 'Corporate Staff Welfare Fund' : undefined
    };

    // Build Reimbursement Record
    const reimbursementRecordData: EmployeeReimbursementRecord = {
      eligibleCategories: authorizedReimbursements,
      currentBalanceETB: Number(initialReimbursementCreditETB),
      totalClaimedYTD_ETB: 0,
      totalApprovedYTD_ETB: 0,
      pendingClaimsCount: 0,
      latestClaim: undefined
    };

    // Build Master Staff Record
    const newStaff: RegionalStaffRecord = {
      id: employeeId,
      fullName: fullName.trim(),
      position: positionTitle.trim(),
      department,
      sisterCompany,
      branchLocation,
      region,
      hireDate,
      contractType,
      probationStatus: contractType === 'Permanent' ? 'Passed' : 'Under 60-Day Review',
      salaryGrade,
      baseSalaryETB: Number(baseSalaryETB),
      regionalHardshipAllowanceETB: Number(hardshipAllowanceETB),
      telephone: personalPhone.trim(),
      email: corporateEmail.trim().toLowerCase(),
      avatarUrl: gender === 'Female'
        ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
        : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      status: 'Active',
      biometricId,
      initialAccountCreatedBy: 'IT Department & Corporate HR',
      extendedInfoStatus: 'Completed',
      directSupervisor,
      initialPassword,
      // 9 Categories Data
      documents,
      attendanceProfile: attendanceProfileData,
      leaveData: leaveDataRecord,
      performanceEvaluation: performanceEvaluationData,
      loanInformation: loanInfoData,
      reimbursementRecords: reimbursementRecordData,
      extendedDetails: {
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
        bankName,
        bankAccountNumber,
        tinNumber,
        pensionNumber,
        highestEducation,
        institution,
        fieldOfStudy,
        graduationYear,
        extendedInfoSubmitted: true,
        extendedInfoSubmittedAt: new Date().toISOString(),
        initialAccountCreatedBy: 'IT Department & Corporate HR',
        directSupervisor
      }
    };

    // Build User Profile for login
    const newUser: UserProfile = {
      id: employeeId,
      fullName: fullName.trim(),
      username: finalUsername,
      email: corporateEmail.trim().toLowerCase(),
      telephone: personalPhone.trim(),
      emergencyContact: `${primaryEmergencyPhone} (${primaryEmergencyName} - ${primaryEmergencyRelation})`,
      department,
      position: positionTitle.trim(),
      hireDate,
      contractType,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
      avatarUrl: newStaff.avatarUrl,
      role,
      salaryGrade,
      branchLocation,
      sisterCompany,
      initialAccountCreatedBy: 'IT Department & Corporate HR',
      initialPassword,
      documents,
      attendanceProfile: attendanceProfileData,
      leaveData: leaveDataRecord,
      performanceEvaluation: performanceEvaluationData,
      loanInformation: loanInfoData,
      reimbursementRecords: reimbursementRecordData,
      extendedDetails: newStaff.extendedDetails
    };

    onAccountCreated(newStaff, newUser);
    setCreatedSummary({
      email: corporateEmail.trim().toLowerCase(),
      pass: initialPassword,
      name: fullName.trim(),
      id: employeeId
    });
    setIsSubmitted(true);
  };

  const handleCopyCredentials = () => {
    if (!createdSummary) return;
    navigator.clipboard.writeText(
      `Official EIMS Access Credentials:\nEmployee ID: ${createdSummary.id}\nName: ${createdSummary.name}\nEmail: ${createdSummary.email}\nPassword: ${createdSummary.pass}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const currentTabIndex = TABS.findIndex((t) => t.id === activeTab);
  const handleNextTab = () => {
    if (currentTabIndex < TABS.length - 1) {
      setActiveTab(TABS[currentTabIndex + 1].id);
    }
  };
  const handlePrevTab = () => {
    if (currentTabIndex > 0) {
      setActiveTab(TABS[currentTabIndex - 1].id);
    }
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-5xl w-full shadow-2xl border border-slate-200 relative my-6 flex flex-col max-h-[92vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Top Header */}
        <div className="px-6 py-5 border-b border-slate-200 bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-400/30 text-amber-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Comprehensive Employee Addition System
                </span>
                <span className="text-[10px] bg-indigo-500/30 text-indigo-200 px-2 py-0.5 rounded-full border border-indigo-400/30">
                  9 Core Categories
                </span>
              </div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                Add New Organization Employee & Initialize Dossier
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isSubmitted && (
              <button
                type="button"
                onClick={handleAutofillCompleteProfile}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition shadow-sm"
                title="Autofill all 9 categories with realistic Ethiopian corporate data for instant testing"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Quick Autofill Sample
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 9 Category Tabs Navigation Bar */}
        {!isSubmitted && (
          <div className="border-b border-slate-200 bg-slate-50/90 px-4 py-2 flex items-center gap-1 overflow-x-auto shrink-0 scrollbar-none">
            {TABS.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                  }`}
                >
                  <TabIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Modal Body / Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {errorMsg && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {isSubmitted && createdSummary ? (
            /* Submission Success Screen */
            <div className="py-8 px-4 max-w-lg mx-auto text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Employee Successfully Registered!
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  All 9 categories of employee details (Personal, Documents, Login, Company, Attendance, Leave, Performance, Loans, and Reimbursements) have been stored in the Organization Master Registry.
                </p>
              </div>

              {/* Credential Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-3 shadow-inner">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-slate-700">Official Access Credentials</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    Active Account
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Employee ID</span>
                    <span className="font-mono font-bold text-slate-800">{createdSummary.id}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Full Name</span>
                    <span className="font-semibold text-slate-800">{createdSummary.name}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-400 block text-[10px] uppercase">Corporate Login Email</span>
                    <span className="font-mono font-semibold text-indigo-700 bg-indigo-50 px-2 py-1 rounded-md block border border-indigo-100">
                      {createdSummary.email}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-slate-400 block text-[10px] uppercase">Initial Secure Password</span>
                    <span className="font-mono font-semibold text-slate-800 bg-white px-2 py-1 rounded-md block border border-slate-200">
                      {createdSummary.pass}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 justify-center pt-2">
                <button
                  type="button"
                  onClick={handleCopyCredentials}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-sm"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Credentials Copied to Clipboard!' : 'Copy Login Credentials'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shadow-sm"
                >
                  Return to Staff Directory
                </button>
              </div>
            </div>
          ) : (
            /* Multi-Category Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* TAB 1: PERSONAL DETAILS */}
              {activeTab === 'personal' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <User className="w-4 h-4 text-indigo-600" />
                      1. Personal Details & Identity
                    </h4>
                    <p className="text-xs text-slate-500">
                      Primary biological, national identification, and residential information.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                    <div className="md:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">
                        Full Name (Grandfather name inclusive) *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => handleNameChange(e.target.value)}
                        placeholder="e.g. Kidist Worku Haile"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Gender *</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value as any)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Date of Birth</label>
                      <input
                        type="date"
                        value={dateOfBirth}
                        onChange={(e) => setDateOfBirth(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Marital Status</label>
                      <select
                        value={maritalStatus}
                        onChange={(e) => setMaritalStatus(e.target.value as any)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      >
                        <option value="Single">Single</option>
                        <option value="Married">Married</option>
                        <option value="Divorced">Divorced</option>
                        <option value="Widowed">Widowed</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Blood Group</label>
                      <select
                        value={bloodGroup}
                        onChange={(e) => setBloodGroup(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      >
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">National Kebele / Fayda ID Number</label>
                      <input
                        type="text"
                        value={nationalIdNumber}
                        onChange={(e) => setNationalIdNumber(e.target.value)}
                        placeholder="ETH-ID-XXXXXXX"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Mother's Full Name</label>
                      <input
                        type="text"
                        value={motherName}
                        onChange={(e) => setMotherName(e.target.value)}
                        placeholder="e.g. Almaz Tadesse"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Personal Phone Number</label>
                      <input
                        type="text"
                        value={personalPhone}
                        onChange={(e) => setPersonalPhone(e.target.value)}
                        placeholder="+251 91 --- ----"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Alternative Phone</label>
                      <input
                        type="text"
                        value={alternativePhone}
                        onChange={(e) => setAlternativePhone(e.target.value)}
                        placeholder="+251 92 --- ----"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Residential City</label>
                      <input
                        type="text"
                        value={residentialCity}
                        onChange={(e) => setResidentialCity(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Sub-City & Woreda</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={subCity}
                          onChange={(e) => setSubCity(e.target.value)}
                          placeholder="Sub-City"
                          className="w-1/2 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                        <input
                          type="text"
                          value={woreda}
                          onChange={(e) => setWoreda(e.target.value)}
                          placeholder="Woreda"
                          className="w-1/2 px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">House Number</label>
                      <input
                        type="text"
                        value={houseNumber}
                        onChange={(e) => setHouseNumber(e.target.value)}
                        placeholder="House No."
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-xs font-bold text-slate-700 block mb-2">Emergency Contact</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block font-medium text-slate-600 mb-1">Contact Name</label>
                        <input
                          type="text"
                          value={primaryEmergencyName}
                          onChange={(e) => setPrimaryEmergencyName(e.target.value)}
                          placeholder="Emergency person name"
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-slate-600 mb-1">Relationship</label>
                        <input
                          type="text"
                          value={primaryEmergencyRelation}
                          onChange={(e) => setPrimaryEmergencyRelation(e.target.value)}
                          placeholder="Spouse / Parent / Sibling"
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-medium text-slate-600 mb-1">Emergency Phone</label>
                        <input
                          type="text"
                          value={primaryEmergencyPhone}
                          onChange={(e) => setPrimaryEmergencyPhone(e.target.value)}
                          placeholder="+251 91 --- ----"
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: EMPLOYEE DOCUMENTS */}
              {activeTab === 'documents' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-indigo-600" />
                        2. Employee Documents & Digital Verification
                      </h4>
                      <p className="text-xs text-slate-500">
                        Required credential files, certified copies, and background compliance records.
                      </p>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      {documents.length} Required Documents Registered
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {documents.map((doc, idx) => (
                      <div
                        key={doc.id}
                        className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/60 flex items-start justify-between gap-3 hover:bg-slate-50 transition"
                      >
                        <div className="flex items-start gap-2.5">
                          <div className="p-2 rounded-xl bg-white border border-slate-200 text-indigo-600 shrink-0 shadow-2xs">
                            <FileCheck2 className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-800 block">
                              {doc.title}
                            </span>
                            <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
                              <span className="font-mono text-slate-600">{doc.fileName}</span>
                              <span>•</span>
                              <span>{doc.fileSize}</span>
                            </div>
                            <div className="text-[10px] text-slate-400 mt-1">
                              Ref: {doc.documentNumber} | Verified by: {doc.verifiedBy}
                            </div>
                          </div>
                        </div>

                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                          {doc.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl border-2 border-dashed border-slate-200 bg-white text-center hover:border-indigo-400 transition cursor-pointer">
                    <UploadCloud className="w-8 h-8 text-indigo-500 mx-auto mb-1" />
                    <span className="text-xs font-bold text-slate-700 block">
                      Drag & Drop Additional Documents or Certificates
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Supports PDF, PNG, JPG, DOCX (Max 25MB each)
                    </span>
                  </div>
                </div>
              )}

              {/* TAB 3: ACCOUNT LOGIN INFORMATION */}
              {activeTab === 'login' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <Lock className="w-4 h-4 text-indigo-600" />
                      3. Account Login & Access Credentials
                    </h4>
                    <p className="text-xs text-slate-500">
                      Enterprise single sign-on corporate credentials, permissions, and initial password.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Official Employee ID *</label>
                      <input
                        type="text"
                        value={employeeId}
                        onChange={(e) => setEmployeeId(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Corporate Work Email *</label>
                      <input
                        type="email"
                        value={corporateEmail}
                        onChange={(e) => setCorporateEmail(e.target.value)}
                        placeholder="name.surname@getasewinvestment.com"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Username (LDAP / ERP ID)</label>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="name.surname"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-mono"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Initial Temporary Password *</label>
                      <input
                        type="text"
                        value={initialPassword}
                        onChange={(e) => setInitialPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-mono"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">System Role Tier *</label>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as UserRole)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium"
                      >
                        <option value="EMPLOYEE">EMPLOYEE (Standard Self-Service Workspace)</option>
                        <option value="MANAGER">MANAGER (Departmental Operations & Approvals)</option>
                        <option value="HR_ADMIN">HR_ADMIN (Corporate Human Resources Operations)</option>
                        <option value="CEO">CEO (Executive Board & Strategic Oversight)</option>
                      </select>
                    </div>

                    <div className="flex flex-col justify-center space-y-2 pt-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={forcePasswordChange}
                          onChange={(e) => setForcePasswordChange(e.target.checked)}
                          className="rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-xs text-slate-700 font-medium">
                          Force password change on initial login
                        </span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={twoFactorRequired}
                          onChange={(e) => setTwoFactorRequired(e.target.checked)}
                          className="rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-xs text-slate-700 font-medium">
                          Enforce Two-Factor Authentication (SMS / Email OTP)
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: COMPANY DETAILS */}
              {activeTab === 'company' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-indigo-600" />
                      4. Company Details & Organizational Placement
                    </h4>
                    <p className="text-xs text-slate-500">
                      Corporate entity assignment, branch, salary grade, direct reporting manager, and statutory payroll codes.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                    <div className="md:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">Sister Company / Legal Entity *</label>
                      <select
                        value={sisterCompany}
                        onChange={(e) => setSisterCompany(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium"
                      >
                        {SISTER_COMPANIES.map((sc) => (
                          <option key={sc.id} value={sc.name}>
                            {sc.name} ({sc.type})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Department *</label>
                      <select
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      >
                        <option value="Information Technology & Systems">Information Technology & Systems</option>
                        <option value="Operations & Engineering Management">Operations & Engineering Management</option>
                        <option value="Finance & Treasury Management">Finance & Treasury Management</option>
                        <option value="Corporate Human Resources">Corporate Human Resources</option>
                        <option value="Commodity Quality & Grading">Commodity Quality & Grading</option>
                        <option value="Logistics & Fleet Dispatch">Logistics & Fleet Dispatch</option>
                        <option value="Legal & Regulatory Compliance">Legal & Regulatory Compliance</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Official Job Title / Position *</label>
                      <input
                        type="text"
                        value={positionTitle}
                        onChange={(e) => setPositionTitle(e.target.value)}
                        placeholder="e.g. Senior Network Operations Engineer"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Branch Location</label>
                      <input
                        type="text"
                        value={branchLocation}
                        onChange={(e) => setBranchLocation(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Region / Zone</label>
                      <input
                        type="text"
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Date of Joining / Hire Date</label>
                      <input
                        type="date"
                        value={hireDate}
                        onChange={(e) => setHireDate(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Contract Type</label>
                      <select
                        value={contractType}
                        onChange={(e) => setContractType(e.target.value as any)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      >
                        <option value="Permanent">Permanent (Indefinite Tenure)</option>
                        <option value="Contract">Fixed-Term Contract (Renewable)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Direct Supervisor / Manager</label>
                      <input
                        type="text"
                        value={directSupervisor}
                        onChange={(e) => setDirectSupervisor(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Salary Grade Scale</label>
                      <select
                        value={salaryGrade}
                        onChange={(e) => setSalaryGrade(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      >
                        <option value="Grade V - Junior Specialist">Grade V - Junior Specialist</option>
                        <option value="Grade VI - Professional Officer">Grade VI - Professional Officer</option>
                        <option value="Grade VII - Senior Technical Staff">Grade VII - Senior Technical Staff</option>
                        <option value="Grade VIII - Lead Specialist">Grade VIII - Lead Specialist</option>
                        <option value="Grade IX - Senior Department Head">Grade IX - Senior Department Head</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Base Monthly Salary (ETB) *</label>
                      <input
                        type="number"
                        value={baseSalaryETB}
                        onChange={(e) => setBaseSalaryETB(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-bold text-slate-800"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Regional Hardship Allowance (ETB)</label>
                      <input
                        type="number"
                        value={hardshipAllowanceETB}
                        onChange={(e) => setHardshipAllowanceETB(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Disbursement Bank</label>
                      <input
                        type="text"
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Bank Account Number</label>
                      <input
                        type="text"
                        value={bankAccountNumber}
                        onChange={(e) => setBankAccountNumber(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Taxpayer ID (TIN)</label>
                      <input
                        type="text"
                        value={tinNumber}
                        onChange={(e) => setTinNumber(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Social Pension Number</label>
                      <input
                        type="text"
                        value={pensionNumber}
                        onChange={(e) => setPensionNumber(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: ATTENDANCE RECORDS */}
              {activeTab === 'attendance' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-indigo-600" />
                      5. Attendance Records & Biometric Enrollment
                    </h4>
                    <p className="text-xs text-slate-500">
                      Biometric punch terminal assignment, shift working hours, and time-tracking policies.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Biometric Scanner Device ID *</label>
                      <input
                        type="text"
                        value={biometricId}
                        onChange={(e) => setBiometricId(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono font-bold text-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Assigned Operational Shift</label>
                      <input
                        type="text"
                        value={assignedShift}
                        onChange={(e) => setAssignedShift(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Working Days Schedule</label>
                      <input
                        type="text"
                        value={workingDays}
                        onChange={(e) => setWorkingDays(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Primary Biometric Reader Location</label>
                      <input
                        type="text"
                        value={deviceLocation}
                        onChange={(e) => setDeviceLocation(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Initial Attendance Status</label>
                      <select
                        value={initialAttendanceStatus}
                        onChange={(e) => setInitialAttendanceStatus(e.target.value as any)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium"
                      >
                        <option value="Present">Present (Active in biometric logs)</option>
                        <option value="Probation">Probation (Under initial orientation)</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Official Travel">Official Travel</option>
                      </select>
                    </div>

                    <div className="flex items-center pt-5">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={overtimeEligible}
                          onChange={(e) => setOvertimeEligible(e.target.checked)}
                          className="rounded text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-xs text-slate-700 font-semibold">
                          Overtime Pay Eligible (per Ethiopian Labour Law rates)
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: LEAVE DATA */}
              {activeTab === 'leave' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-indigo-600" />
                      6. Leave Data & Statutory Quotas
                    </h4>
                    <p className="text-xs text-slate-500">
                      Statutory leave day allocations according to Ethiopian Labour Proclamation No. 1156/2019.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                      <span className="text-xs font-bold text-amber-900 block mb-1">Annual Leave Quota</span>
                      <input
                        type="number"
                        value={annualLeaveQuota}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setAnnualLeaveQuota(v);
                          setAnnualLeaveBalance(v);
                        }}
                        className="w-full px-3 py-2 border border-amber-300 rounded-xl font-bold text-lg text-amber-900 bg-white"
                      />
                      <span className="text-[10px] text-amber-700 block mt-1">16 working days minimum + seniority</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                      <span className="text-xs font-bold text-emerald-900 block mb-1">Available Balance</span>
                      <input
                        type="number"
                        value={annualLeaveBalance}
                        onChange={(e) => setAnnualLeaveBalance(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-emerald-300 rounded-xl font-bold text-lg text-emerald-900 bg-white"
                      />
                      <span className="text-[10px] text-emerald-700 block mt-1">Ready for current year utilization</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200">
                      <span className="text-xs font-bold text-blue-900 block mb-1">Sick Leave Entitlement</span>
                      <input
                        type="number"
                        value={sickLeaveEntitlement}
                        onChange={(e) => setSickLeaveEntitlement(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-blue-300 rounded-xl font-bold text-lg text-blue-900 bg-white"
                      />
                      <span className="text-[10px] text-blue-700 block mt-1">Up to 6 months tiered allowance</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200">
                      <span className="text-xs font-bold text-purple-900 block mb-1">Maternity / Paternity</span>
                      <input
                        type="number"
                        value={maternityPaternityDays}
                        onChange={(e) => setMaternityPaternityDays(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-purple-300 rounded-xl font-bold text-lg text-purple-900 bg-white"
                      />
                      <span className="text-[10px] text-purple-700 block mt-1">120 days (Maternity) / 3 days (Paternity)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 7: PERFORMANCE EVALUATIONS */}
              {activeTab === 'performance' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-indigo-600" />
                      7. Performance Evaluations & KPI Objectives
                    </h4>
                    <p className="text-xs text-slate-500">
                      Probationary milestones, quarterly evaluation rating scales, and assigned supervisor reviewer.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Baseline Probation Score (out of 100)</label>
                      <input
                        type="number"
                        value={initialProbationRating}
                        onChange={(e) => setInitialProbationRating(Number(e.target.value))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">KPI Target Code</label>
                      <input
                        type="text"
                        value={kpiTargetCode}
                        onChange={(e) => setKpiTargetCode(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Performance Grade</label>
                      <select
                        value={performanceGrade}
                        onChange={(e) => setPerformanceGrade(e.target.value as any)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-semibold text-indigo-700"
                      >
                        <option value="A - Outstanding">A - Outstanding</option>
                        <option value="B - Commendable">B - Commendable</option>
                        <option value="C - Satisfactory">C - Satisfactory</option>
                        <option value="Under Review">Under Review</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-slate-700 mb-1">Initial Milestone Goal</label>
                      <input
                        type="text"
                        value={probationGoal}
                        onChange={(e) => setProbationGoal(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Scheduled Review Date</label>
                      <input
                        type="date"
                        value={nextReviewDate}
                        onChange={(e) => setNextReviewDate(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 8: LOAN INFORMATION */}
              {activeTab === 'loans' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <Coins className="w-4 h-4 text-indigo-600" />
                      8. Loan Information & Salary Advance Facilities
                    </h4>
                    <p className="text-xs text-slate-500">
                      Company staff credit, salary advances, monthly payroll deductions, and recovery terms.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasActiveLoan}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setHasActiveLoan(checked);
                          setLoanStatus(checked ? 'Active Disbursed' : 'None');
                        }}
                        className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">
                          Employee Has Initial Staff Loan or Approved Salary Advance
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Enable to record existing company assistance or setup deduction schedule.
                        </span>
                      </div>
                    </label>
                  </div>

                  {hasActiveLoan && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs pt-2">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Facility Type</label>
                        <select
                          value={loanType}
                          onChange={(e) => setLoanType(e.target.value as any)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        >
                          <option value="Salary Advance">Salary Advance (Short Term)</option>
                          <option value="Emergency Staff Loan">Emergency Staff Loan</option>
                          <option value="Housing Assistance">Housing Assistance Loan</option>
                          <option value="Education Support">Educational & Tuition Loan</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Principal Amount (ETB)</label>
                        <input
                          type="number"
                          value={principalAmountETB}
                          onChange={(e) => setPrincipalAmountETB(Number(e.target.value))}
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Monthly Deduction (ETB)</label>
                        <input
                          type="number"
                          value={monthlyDeductionETB}
                          onChange={(e) => setMonthlyDeductionETB(Number(e.target.value))}
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold text-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">Tenure (Months)</label>
                        <input
                          type="number"
                          value={loanRepaymentTenure}
                          onChange={(e) => setLoanRepaymentTenure(Number(e.target.value))}
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 9: REIMBURSEMENT RECORDS */}
              {activeTab === 'reimbursements' && (
                <div className="space-y-4 animate-in fade-in duration-150">
                  <div className="border-b border-slate-100 pb-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <Receipt className="w-4 h-4 text-indigo-600" />
                      9. Reimbursement Records & Expense Policies
                    </h4>
                    <p className="text-xs text-slate-500">
                      Authorized operational expense categories, per diem entitlement, and claim limits.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-2">
                        Authorized Expense Reimbursement Categories
                      </label>
                      <div className="space-y-2 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                        {[
                          'Field Per Diem Allowance',
                          'Fuel & Transport Commute',
                          'Emergency Office Discretionary Spares',
                          'Official Mobile Airtime Allowance',
                          'Medical Outpatient Prescription Reimbursement',
                          'Professional Certification Exam Sponsorship'
                        ].map((cat) => {
                          const isSelected = authorizedReimbursements.includes(cat);
                          return (
                            <label key={cat} className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setAuthorizedReimbursements([...authorizedReimbursements, cat]);
                                  } else {
                                    setAuthorizedReimbursements(
                                      authorizedReimbursements.filter((c) => c !== cat)
                                    );
                                  }
                                }}
                                className="rounded text-indigo-600 focus:ring-indigo-500"
                              />
                              <span className="text-xs text-slate-700">{cat}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block font-semibold text-slate-700 mb-1">
                          Initial Reimbursement Credit Limit (ETB)
                        </label>
                        <input
                          type="number"
                          value={initialReimbursementCreditETB}
                          onChange={(e) => setInitialReimbursementCreditETB(Number(e.target.value))}
                          className="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                      </div>

                      <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-indigo-900 text-xs space-y-1">
                        <span className="font-bold block">Ethiopian Statutory Per Diem Standard:</span>
                        <p className="text-[11px] text-indigo-700 leading-relaxed">
                          Staff on regional deployments receive lodging and per diem reimbursement as approved by the Regional HR Manager and Director of Finance. Receipts must be attached to weekly expense summaries.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Bottom Controls */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  {currentTabIndex > 0 && (
                    <button
                      type="button"
                      onClick={handlePrevTab}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold transition"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>
                  )}
                  {currentTabIndex < TABS.length - 1 && (
                    <button
                      type="button"
                      onClick={handleNextTab}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-indigo-600 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition"
                    >
                      Next Step
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition shadow-md shadow-emerald-600/20"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Complete & Store All 9 Categories
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
