import {
  DelegatedAdministrator,
  DelegatedTrainingAdmin,
  ScheduledReportConfig,
  CVTemplateConfig,
  BenefitTypeConfig,
  DigitalFileStructureFolder,
  RoleGuidanceAcceptableUse,
  UserGuidanceAcknowledgment
} from '../types';

export const INITIAL_DELEGATED_ADMINISTRATORS: DelegatedAdministrator[] = [
  {
    id: 'ADMIN-DEL-001',
    name: 'Eng. Solomon Desta',
    employeeId: 'GIG-EMP-6019',
    department: 'Manufacturing & Engineering Hub (Kality)',
    roleScope: 'Regional Hub System Administrator (Kality & Modjo)',
    writtenApprovalRef: 'APPR-CEO-2026-088',
    approvedBy: 'Getasew Ayalew (CEO & Founder)',
    grantedDate: '2026-08-01',
    expiryDate: '2026-12-31',
    status: 'Active',
    permissions: [
      'Biometric Terminal Reset',
      'Shift Schedule Assignment',
      'Local Equipment Asset Tagging',
      'DMS File Integrity Verification'
    ]
  },
  {
    id: 'ADMIN-DEL-002',
    name: 'Temesgen Worku',
    employeeId: 'GIG-HR-BDR',
    department: 'Regional Administration & Projects (Bahir Dar)',
    roleScope: 'Regional Project System Delegate (Bahir Dar Complex)',
    writtenApprovalRef: 'APPR-CHRO-2026-042',
    approvedBy: 'Dawit Bekele (Corporate HR Officer)',
    grantedDate: '2026-09-15',
    expiryDate: '2027-03-15',
    status: 'Active',
    permissions: [
      'Regional User Account Verification',
      'Local Staff Dossier Uploads',
      'Regional Attendance Sync',
      'Temporary Edit Permit Endorsement'
    ]
  },
  {
    id: 'ADMIN-DEL-003',
    name: 'Henok Tefera',
    employeeId: 'GIG-EMP-5002',
    department: 'Logistics & Fleet Transport (Modjo Depot)',
    roleScope: 'Fleet Telematics & Terminal Delegate',
    writtenApprovalRef: 'APPR-IT-2026-019',
    approvedBy: 'Amanuel Demelash (IT Manager) & CEO Office',
    grantedDate: '2026-06-01',
    expiryDate: '2026-09-30',
    status: 'Revoked',
    permissions: [
      'Fleet Driver RFID Provisioning',
      'GPS Telemetry Dispatch Access'
    ]
  }
];

export const INITIAL_DELEGATED_TRAINING_ADMINS: DelegatedTrainingAdmin[] = [
  {
    id: 'TRN-DEL-01',
    name: 'Selamawit Tadesse',
    employeeId: 'GIG-MGR-1044',
    department: 'Operations & Engineering Management',
    assignedPrograms: [
      'ISO 9001:2015 Quality & Safety SOP',
      'Heavy Machinery Maintenance & Hydraulic Fleet Protocols',
      'Refinery Centrifuge Operational Standards'
    ],
    writtenApprovalRef: 'TRN-AUTH-2026-104',
    grantedDate: '2026-07-01',
    expiryDate: '2027-06-30',
    status: 'Active',
    trainingCertIssuingAuthorized: true
  },
  {
    id: 'TRN-DEL-02',
    name: 'Marta Asrat',
    employeeId: 'GIG-HR-HAW',
    department: 'Regional Administration (Hawassa)',
    assignedPrograms: [
      'Agro-Commodity Grading & Phytosanitary Protocols',
      'Ethiopian Labour Proclamation No. 1156/2019 Regional Workshop',
      'Southern Cluster Farmer Outreach Standards'
    ],
    writtenApprovalRef: 'TRN-AUTH-2026-112',
    grantedDate: '2026-08-15',
    expiryDate: '2027-08-14',
    status: 'Active',
    trainingCertIssuingAuthorized: true
  }
];

export const INITIAL_SCHEDULED_REPORTS: ScheduledReportConfig[] = [
  {
    id: 'SCHED-REP-01',
    reportName: 'Daily Operational Check-In & Time-Theft Anomaly Report',
    responsibleDepartment: 'Operations & Corporate HR',
    frequency: 'Daily Operational',
    distributionList: [
      'operations@getasewinvestment.com',
      'hr.corporate@getasewinvestment.com',
      'amanueldem17@gmail.com'
    ],
    format: 'PDF',
    lastGenerated: '2026-10-19 18:00 EAT',
    nextScheduled: '2026-10-20 18:00 EAT',
    accessRoleRestrictions: ['CEO', 'HR_ADMIN', 'MANAGER', 'IT_MANAGER'],
    ownerRole: 'IT Systems Automation & Corporate HR',
    status: 'Active'
  },
  {
    id: 'SCHED-REP-02',
    reportName: 'Weekly Regional Workforce Deployment & Shift Allocation Digest',
    responsibleDepartment: 'Regional HR & Logistics Management',
    frequency: 'Weekly',
    distributionList: [
      'regional.desk@getasewinvestment.com',
      'logistics.head@getasewinvestment.com',
      'hr.corporate@getasewinvestment.com'
    ],
    format: 'XLSX',
    lastGenerated: '2026-10-13 08:30 EAT',
    nextScheduled: '2026-10-20 08:30 EAT',
    accessRoleRestrictions: ['HR_ADMIN', 'MANAGER', 'IT_MANAGER'],
    ownerRole: 'IT Manager',
    status: 'Active'
  },
  {
    id: 'SCHED-REP-03',
    reportName: 'Monthly Comprehensive Performance & Productivity Ratings Report',
    responsibleDepartment: 'Executive Board & Corporate HR',
    frequency: 'Monthly',
    distributionList: [
      'ceo.office@getasewinvestment.com',
      'hr.corporate@getasewinvestment.com',
      'finance@getasewinvestment.com'
    ],
    format: 'PDF',
    lastGenerated: '2026-10-01 09:00 EAT',
    nextScheduled: '2026-11-01 09:00 EAT',
    accessRoleRestrictions: ['CEO', 'HR_ADMIN', 'IT_MANAGER'],
    ownerRole: 'IT Manager & Corporate HR Officer',
    status: 'Active'
  },
  {
    id: 'SCHED-REP-04',
    reportName: 'Quarterly Group Statutory Leave & Overtime Accrual Audit',
    responsibleDepartment: 'Corporate Finance & Accounts',
    frequency: 'Quarterly',
    distributionList: [
      'finance@getasewinvestment.com',
      'hr.corporate@getasewinvestment.com',
      'audit.compliance@getasewinvestment.com'
    ],
    format: 'XLSX',
    lastGenerated: '2026-10-01 10:00 EAT',
    nextScheduled: '2027-01-01 10:00 EAT',
    accessRoleRestrictions: ['CEO', 'HR_ADMIN', 'IT_MANAGER'],
    ownerRole: 'IT Manager',
    status: 'Active'
  },
  {
    id: 'SCHED-REP-05',
    reportName: 'Semi-Annual / Biannual Staff Turnover, Training & Benefit Utilization Review',
    responsibleDepartment: 'Executive Secretariat & Corporate HR',
    frequency: 'Semi-Annual',
    distributionList: [
      'ceo.office@getasewinvestment.com',
      'hr.corporate@getasewinvestment.com',
      'legal@getasewinvestment.com',
      'amanueldem17@gmail.com'
    ],
    format: 'PDF',
    lastGenerated: '2026-07-01 09:00 EAT',
    nextScheduled: '2027-01-02 09:00 EAT',
    accessRoleRestrictions: ['CEO', 'HR_ADMIN', 'IT_MANAGER'],
    ownerRole: 'Corporate HR & IT Manager',
    status: 'Active'
  }
];

export const INITIAL_CV_TEMPLATES: CVTemplateConfig[] = [
  {
    id: 'CV-TMPL-01',
    version: 'v2.4 (Enterprise Standard)',
    templateName: 'Standard GIG Professional & Technical Staff CV Template',
    description: 'Mandatory standard digital curriculum vitae format for engineering, IT, agro-processing, logistics, and operational personnel across all sister companies.',
    requiredFields: [
      'Full Name (English & Ge\'ez Amharic)',
      'National ID / Kebele Identification Number',
      'Primary Corporate & Personal Phone Numbers',
      'Highest Academic Degree & Institution',
      'Graduation Year & Field of Study',
      'Technical Certifications & Licenses (e.g., Heavy Fleet Grade 4 / CCNA / ISO)',
      'Previous Employment History (Last 3 Employers with Dates & Titles)',
      'Languages Spoken & Proficiency Level',
      'Verified Guarantor / Next of Kin Full Information'
    ],
    optionalFields: [
      'Secondary Emergency Address',
      'Academic Publications or Theses',
      'Voluntary Community Leadership References',
      'Driving License Category'
    ],
    approvalStatus: 'Approved',
    lastModified: '2026-09-18',
    approvedBy: 'Dawit Bekele (Corporate HR Officer)',
    activeFeatures: {
      validationRules: true,
      uploadControls: true,
      searchable: true,
      notifications: true,
      approvalWorkflow: true,
      auditTrails: true,
      importExport: true
    }
  },
  {
    id: 'CV-TMPL-02',
    version: 'v1.8 (Executive Leadership)',
    templateName: 'Executive, Department Manager & Specialist CV Template',
    description: 'Tailored CV profile format for Department Managers, Regional HR Directors, and Senior Specialists with KPI records and managerial milestone tracking.',
    requiredFields: [
      'Full Executive Dossier & Passport Information',
      'Postgraduate Degree / MBA / Master of Science',
      'Leadership & Budgetary Management Experience (>5 Years)',
      'Strategic Achievements & Enterprise Project Implementations',
      'Professional Board Memberships & Statutory Accreditations',
      'Three Verified Professional References with Direct Phone/Email'
    ],
    optionalFields: [
      'International Conference Keynotes',
      'Industry Patent & Trademark Records'
    ],
    approvalStatus: 'Approved',
    lastModified: '2026-08-30',
    approvedBy: 'Getasew Ayalew (CEO) & Corporate HR',
    activeFeatures: {
      validationRules: true,
      uploadControls: true,
      searchable: true,
      notifications: true,
      approvalWorkflow: true,
      auditTrails: true,
      importExport: true
    }
  }
];

export const INITIAL_BENEFIT_CONFIGS: BenefitTypeConfig[] = [
  {
    id: 'BEN-001',
    code: 'STAT-PEN',
    name: 'Statutory Pension & Social Security Retirement Plan',
    category: 'Pension / Retirement',
    eligibilityCriteria: 'Mandatory for all permanent Ethiopian national employees under Labour Proclamation 1156/2019.',
    approvalWorkflow: 'Automated statutory payroll calculation (7% Employee + 11% Employer contribution).',
    enrolledStaffCount: 120,
    monthlyBudgetETB: 420000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-10-01'
  },
  {
    id: 'BEN-002',
    code: 'HLTH-INS',
    name: 'Group Comprehensive Health & Inpatient Medical Insurance',
    category: 'Health Insurance',
    eligibilityCriteria: 'All confirmed permanent employees and fix-term staff with tenure > 6 months.',
    approvalWorkflow: 'Employee medical claim submission -> HR verification -> Insurer direct settlement.',
    enrolledStaffCount: 115,
    monthlyBudgetETB: 185000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-09-25'
  },
  {
    id: 'BEN-003',
    code: 'LV-STAT',
    name: 'Annual, Sick, Maternity, Paternity & Compassionate Leave',
    category: 'Leave & Time-Off',
    eligibilityCriteria: 'Baseline 16 working days annual leave (+1 day per 2 years tenure) plus statutory leave rights.',
    approvalWorkflow: 'Employee application -> Dept Manager endorsement -> HR clearance -> Automatic balance sync.',
    enrolledStaffCount: 128,
    monthlyBudgetETB: 0,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-10-10'
  },
  {
    id: 'BEN-004',
    code: 'ALW-TRN',
    name: 'Corporate Transportation Allowance & Regional Bus Shuttle',
    category: 'Transport & Meals',
    eligibilityCriteria: 'All full-time staff based at Bole Corporate Tower, Kality Refinery, and Modjo Logistics Depot.',
    approvalWorkflow: 'Direct monthly payroll disbursement (8,000 ETB for specialist/manager grade, shared shuttle for plant).',
    enrolledStaffCount: 128,
    monthlyBudgetETB: 540000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-09-28'
  },
  {
    id: 'BEN-005',
    code: 'ALW-HSG',
    name: 'Regional Relocation & Housing Assistance Allowance',
    category: 'Housing & Living',
    eligibilityCriteria: 'Staff deployed outside home region or stationed at Bahir Dar Complex, Hawassa Staging, or Modjo.',
    approvalWorkflow: 'Inter-regional transfer order endorsement -> HR verification -> Finance monthly release (6,500 - 18,000 ETB).',
    enrolledStaffCount: 42,
    monthlyBudgetETB: 295000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-10-05'
  },
  {
    id: 'BEN-006',
    code: 'BON-PERF',
    name: 'Quarterly Merit Performance Bonus & Output Incentives',
    category: 'Performance Bonuses',
    eligibilityCriteria: 'Employees scoring >= 90% productivity rating and commendable/outstanding manager appraisal.',
    approvalWorkflow: 'Monthly performance rating submitted by Manager -> HR audit -> CEO approval -> Payroll credit.',
    enrolledStaffCount: 38,
    monthlyBudgetETB: 320000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer) & CEO',
    lastAudited: '2026-10-02'
  },
  {
    id: 'BEN-007',
    code: 'GIG-SAVE',
    name: 'GIG Employee Welfare Saving Scheme & Cooperative Fund',
    category: 'Statutory Benefits',
    eligibilityCriteria: 'Voluntary monthly salary deduction (5% - 20%) matched by 3% company contribution.',
    approvalWorkflow: 'Digital enrollment form -> Finance auto-deduction -> Monthly balance ledger statement.',
    enrolledStaffCount: 88,
    monthlyBudgetETB: 160000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-10-08'
  },
  {
    id: 'BEN-008',
    code: 'GIG-LOAN',
    name: 'GIG Staff Emergency & Low-Interest Loan Program',
    category: 'Employee Assistance',
    eligibilityCriteria: 'Permanent employees with >= 1 year tenure; up to 3x monthly salary with redeposit schedule.',
    approvalWorkflow: 'Employee digital application -> Manager review -> Corporate HR & Finance disbursement approval.',
    enrolledStaffCount: 24,
    monthlyBudgetETB: 450000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-10-12'
  },
  {
    id: 'BEN-009',
    code: 'TRN-SPON',
    name: 'Professional Training & Higher Education Sponsorship',
    category: 'Training Sponsorship',
    eligibilityCriteria: 'Employees taking accredited certifications (SAP, CCNA, Agronomy, CPA, Heavy Equipment Mechanics).',
    approvalWorkflow: 'Training requisition -> IT & Dept Head approval -> Corporate HR sponsorship guarantee letter.',
    enrolledStaffCount: 16,
    monthlyBudgetETB: 140000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-09-30'
  },
  {
    id: 'BEN-010',
    code: 'WLN-MEAL',
    name: 'On-Site Shift Duty Meals & Nutrition Program',
    category: 'Transport & Meals',
    eligibilityCriteria: 'All operations, refinery packaging, security, and logistics shift personnel during duty hours.',
    approvalWorkflow: 'Catering vendor attendance voucher synchronized with biometric shift logs.',
    enrolledStaffCount: 96,
    monthlyBudgetETB: 210000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-10-14'
  },
  {
    id: 'BEN-011',
    code: 'INS-LIFE',
    name: 'Group Life & Occupational Disability Insurance',
    category: 'Insurance & Protection',
    eligibilityCriteria: '24/7 coverage for all permanent employees, factory workers, and long-haul fleet drivers.',
    approvalWorkflow: 'HR master policy registry -> Direct underwriter coverage with Ethiopian Insurance Corporation.',
    enrolledStaffCount: 128,
    monthlyBudgetETB: 95000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer)',
    lastAudited: '2026-08-20'
  },
  {
    id: 'BEN-012',
    code: 'RCG-AWRD',
    name: 'Employee Recognition & Milestone Achievement Awards',
    category: 'Recognition & Relocation',
    eligibilityCriteria: 'Employee of the Month, 5-Year & 10-Year Long Service, Innovation & Cost-Saving initiatives.',
    approvalWorkflow: 'Department Head nomination -> HR Committee review -> Certificate & Cash Award at Town Hall.',
    enrolledStaffCount: 32,
    monthlyBudgetETB: 75000,
    status: 'Active',
    configuredByIT: true,
    approvedByCorporateHR: 'Dawit Bekele (Corporate HR Officer) & CEO',
    lastAudited: '2026-10-15'
  }
];

export const INITIAL_DIGITAL_FILE_STRUCTURE: DigitalFileStructureFolder[] = [
  {
    id: 'FLD-01',
    folderName: '01_IDENTITY_KYC_DOCUMENTS',
    code: 'KYC-ID',
    description: 'National biometric ID, Kebele identification, passport bio-page, birth certificate, and official verified photo.',
    namingRule: '{EMPLOYEE_ID}_NID_{FULL_NAME}.pdf (e.g. GIG-EMP-2089_NID_Amanuel_Demelash.pdf)',
    requiredDocuments: [
      'Digital National ID or Kebele Card Copy',
      'Recent Passport-Sized Digital Photograph',
      'Proof of Residential Address (Water/Electric Bill or Kebele Cert)'
    ],
    securityLevel: 'Confidential',
    itemCount: 128
  },
  {
    id: 'FLD-02',
    folderName: '02_EMPLOYMENT_CONTRACTS_LEGAL',
    code: 'LEG-CTR',
    description: 'Statutory employment contract, probation confirmation, contract renewals, non-disclosure agreement (NDA), and duty delegation forms.',
    namingRule: '{EMPLOYEE_ID}_CONTRACT_{YEAR}_{REVISION}.pdf',
    requiredDocuments: [
      'Digitally Signed Employment Contract (Labour Proclamation 1156/2019 compliant)',
      'Signed Intellectual Property & Non-Disclosure Agreement',
      '60-Day Probation Clearance & Evaluation Form'
    ],
    securityLevel: 'Confidential',
    itemCount: 128
  },
  {
    id: 'FLD-03',
    folderName: '03_EDUCATION_CV_CREDENTIALS',
    code: 'EDU-CV',
    description: 'Verified curriculum vitae in standard GIG format, higher educational degree certificates, transcripts, and professional licenses.',
    namingRule: '{EMPLOYEE_ID}_CV_DEGREE_{FIELD}.pdf',
    requiredDocuments: [
      'Standardized GIG Format CV (Version Controlled)',
      'University Degree or Technical Vocational Certificate',
      'Official Academic Transcript'
    ],
    securityLevel: 'Restricted',
    itemCount: 124
  },
  {
    id: 'FLD-04',
    folderName: '04_MEDICAL_STATUTORY_CLEARANCE',
    code: 'MED-STAT',
    description: 'Pre-employment occupational health fitness certificate, blood group verification, police clearance record, and guarantor security bond.',
    namingRule: '{EMPLOYEE_ID}_MED_POLICE_CLEARANCE.pdf',
    requiredDocuments: [
      'Occupational Medical Fitness & Fit-to-Work Clearance',
      'Federal Police Clearance Certificate (Clean Criminal Record)',
      'Notarized Guarantor Bond & Endorsement'
    ],
    securityLevel: 'Confidential',
    itemCount: 119
  },
  {
    id: 'FLD-05',
    folderName: '05_PERFORMANCE_TRAINING_RECORDS',
    code: 'PRF-TRN',
    description: 'Quarterly KPI evaluations, manager monthly rating submissions, training attendance records, and awarded digital certificates.',
    namingRule: '{EMPLOYEE_ID}_PERF_{YEAR}_Q{QUARTER}.pdf',
    requiredDocuments: [
      'Signed Annual / Quarterly Performance Appraisal',
      'Mandatory Safety Training Completion Certificate',
      'Digital Certificate of Appreciation or Achievement'
    ],
    securityLevel: 'General',
    itemCount: 215
  },
  {
    id: 'FLD-06',
    folderName: '06_PAYROLL_TAX_PENSION_BANKING',
    code: 'PAY-BNK',
    description: 'Commercial Bank of Ethiopia (CBE) / Dashen Bank account slip, Tax Identification Number (TIN) letter, and pension booklet copy.',
    namingRule: '{EMPLOYEE_ID}_BANK_TIN_PENSION.pdf',
    requiredDocuments: [
      'Bank Account Number Confirmation Slip',
      'Ministry of Revenue TIN Registration Certificate',
      'Private Organizations Employees Social Security Agency (POESSA) Pension Form'
    ],
    securityLevel: 'Confidential',
    itemCount: 128
  }
];

export const INITIAL_ROLE_GUIDANCE_RULES: RoleGuidanceAcceptableUse[] = [
  {
    roleType: 'IT_MANAGER',
    roleTitle: 'IT Manager & System Administrators',
    targetAudience: 'System administration personnel, technical support engineers, network leads',
    dos: [
      'Maintain 99.9% system availability, enforce 2FA, and verify daily automated backups.',
      'Enforce least-privilege access and strictly adhere to HR-approved policies and written authorizations.',
      'Record every administrator appointment in the Administrator Register with defined role scope and duration.',
      'Conduct periodic access audits and immediately suspend dormant or separated accounts.',
      'Ensure employee personal data is isolated and editable only by the authenticated account owner.',
      'Promptly investigate security warnings, failed login thresholds, and unexpected export activity.'
    ],
    donts: [
      'Do not alter or override HR policy decisions or benefits eligibility without Corporate HR written approval.',
      'Do not view or tamper with private employee demographics unless legally mandated under emergency protocol.',
      'Do not share sysadmin credentials, SSH keys, database credentials, or MFA seed tokens.',
      'Do not create unapproved backdoors or grant temporary privileges without recording a ticket and expiry date.',
      'Do not export bulk employee directories or financial ledgers without explicit CEO or Corporate HR clearance.'
    ]
  },
  {
    roleType: 'HR_ADMIN',
    roleTitle: 'Corporate & Regional HR Managers',
    targetAudience: 'Corporate HR officers, regional branch HR personnel, recruitment specialists',
    dos: [
      'Submit written, verified account creation and deactivation requests to the IT Department.',
      'Maintain official policy documentation, benefits eligibility rules, and statutory labour compliance handbooks.',
      'Ensure new employee files are complete across all standard folders before requesting system account activation.',
      'Require new employees to complete role-specific orientation and sign acceptable-use acknowledgments.',
      'Verify digital signatures and audit trails for employment contracts and leave authorizations.'
    ],
    donts: [
      'Do not attempt to alter system security settings, lockout thresholds, or server parameters directly.',
      'Do not attempt to edit someone else\'s personal demographic data (Mother\'s name, DOB, private phone); request the account owner to update it in their personal portal.',
      'Do not approve leave or benefits outside established statutory frameworks without Executive approval.',
      'Do not share HR administrative logins with junior clerks or external recruiters.'
    ]
  },
  {
    roleType: 'MANAGER',
    roleTitle: 'Department & Regional Operations Managers',
    targetAudience: 'Department Heads, plant engineers, shift supervisors, fleet directors',
    dos: [
      'Submit monthly performance ratings and KPI appraisals objectively before monthly payroll cutoffs.',
      'Review subordinate work reports, weekly progress manifests, and duty delegation requests promptly.',
      'Report personnel status changes (transfers, suspensions, resignations) to Corporate HR and IT within 24 hours.',
      'Verify equipment and physical assets assigned to team members under your supervisory scope.'
    ],
    donts: [
      'Do not access or demand access to personnel records outside your authorized department hierarchy.',
      'Do not alter employee CVs or submitted documents without formal workflow clearance.',
      'Do not approve overtime or hardship claims without validating biometric attendance check-in records.'
    ]
  },
  {
    roleType: 'EMPLOYEE',
    roleTitle: 'All Staff & Operating Personnel',
    targetAudience: 'Permanent staff, contract specialists, field agronomists, fleet drivers, factory operators',
    dos: [
      'Use only your own unique corporate login credentials and keep passwords strictly confidential.',
      'Promptly update your personal demographic and emergency contact details in Section 2 of your profile.',
      'Check in and out daily on the biometric time-attendance system within the 15-minute grace window.',
      'Submit leave applications and travel reimbursement receipts through the official EIMS digital workflow.',
      'Immediately report any lost access cards, suspicious login alerts, or device theft to the IT Manager.'
    ],
    donts: [
      'Do not share your corporate password or OTP code with any colleague, supervisor, or external party.',
      'Do not attempt to clock in or out on behalf of another employee ("buddy punching" is grounds for termination).',
      'Do not upload unauthorized, copyrighted, or malicious files to the GIG Library or document repositories.',
      'Do not export or transmit confidential company data, manifests, or client contracts to personal email accounts.'
    ]
  }
];

export const INITIAL_USER_ACKNOWLEDGMENTS: UserGuidanceAcknowledgment[] = [
  {
    id: 'ACK-2026-001',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    role: 'IT Manager (System Administrator)',
    acknowledgedDate: '2026-10-01 08:30 EAT',
    status: 'Acknowledged',
    complianceScore: 100
  },
  {
    id: 'ACK-2026-002',
    employeeId: 'GIG-HR-0082',
    employeeName: 'Dawit Bekele',
    department: 'Corporate Human Resources',
    role: 'Corporate HR Officer',
    acknowledgedDate: '2026-10-01 09:15 EAT',
    status: 'Acknowledged',
    complianceScore: 100
  },
  {
    id: 'ACK-2026-003',
    employeeId: 'GIG-MGR-1044',
    employeeName: 'Selamawit Tadesse',
    department: 'Operations & Engineering Management',
    role: 'Department Manager AA',
    acknowledgedDate: '2026-10-02 11:00 EAT',
    status: 'Acknowledged',
    complianceScore: 100
  },
  {
    id: 'ACK-2026-004',
    employeeId: 'GIG-EMP-3115',
    employeeName: 'Yonas Kebede',
    department: 'Operations & Engineering Management',
    role: 'Fleet Supervisor',
    acknowledgedDate: '2026-10-03 14:20 EAT',
    status: 'Acknowledged',
    complianceScore: 100
  },
  {
    id: 'ACK-2026-005',
    employeeId: 'GIG-EMP-7004',
    employeeName: 'Tewodros Kassaye',
    department: 'Agricultural Extension (Hawassa)',
    role: 'Junior Agro Agronomist',
    acknowledgedDate: '2026-08-16 10:00 EAT',
    status: 'Acknowledged',
    complianceScore: 98
  },
  {
    id: 'ACK-2026-006',
    employeeId: 'GIG-EMP-6033',
    employeeName: 'Bereket Tulu',
    department: 'Manufacturing (Kality)',
    role: 'Packaging Line Operator',
    acknowledgedDate: 'Pending Onboarding Review',
    status: 'Pending Acknowledgment',
    complianceScore: 60
  }
];
