export type UserRole = 'EMPLOYEE' | 'MANAGER' | 'HR_ADMIN' | 'CEO' | 'IT_MANAGER';

export interface EmployeeExtendedDetails {
  // Identity & Personal Data
  nationalIdNumber?: string;
  dateOfBirth?: string;
  gender?: 'Male' | 'Female' | 'Other';
  maritalStatus?: 'Single' | 'Married' | 'Divorced' | 'Widowed';
  bloodGroup?: string;
  motherName?: string;
  
  // Contact & Residence
  personalPhone?: string;
  alternativePhone?: string;
  residentialCity?: string;
  subCity?: string;
  woreda?: string;
  houseNumber?: string;
  
  // Emergency Contacts
  primaryEmergencyName?: string;
  primaryEmergencyRelation?: string;
  primaryEmergencyPhone?: string;
  primaryEmergencyAddress?: string;
  secondaryEmergencyName?: string;
  secondaryEmergencyPhone?: string;
  
  // Banking & Statutory Payroll Info
  bankName?: string;
  bankAccountNumber?: string;
  tinNumber?: string;
  pensionNumber?: string;
  
  // Education & Qualifications
  highestEducation?: string;
  institution?: string;
  fieldOfStudy?: string;
  graduationYear?: string;
  certifications?: string;
  
  // Family & Dependents
  spouseName?: string;
  numberOfDependents?: number;
  
  // Completion Tracking
  extendedInfoSubmitted?: boolean;
  extendedInfoSubmittedAt?: string;
  initialAccountCreatedBy?: string; // 'IT Department' or 'Corporate HR'
  initialAccountCreatedAt?: string;
  directSupervisor?: string;
}

export interface EmployeeDocument {
  id: string;
  title: string;
  category: 'National ID' | 'Employment Contract' | 'Educational Degree' | 'CV / Resume' | 'Medical Clearance' | 'Police Clearance' | 'Guarantor Form' | 'Certifications';
  fileName: string;
  fileSize: string;
  uploadedAt: string;
  status: 'Verified' | 'Pending Verification' | 'Rejected';
  verifiedBy?: string;
  documentNumber?: string;
}

export interface EmployeeAttendanceProfile {
  biometricId: string;
  assignedShift: string;
  workingDays: string;
  deviceLocation: string;
  initialStatus: 'Present' | 'On Leave' | 'Official Travel' | 'Probation';
  overtimeEligible: boolean;
  standardCheckInTime: string;
  standardCheckOutTime: string;
  monthlyPresentDays?: number;
  monthlyLateMinutes?: number;
}

export interface EmployeeLeaveData {
  annualLeaveQuota: number;
  annualLeaveBalance: number;
  sickLeaveEntitlement: number;
  sickLeaveBalance: number;
  maternityPaternityDays: number;
  bereavementEmergencyDays: number;
  usedLeaveDays: number;
  leaveYear: number;
}

export interface EmployeePerformanceEvaluation {
  initialProbationRating?: number;
  probationGoal: string;
  kpiTargetCode: string;
  quarterlyScore?: number;
  evaluator: string;
  lastEvaluationDate?: string;
  nextReviewDate: string;
  performanceGrade: 'A - Outstanding' | 'B - Commendable' | 'C - Satisfactory' | 'Under Review';
  strengthsNotes?: string;
}

export interface EmployeeLoanRecord {
  hasActiveLoan: boolean;
  loanType?: 'Salary Advance' | 'Emergency Staff Loan' | 'Housing Assistance' | 'Education Support';
  principalAmountETB?: number;
  disbursedDate?: string;
  monthlyDeductionETB?: number;
  repaidAmountETB?: number;
  remainingBalanceETB?: number;
  repaymentTenureMonths?: number;
  approvalStatus: 'None' | 'Pending HR' | 'Active Disbursed' | 'Fully Paid';
  guarantorName?: string;
}

export interface EmployeeReimbursementRecord {
  eligibleCategories: string[];
  currentBalanceETB: number;
  totalClaimedYTD_ETB: number;
  totalApprovedYTD_ETB: number;
  pendingClaimsCount: number;
  latestClaim?: {
    claimNumber: string;
    category: string;
    amountETB: number;
    submittedDate: string;
    status: 'Submitted' | 'Verified' | 'Approved' | 'Disbursed';
    purpose: string;
  };
}

export interface HolidayItem {
  id: string;
  name: string;
  amharicName?: string;
  date: string; // YYYY-MM-DD
  ethiopianDate: string; // e.g. Meskerem 1, 2019 E.C.
  dayOfWeek: string;
  type: 'National Public Holiday' | 'Orthodox Christian' | 'Islamic' | 'Christian' | 'Company Holiday' | 'Regional Holiday';
  isPaid: boolean;
  isRecurring: boolean;
  description: string;
  affectedBranches: string;
  colorTheme?: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  email: string;
  telephone: string;
  emergencyContact: string;
  department: string;
  position: string;
  hireDate: string;
  contractType: 'Permanent' | 'Contract';
  memberSince: string;
  avatarUrl: string;
  cvFileName?: string;
  cvFileSize?: string;
  cvUploadedAt?: string;
  role: UserRole;
  salaryGrade: string;
  branchLocation: string;
  sisterCompany?: string;
  extendedDetails?: EmployeeExtendedDetails;
  initialAccountCreatedBy?: string;
  initialPassword?: string;
  documents?: EmployeeDocument[];
  attendanceProfile?: EmployeeAttendanceProfile;
  leaveData?: EmployeeLeaveData;
  performanceEvaluation?: EmployeePerformanceEvaluation;
  loanInformation?: EmployeeLoanRecord;
  reimbursementRecords?: EmployeeReimbursementRecord;
  assignedAssets?: AssignedAsset[];
}

export type LeaveType =
  | 'Annual leave'
  | 'Sick leave'
  | 'Maternity / Paternity'
  | 'Emergency leave'
  | 'Early departure'
  | 'Remote work request';

export type LeaveStatus =
  | 'Pending Manager'
  | 'Pending HR'
  | 'Approved'
  | 'Rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  durationDays: number;
  reason: string;
  status: LeaveStatus;
  createdAt: string;
  managerDecision?: {
    approved: boolean;
    date: string;
    approver: string;
    comment?: string;
  };
  hrDecision?: {
    approved: boolean;
    date: string;
    approver: string;
    comment?: string;
  };
}

export interface JobTask {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  assignedToName: string;
  department: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'In Progress' | 'Review' | 'Completed';
  deadline: string;
  estimatedHours: number;
  createdAt: string;
}

export interface WorkReport {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  reportType: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly Project';
  periodDate: string;
  executiveSummary: string;
  keyAchievements: string[];
  challengesEncountered: string;
  planForNextPeriod: string;
  submittedAt: string;
  status: 'Submitted' | 'Reviewed' | 'Archived';
  managerComments?: string;
}

export interface FeedbackGrievance {
  id: string;
  type: 'Comment' | 'Complaint';
  category: 'Operations' | 'Human Resources' | 'Facilities & Logistics' | 'IT & Systems' | 'Compensation & Welfare';
  subject: string;
  message: string;
  isAnonymous: boolean;
  submitterName?: string;
  submitterDepartment?: string;
  attachmentName?: string;
  submittedAt: string;
  status: 'Under Review' | 'Action Taken' | 'Escalated to Executive Board';
  managementResponse?: string;
}

export interface KPIMetric {
  id: string;
  quarter: string;
  kpiCode: string;
  description: string;
  weightage: number; // percentage
  targetScore: number;
  achievedScore: number;
  selfAssessment: number;
  managerRating: number;
  status: 'Exceeds Expectations' | 'Meets Standard' | 'Needs Attention';
}

export interface TrainingCourse {
  id: string;
  title: string;
  instructor: string;
  instructorTitle?: string;
  insertedBy?: 'IT_MANAGER' | 'CORPORATE_HR' | 'EXECUTIVE';
  category: string;
  hours: number;
  enrollmentCount: number;
  progressPercent: number;
  status: 'Available' | 'Enrolled' | 'Completed';
  certificateCode?: string;
  description?: string;
  syllabus?: string[];
  learningObjectives?: string[];
}

export interface EmployeeEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: 'Town Hall' | 'Operational Workshop' | 'Review Meeting' | 'Social & Welfare';
  description: string;
  organizer: string;
}

export interface LibraryDocument {
  id: string;
  title: string;
  category:
    | 'Self-Help & Personal Growth'
    | 'Policies & Labour Law'
    | 'SOPs & Technical Manuals'
    | 'Official Forms & Templates'
    | 'Quality & Safety (ISO)'
    | 'Corporate Reports';
  fileFormat: 'PDF' | 'DOCX' | 'XLSX' | 'BOOK';
  fileSize: string;
  updatedDate: string;
  downloadCount: number;
  description: string;
  sisterCompany?: string;
  author?: string;
  coverImageKey?: 'atomic_habits' | 'four_agreements' | 'set_boundaries' | 'crucial_conversations';
  readingTime?: string;
  keyLessons?: string[];
}

export interface PayslipRecord {
  id: string;
  month: string;
  periodYear: number;
  baseSalaryETB: number;
  transportAllowanceETB: number;
  housingAllowanceETB: number;
  performanceBonusETB: number;
  grossPayETB: number;
  incomeTaxETB: number;
  employeePensionETB: number; // 7%
  employerPensionETB: number; // 11%
  otherDeductionsETB: number;
  netPayETB: number;
  bankName: string;
  accountNumber: string;
  disbursedDate: string;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  dayOfWeek: string;
  checkIn: string;
  checkOut: string;
  workingHours: number;
  status: 'Present' | 'Late' | 'On Leave' | 'Official Travel';
  location: string;
}

export interface AssignedAsset {
  id: string;
  assetTag: string;
  name: string;
  category: 'IT Hardware' | 'Safety & PPE' | 'Access & Security' | 'Vehicle & Logistics' | 'Heavy Machinery' | 'Office Equipment';
  serialNumber: string;
  issuedDate: string;
  condition: 'Excellent' | 'Good' | 'Fair' | 'Damaged';
  assignedToEmployeeId?: string;
  assignedToEmployeeName?: string;
  department?: string;
  location?: string;
  valueETB?: number;
  status: 'Assigned' | 'Available' | 'Under Maintenance' | 'Decommissioned';
  notes?: string;
}

export interface CompanyNotice {
  id: string;
  title: string;
  date: string;
  category: 'Policy' | 'Operation' | 'Celebration' | 'Reminder';
  body: string;
  isUrgent?: boolean;
}

export type NotificationCategory =
  | 'TASK_DEADLINE'
  | 'LEAVE_APPROVAL'
  | 'ANNOUNCEMENT'
  | 'REPORT_REMINDER';

export type NotificationUrgency = 'CRITICAL' | 'URGENT' | 'STANDARD' | 'INFO';

export interface NotificationAlert {
  id: string;
  category: NotificationCategory;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  urgency: NotificationUrgency;
  targetUserId?: string; // If specific to an employee, or undefined for all
  targetRole?: UserRole[];
  linkTab: string; // Tab to navigate to (e.g. 'tasks', 'leave', 'reports', 'rules', 'library')
  referenceId?: string; // Task ID, Leave Request ID, Notice ID
  actionLabel?: string;
  snoozedUntil?: string;
  meta?: {
    deadlineDate?: string;
    daysRemaining?: number;
    hoursRemaining?: number;
    leaveType?: string;
    leaveStatus?: string;
    approver?: string;
    taskPriority?: 'High' | 'Medium' | 'Low';
    announcementCategory?: string;
    department?: string;
  };
}

export type HRDeskScope = 'CORPORATE' | 'REGIONAL';

export interface HRManagerProfile extends UserProfile {
  deskScope: HRDeskScope;
  regionAssigned: string;
  managedBranches: string[];
  headcountUnderOversight: number;
}

export interface RegionalStaffRecord {
  id: string;
  fullName: string;
  position: string;
  department: string;
  sisterCompany: string;
  branchLocation: string;
  region: string;
  hireDate: string;
  contractType: 'Permanent' | 'Contract';
  contractExpiryDate?: string;
  probationStatus: 'Passed' | 'Under 60-Day Review' | 'Completed';
  salaryGrade: string;
  baseSalaryETB: number;
  regionalHardshipAllowanceETB: number;
  telephone: string;
  email: string;
  avatarUrl: string;
  status: 'Active' | 'On Leave' | 'Transfer Pending' | 'Suspended';
  biometricId: string;
  extendedDetails?: EmployeeExtendedDetails;
  initialAccountCreatedBy?: string;
  extendedInfoStatus?: 'Completed' | 'Pending Employee Submission';
  directSupervisor?: string;
  initialPassword?: string;
  documents?: EmployeeDocument[];
  attendanceProfile?: EmployeeAttendanceProfile;
  leaveData?: EmployeeLeaveData;
  performanceEvaluation?: EmployeePerformanceEvaluation;
  loanInformation?: EmployeeLoanRecord;
  reimbursementRecords?: EmployeeReimbursementRecord;
}

export interface StaffTransferRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  currentPosition: string;
  currentBranch: string;
  currentRegion: string;
  targetBranch: string;
  targetRegion: string;
  effectiveDate: string;
  reason: string;
  relocationAllowanceETB: number;
  status: 'Pending Regional Endorsement' | 'Pending Corporate Approval' | 'Approved & Dispatched' | 'Rejected';
  regionalHREndorser?: string;
  regionalNotes?: string;
  corporateHRApprover?: string;
  corporateNotes?: string;
}

export interface HRDirectiveMessage {
  id: string;
  title: string;
  senderName: string;
  senderRole: string;
  senderScope: 'CORPORATE' | 'REGIONAL';
  targetDesks: string[];
  date: string;
  priority: 'Routine' | 'High Priority' | 'Urgent Legal Directive';
  category: 'Policy Circular' | 'Regional Manpower Requisition' | 'Compliance Audit' | 'Payroll Memo';
  message: string;
  attachments?: string[];
  status: 'Active' | 'Acknowledged' | 'Action Required';
}

export interface DisciplinaryCaseRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  branchLocation: string;
  incidentDate: string;
  offenseCategory: 'Minor Tardiness' | 'Safety & PPE Breach' | 'Reporting Insubordination' | 'Commercial Confidentiality' | 'Workplace Conduct';
  offenseSeverity: 'Minor (Verbal/1st Written)' | 'Moderate (Written Warning & Penalty)' | 'Major (Disciplinary Committee Referral)';
  proclamationArticle: string;
  description: string;
  regionalHRInvestigator: string;
  corporateHRDecision?: string;
  status: 'Under Regional Investigation' | 'Awaiting Corporate Endorsement' | 'Sanction Enacted' | 'Dismissed';
}

export interface RegionalRecruitmentVacancy {
  id: string;
  title: string;
  sisterCompany: string;
  branchLocation: string;
  department: string;
  openingsCount: number;
  applicantsCount: number;
  postedDate: string;
  deadline: string;
  salaryGrade: string;
  status: 'Open' | 'Shortlisting' | 'Regional Interviews' | 'Corporate Offer Clearance' | 'Closed';
  regionalLead: string;
}

export type ContractSigningStatus =
  | 'Draft'
  | 'Pending Regional Endorsement'
  | 'Pending Corporate HR Signature'
  | 'Pending Employee Counter-Sign'
  | 'Fully Executed & Sealed'
  | 'Expired';

export type SignatureAuditAction =
  | 'CONTRACT_CREATED'
  | 'TERMS_AMENDED'
  | 'REGIONAL_HR_ENDORSED'
  | 'CORPORATE_HR_DIGITALLY_SIGNED'
  | 'EMPLOYEE_ACKNOWLEDGED'
  | 'CORPORATE_SEAL_AFFIXED'
  | 'RENEWAL_AMENDMENT_SIGNED'
  | 'CONTRACT_TERMINATED';

export interface SignatureAuditRecord {
  id: string;
  contractId: string;
  action: SignatureAuditAction;
  actionLabel: string;
  actorName: string;
  actorTitle: string;
  actorRole: HRDeskScope | 'EMPLOYEE' | 'EXECUTIVE';
  branchLocation: string;
  timestamp: string; // ISO / EAT formatted string
  ipAddress: string;
  deviceFingerprint: string;
  signatureMethod: 'DRAWN_CANVAS' | 'CRYPTOGRAPHIC_CERTIFICATE' | 'TYPED_FORMAL' | 'CORPORATE_HR_STAMP';
  certificateHash: string; // SHA-256 hash
  verificationCode: string;
  notes?: string;
  signatureImagePreview?: string;
}

export interface DigitalSignaturePayload {
  signatureType: 'DRAWN' | 'TYPED' | 'STAMP';
  signatureDataUrl?: string;
  typedSignatureText?: string;
  fontFamily?: string;
  signerName: string;
  signerTitle: string;
  signingScope: HRDeskScope;
  branchLocation: string;
  signedAt: string;
  certificateHash: string;
  securityPinUsed: string;
}

export interface EmploymentContractRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  employeePosition: string;
  department: string;
  sisterCompany: string;
  branchLocation: string;
  region: string;
  avatarUrl: string;
  contractType: 'Permanent' | 'Contract';
  durationMonths?: number;
  startDate: string;
  expiryDate?: string;
  probationPeriodDays: number;
  probationStatus: 'Passed' | 'Under 60-Day Review' | 'Completed';
  salaryGrade: string;
  baseSalaryETB: number;
  transportAllowanceETB: number;
  regionalHardshipETB: number;
  housingAllowanceETB: number;
  grossSalaryETB: number;
  governingLaw: string;
  signingStatus: ContractSigningStatus;
  documentRef: string;
  specialCovenants?: string;
  digitalSignatures: {
    regionalHR?: DigitalSignaturePayload;
    corporateHR?: DigitalSignaturePayload;
    employee?: DigitalSignaturePayload;
  };
  officialSealApplied: boolean;
  officialSealSerial?: string;
  auditTrail: SignatureAuditRecord[];
  lastModified: string;
}

// ==========================================
// SECURITY & ROLE-BASED ACCESS CONTROL (RBAC)
// ==========================================
export type TwoFactorMethod = 'SMS_OTP' | 'EMAIL_OTP' | 'BOTH';

export interface SecuritySettings {
  inactivityTimeoutMinutes: number; // e.g. 5, 15, 30, 60, 120, 240
  twoFactorEnabled: boolean;
  twoFactorMethod: TwoFactorMethod;
  registeredPhone: string;
  registeredEmail: string;
  maxFailedAttempts: number; // default: 3
  lockoutDurationMinutes: number; // default: 15
  currentFailedAttempts: number;
  lockedUntil: string | null;
  lastActiveTimestamp?: number;
}

export interface EditPermissionGrant {
  id: string;
  managerId: string;
  managerName: string;
  subordinateId: string;
  subordinateName: string;
  subordinatePosition: string;
  reason: string;
  authorizedScope: 'Full Edit' | 'Performance & Notes' | 'Emergency Contact Only' | 'Job Reclassification';
  grantedAt: string;
  expiresAt: string;
  status: 'ACTIVE' | 'EXPIRED' | 'REVOKED';
  approvedBy: string;
  securityToken: string;
}

export interface SecurityAuditEntry {
  id: string;
  timestamp: string;
  username: string;
  role: string;
  ipAddress: string;
  eventType:
    | 'LOGIN_SUCCESS'
    | 'LOGIN_FAILED'
    | 'LOGOUT'
    | 'LOCKOUT_TRIGGERED'
    | 'TWO_FACTOR_VERIFIED'
    | 'INACTIVITY_TIMEOUT'
    | 'PERMISSION_GRANTED'
    | 'PERMISSION_REVOKED'
    | 'PASSWORD_RESET'
    | 'UNAUTHORIZED_ACCESS_BLOCKED';
  details: string;
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
}

export type HierarchyChainType =
  | 'TOP_LEADERSHIP'
  | 'IT_ADMIN'
  | 'AA_CHAIN'
  | 'REGIONAL_CHAIN';

export type HierarchyNodeType =
  | 'CEO'
  | 'CORPORATE_HR'
  | 'IT_MANAGER'
  | 'AA_DEPT_MGR'
  | 'AA_EMPLOYEE'
  | 'REGIONAL_HR'
  | 'REGIONAL_DEPT_MGR'
  | 'REGIONAL_EMPLOYEE';

export interface OrganizationHierarchyNode {
  id: string;
  name: string;
  position: string;
  role: UserRole;
  department: string;
  reportsToId?: string;
  reportsToName?: string;
  subordinateIds: string[];
  avatarUrl: string;
  canEditSubordinates: boolean;
  chainType?: HierarchyChainType;
  nodeType?: HierarchyNodeType;
  location?: string;
  email?: string;
  telephone?: string;
  interconnectedWithAll?: boolean;
  boxStyle?: 'blue' | 'orange' | 'orange_border' | 'cyan_border' | 'green' | 'light_green';
  notes?: string;
}

// ==========================================
// PERFORMANCE MANAGEMENT SYSTEM TYPES
// ==========================================
export interface MonthlyPerformanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  position: string;
  department: string;
  shift: string; // e.g. 'Morning Shift (08:30 - 17:30)', 'Night Logistics Shift', 'Weekend Operations'
  month: string; // 'October 2026', 'September 2026', 'August 2026'
  year: number;
  productivityScore: number; // 0 - 100%
  managerRating: number; // 1.0 - 5.0 scale
  qualityScore: number; // 0 - 100
  attendanceScore: number; // 0 - 100
  executionScore: number; // 0 - 100
  initiativeScore: number; // 0 - 100
  strategicAlignment: number; // 0 - 100
  evaluatorId: string;
  evaluatorName: string;
  evaluatorRole: string;
  feedbackNotes: string;
  strengths: string;
  areasOfImprovement?: string;
  promotionRecommendation:
    | 'Recommended for Promotion'
    | 'Fast-Track Talent'
    | 'Eligible for Merit Increment'
    | 'Satisfactory / Maintain'
    | 'Performance Improvement Plan (PIP)';
  status: 'Draft' | 'Submitted'; // "This will be shown only if the manager had submitted the rating to an employee in the Performance Management System."
  submittedAt?: string;
}

// ==========================================
// DOCUMENT MANAGEMENT SYSTEM (FILES & DOCS)
// ==========================================
export type DocumentCategoryType =
  | 'National ID'
  | 'Employment Contract'
  | 'Educational Degree'
  | 'CV / Resume'
  | 'Medical Clearance'
  | 'Police Clearance'
  | 'Guarantor Form'
  | 'Certifications'
  | 'Performance Appraisal'
  | 'Promotion Letter'
  | 'Disciplinary Clearance'
  | 'Tax & Pension Form'
  | 'Training Certificate';

export interface DocumentItem {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  title: string;
  category: DocumentCategoryType;
  submissionTiming: 'At Joining' | 'Submitted Later';
  fileName: string;
  fileSize: string;
  fileFormat: 'PDF' | 'DOCX' | 'JPG' | 'PNG';
  uploadedAt: string;
  status: 'Verified' | 'Pending Verification' | 'Rejected' | 'Expired';
  verifiedBy?: string;
  verifiedAt?: string;
  documentNumber?: string;
  expiryDate?: string;
  notes?: string;
}

// ==========================================
// ATTENDANCE & TIME THEFT MANAGEMENT
// ==========================================
export interface DetailedAttendanceLog {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  shift: string;
  date: string; // YYYY-MM-DD
  dayOfWeek: string;
  checkIn: string; // e.g. '08:14 AM'
  checkOut: string; // e.g. '05:32 PM'
  workingHours: number;
  status: 'Present' | 'Late' | 'Absent' | 'Half Day' | 'Early Departure' | 'On Leave' | 'Official Travel';
  location: string;
  terminalIp?: string;
  lateMinutes: number;
  downtimeMinutes: number;
  overtimeHours: number;
  timeTheftAlert?: {
    flagged: boolean;
    reason?: 'Early Departure without Approval' | 'Unexcused Absence' | 'Check-in from Outside Geofence' | 'Extended Idle Break';
    severity?: 'Low' | 'Medium' | 'High';
  };
  supervisorNote?: string;
}

// ==========================================
// SHIFT MANAGEMENT SYSTEM
// ==========================================
export interface ShiftDefinition {
  id: string;
  name: string; // e.g. 'Standard Morning Shift', 'Night Logistics Shift', 'Weekend Maintenance'
  code: string;
  startTime: string; // '08:30'
  endTime: string; // '17:30'
  breakDurationMinutes: number; // 60
  workingDays: string[];
  gracePeriodMinutes: number; // 15
  department: string;
  requiredHeadcount: number;
  assignedCount: number;
  description: string;
  color: string;
}

// ==========================================
// LOAN MANAGEMENT SYSTEM
// ==========================================
export interface LoanApplicationRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  loanType: 'Salary Advance' | 'Emergency Staff Loan' | 'Housing Assistance' | 'Education Support';
  amountETB: number;
  requestDate: string; // YYYY-MM-DD
  redepositDatePlan: string; // plan of the day of redeposit date
  monthlyDeductionETB: number;
  repaymentTenureMonths: number;
  purpose: string;
  guarantorName?: string;
  status: 'Pending Manager' | 'Approved' | 'Declined' | 'Active Disbursed' | 'Closed Repaid';
  reviewedBy?: string;
  reviewedDate?: string;
  reviewComment?: string;
  remainingBalanceETB: number;
  repaidAmountETB: number;
  repaymentHistory?: {
    date: string;
    amountETB: number;
    transactionRef: string;
  }[];
}

// ==========================================
// EMPLOYEE CERTIFICATES SOFTWARE
// ==========================================
export interface EmployeeDigitalCertificate {
  id: string;
  certificateNumber: string;
  employeeId: string;
  employeeName: string;
  department: string;
  position: string;
  type: 'Internship Certificate' | 'Training Certificate' | 'Employee of the Month' | 'Appreciation' | 'Achievement';
  title: string;
  citation: string;
  issueDate: string;
  expiryDate?: string;
  authorizedSignatoryName: string;
  authorizedSignatoryTitle: string;
  digitalSealSerial: string;
  verificationHash: string;
  badgeTheme: 'gold' | 'emerald' | 'blue' | 'purple' | 'amber';
}

// ==========================================
// REIMBURSEMENT MANAGEMENT SYSTEM
// ==========================================
export interface ReimbursementClaimItem {
  id: string;
  claimNumber: string;
  employeeId: string;
  employeeName: string;
  department: string;
  category: 'Transportation & Travel' | 'Medical & Health' | 'Field Transit Allowance' | 'Tools & Consumables' | 'Client Hospitality' | 'Communication & Data';
  amountETB: number;
  spentDate: string;
  submittedDate: string;
  receiptNumber: string;
  receiptFileName?: string;
  purpose: string;
  status: 'Submitted' | 'Verified' | 'Approved' | 'Declined' | 'Disbursed';
  reviewerName?: string;
  reviewerComment?: string;
  disbursedDate?: string;
  bankAccountRef?: string;
}

// ==========================================
// IT MANAGER EIMS GOVERNANCE & OPERATIONAL TYPES
// ==========================================
export interface DelegatedAdministrator {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  roleScope: string;
  writtenApprovalRef: string;
  approvedBy: string;
  grantedDate: string;
  expiryDate: string;
  status: 'Active' | 'Under Review' | 'Revoked';
  permissions: string[];
}

export interface DelegatedTrainingAdmin {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  assignedPrograms: string[];
  writtenApprovalRef: string;
  grantedDate: string;
  expiryDate: string;
  status: 'Active' | 'Revoked';
  trainingCertIssuingAuthorized: boolean;
}

export interface ScheduledReportConfig {
  id: string;
  reportName: string;
  responsibleDepartment: string;
  frequency: 'Daily Operational' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Semi-Annual';
  distributionList: string[];
  format: 'PDF' | 'XLSX' | 'CSV';
  lastGenerated: string;
  nextScheduled: string;
  accessRoleRestrictions: string[];
  ownerRole: string;
  status: 'Active' | 'Paused';
}

export interface CVTemplateConfig {
  id: string;
  version: string;
  templateName: string;
  description: string;
  requiredFields: string[];
  optionalFields: string[];
  approvalStatus: 'Approved' | 'Draft' | 'Under HR Review';
  lastModified: string;
  approvedBy: string;
  activeFeatures: {
    validationRules: boolean;
    uploadControls: boolean;
    searchable: boolean;
    notifications: boolean;
    approvalWorkflow: boolean;
    auditTrails: boolean;
    importExport: boolean;
  };
}

export interface BenefitTypeConfig {
  id: string;
  code: string;
  name: string;
  category:
    | 'Statutory Benefits'
    | 'Health Insurance'
    | 'Pension / Retirement'
    | 'Leave & Time-Off'
    | 'Allowances'
    | 'Performance Bonuses'
    | 'Training Sponsorship'
    | 'Wellness & Flexible Work'
    | 'Transport & Meals'
    | 'Housing & Living'
    | 'Insurance & Protection'
    | 'Employee Assistance'
    | 'Recognition & Relocation';
  eligibilityCriteria: string;
  approvalWorkflow: string;
  enrolledStaffCount: number;
  monthlyBudgetETB: number;
  status: 'Active' | 'Under HR Review';
  configuredByIT: boolean;
  approvedByCorporateHR: string;
  lastAudited: string;
}

export interface DigitalFileStructureFolder {
  id: string;
  folderName: string;
  code: string;
  description: string;
  namingRule: string;
  requiredDocuments: string[];
  securityLevel: 'Confidential' | 'Restricted' | 'General';
  itemCount: number;
}

export interface RoleGuidanceAcceptableUse {
  roleType: string;
  roleTitle: string;
  targetAudience: string;
  dos: string[];
  donts: string[];
}

export interface UserGuidanceAcknowledgment {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  role: string;
  acknowledgedDate: string;
  status: 'Acknowledged' | 'Pending Acknowledgment';
  complianceScore: number;
}

// ==========================================
// COMPANY NEWS & EMPLOYEE INFORMATION DISPATCHES
// ==========================================
export interface CompanyNewsItem {
  id: string;
  title: string;
  headlineSummary: string;
  content: string;
  newsScope: 'Internal News' | 'External News';
  category:
    | 'Company Internal News'
    | 'External Industry & Trade News'
    | 'Employee Information & Policy'
    | 'IT & Systems Broadcast'
    | 'Operational Milestone'
    | 'Staff Recognition & Welfare';
  priority: 'Critical Broadcast' | 'High Importance' | 'General Announcement' | 'Informational';
  publishedAt: string;
  authorName: string;
  authorTitle: string;
  authorRole: 'IT_MANAGER';
  publishedByITManagerOnly: boolean;
  targetAudience: 'All Employees' | 'Addis Ababa Staff' | 'Regional Hubs' | 'Department Managers';
  readCount: number;
  featured?: boolean;
  tags: string[];
  attachments?: { name: string; size: string }[];
  acknowledgedByEmployeeIds?: string[];
  sourceReference?: string;
}

// ==========================================
// EMPLOYEE CLEARANCE & FAIR EXIT RECONCILIATION
// ==========================================
export type ClearanceCategory =
  | 'Company Property Damage/Loss'
  | 'Financial Issues'
  | 'IT & Security Issues'
  | 'Operational Handover Issues';

export interface ClearanceDiscrepancyItem {
  id: string;
  category: ClearanceCategory;
  subItem: string; // e.g., Laptop, Vehicle, Keys, Salary Advance, Petty Cash, Unreturned Tokens, Missing Stock/Inventory
  description: string;
  documentedEvidenceRef: string; // Mandatory inspection/invoice/log reference for any monetary claim
  evidenceNotes: string;
  hasClearDocumentedLoss: boolean; // Required for Operational Handover & Security cost charges
  assessedAmountETB: number;
  isMonetaryChargeable: boolean;
  departmentAssessorName: string;
  departmentAssessorRole: string;
  assessedAt: string;
  employeeResponseStatus:
    | 'Pending Employee Review'
    | 'Agreed & Confirmed'
    | 'Disputed (Under Fair Review)'
    | 'Resolved / Waived';
  employeeRebuttalNote?: string;
  employeeEvidenceRef?: string;
  resolutionDecisionNote?: string;
  resolvedBy?: string;
  resolvedAt?: string;
}

export interface ClearanceCreditItem {
  id: string;
  creditType:
    | 'Final Pay'
    | 'Accrued Leave Payout'
    | 'Bonus / Commission Owed'
    | 'GIG Saving Balance'
    | 'Approved Expense Reimbursement';
  description: string;
  amountETB: number;
  verifiedBy: string;
}

export interface ClearanceDepartmentSignOff {
  department:
    | 'Property & Assets'
    | 'Finance & Payroll'
    | 'IT & Security'
    | 'Operations & Handover'
    | 'Corporate HR';
  officerName: string;
  status: 'Pending' | 'Cleared' | 'Hold - Documented Issue';
  signedAt?: string;
  notes?: string;
}

export interface EmployeeClearanceCase {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  position: string;
  branchLocation: string;
  exitType: 'Resignation' | 'Contract End' | 'Retirement' | 'Inter-Company Transfer' | 'Termination';
  lastWorkingDay: string;
  initiatedDate: string;
  initiatedBy: string;
  status:
    | 'Initiated'
    | 'Department Reviews'
    | 'Employee Reconciliation & Dispute Window'
    | 'Joint Fair Resolution'
    | 'Cleared & Settled';
  discrepancyItems: ClearanceDiscrepancyItem[];
  creditItems: ClearanceCreditItem[];
  departmentSignOffs: ClearanceDepartmentSignOff[];
  employeeCounterSigned: boolean;
  employeeCounterSignedAt?: string;
  employeeFinalStatement?: string;
  hrFinalApprovedBy?: string;
  hrFinalApprovedAt?: string;
}

// ==========================================
// INTERNSHIP OPPORTUNITIES
// ==========================================
export interface InternshipOpportunity {
  id: string;
  title: string;
  department: string;
  sisterCompany: string;
  branchLocation: string;
  durationMonths: number;
  monthlyStipendETB: number;
  slotsAvailable: number;
  applicantsCount: number;
  targetUniversities: string[];
  mentorName: string;
  deadline: string;
  status: 'Open for Applications' | 'Interviewing' | 'Closed';
  certificateEligible: boolean;
  description: string;
}

// ==========================================
// TRAINING REQUEST MANAGEMENT
// ==========================================
export interface TrainingRequestRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  courseTitle: string;
  provider: string;
  trainingType: 'Internal Academy' | 'External University / Certification' | 'Technical Workshop' | 'Safety & Compliance';
  requestedHours: number;
  estimatedCostETB: number;
  preferredStartDate: string;
  justification: string;
  submittedDate: string;
  status: 'Pending Supervisor' | 'Pending HR & IT Approval' | 'Approved & Scheduled' | 'Completed' | 'Declined';
  reviewedBy?: string;
  reviewNotes?: string;
}

// ==========================================
// KBI (KEY BEHAVIORAL INDICATORS) FOR KPI + KBI REWARDS
// ==========================================
export interface KBIMetric {
  id: string;
  kbiCode: string;
  coreValue: string;
  behavioralIndicator: string;
  weightage: number;
  selfRating: number; // 1 - 5
  managerRating: number; // 1 - 5
  evidenceExample: string;
}

// ==========================================
// GIG SAVING ACCOUNT & LEDGER
// ==========================================
export interface GIGSavingTransaction {
  id: string;
  date: string;
  type: 'Monthly Payroll Contribution' | 'Corporate Matching Grant' | '9.5% Annual Yield Dividend' | 'Emergency Savings Withdrawal';
  amountETB: number;
  reference: string;
  notes?: string;
}

export interface GIGSavingAccount {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  monthlySalaryETB: number;
  contributionPercent: number; // 5 - 20%
  monthlyContributionETB: number;
  employerMatchPercent: number;
  annualInterestRate: number; // 9.5%
  totalBalanceETB: number;
  totalEmployeeContributedETB: number;
  totalCorporateMatchETB: number;
  totalInterestEarnedETB: number;
  enrolledSince: string;
  status: 'Active' | 'Paused';
  transactions: GIGSavingTransaction[];
}

export interface GIGSavingApplication {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  planName: 'Standard Savings Plan (5%-10%)' | 'Growth Savings Plan (11%-15%)' | 'Future & Housing Goal Plan (16%-20%)';
  contributionPercent: number;
  estimatedMonthlyAmountETB: number;
  targetGoalETB: number;
  beneficiaryName: string;
  startMonth: string;
  submittedDate: string;
  notes: string;
  status: 'Pending HR Approval' | 'Approved & Active' | 'Declined';
  reviewedBy?: string;
  reviewedDate?: string;
}

// ==========================================
// EMPLOYEE SURVEYS & ENGAGEMENT
// ==========================================
export interface SurveyOption {
  id: string;
  label: string;
  votes: number;
}

export interface SurveyQuestion {
  id: string;
  prompt: string;
  options: SurveyOption[];
}

export interface EmployeeSurvey {
  id: string;
  title: string;
  category: 'Workplace Culture' | 'Benefits & Welfare' | 'EIMS & IT Systems' | 'Training & Growth' | 'Health & Safety';
  description: string;
  publishedAt: string;
  closesAt: string;
  targetAudience: string;
  anonymous: boolean;
  status: 'Active' | 'Closed';
  totalResponses: number;
  questions: SurveyQuestion[];
  respondedEmployeeIds: string[];
}


