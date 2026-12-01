import {
  UserProfile,
  LeaveRequest,
  JobTask,
  WorkReport,
  FeedbackGrievance,
  KPIMetric,
  TrainingCourse,
  EmployeeEvent,
  CompanyNotice,
  NotificationAlert,
  HRManagerProfile,
  RegionalStaffRecord,
  StaffTransferRecord,
  HRDirectiveMessage,
  DisciplinaryCaseRecord,
  RegionalRecruitmentVacancy,
  EmploymentContractRecord,
  SignatureAuditRecord,
  DigitalSignaturePayload,
  SecuritySettings,
  EditPermissionGrant,
  SecurityAuditEntry,
  OrganizationHierarchyNode,
  HolidayItem,
  EmployeeDocument,
  EmployeeAttendanceProfile,
  EmployeeLeaveData,
  EmployeePerformanceEvaluation,
  EmployeeLoanRecord,
  EmployeeReimbursementRecord,
  MonthlyPerformanceRecord,
  DocumentItem,
  DetailedAttendanceLog,
  ShiftDefinition,
  LoanApplicationRecord,
  EmployeeDigitalCertificate,
  ReimbursementClaimItem,
  AssignedAsset,
  CompanyNewsItem,
  EmployeeClearanceCase,
  InternshipOpportunity,
  TrainingRequestRecord,
  KBIMetric,
  GIGSavingAccount,
  GIGSavingApplication,
  EmployeeSurvey
} from '../types';


export const DEMO_USERS: Record<string, UserProfile> = {
  employee: {
    id: 'GIG-EMP-2089',
    fullName: 'Amanuel Demelash',
    username: 'amanuel.demelash',
    email: 'amanueldem17@gmail.com',
    telephone: '+251 91 184 7291',
    emergencyContact: '+251 92 344 8109 (Mrs. Bethlehem Demelash - Sister)',
    department: 'Information Technology & Systems',
    position: 'IT Manager / System Administrator',
    hireDate: '2022-08-11',
    contractType: 'Permanent',
    memberSince: 'August 11, 2026',
    avatarUrl: '/src/assets/images/amanuel_demelash_avatar_1791299419455.jpg',
    cvFileName: 'Amanuel_Demelash_Senior_IT_CV_2026.pdf',
    cvFileSize: '2.4 MB',
    cvUploadedAt: '2026-09-14 10:30 EAT',
    role: 'IT_MANAGER',
    salaryGrade: 'Grade VII - Senior Technical Staff',
    branchLocation: 'GIG Corporate Tower, Addis Ababa',
    sisterCompany: 'Getasew Investment Group Corporate',
    initialAccountCreatedBy: 'IT Department & Corporate HR',
    initialPassword: 'gig@secure2026',
    extendedDetails: {
      nationalIdNumber: 'ETH-ID-99281044',
      dateOfBirth: '1995-04-18',
      gender: 'Male',
      maritalStatus: 'Single',
      bloodGroup: 'O+',
      motherName: 'Almaz Tadesse',
      personalPhone: '+251 91 184 7291',
      alternativePhone: '+251 92 344 8109',
      residentialCity: 'Addis Ababa',
      subCity: 'Bole Sub-City',
      woreda: 'Woreda 03',
      houseNumber: 'House No. 412/B',
      primaryEmergencyName: 'Bethlehem Demelash',
      primaryEmergencyRelation: 'Sister',
      primaryEmergencyPhone: '+251 92 344 8109',
      primaryEmergencyAddress: 'Addis Ababa, Bole Atlas',
      bankName: 'Commercial Bank of Ethiopia (CBE)',
      bankAccountNumber: '1000288491028',
      tinNumber: '0048192044',
      pensionNumber: 'PEN-ETH-98214',
      highestEducation: 'Bachelor of Science (BSc)',
      institution: 'Addis Ababa University (AAU)',
      fieldOfStudy: 'Computer Science & Software Engineering',
      graduationYear: '2018',
      certifications: 'Cisco CCNA, Red Hat Certified Engineer, SAP ERP Specialist',
      extendedInfoSubmitted: true,
      extendedInfoSubmittedAt: '2026-01-15 14:00',
      initialAccountCreatedBy: 'Corporate HR & IT Systems',
      directSupervisor: 'Selamawit Tadesse (Operations Manager)'
    },
    documents: [
      {
        id: 'DOC-01',
        title: 'National Kebele Digital ID Card',
        category: 'National ID',
        fileName: 'Amanuel_Demelash_National_ID.pdf',
        fileSize: '1.2 MB',
        uploadedAt: '2022-08-11',
        status: 'Verified',
        verifiedBy: 'Dawit Bekele (HR)',
        documentNumber: 'ETH-ID-99281044'
      },
      {
        id: 'DOC-02',
        title: 'Permanent Employment Contract (Signed & Sealed)',
        category: 'Employment Contract',
        fileName: 'GIG_Permanent_Contract_Amanuel_D.pdf',
        fileSize: '3.4 MB',
        uploadedAt: '2022-08-11',
        status: 'Verified',
        verifiedBy: 'Corporate Legal & HR',
        documentNumber: 'GIG-CTR-2022-089'
      },
      {
        id: 'DOC-03',
        title: 'BSc Computer Science Degree & Student Copy',
        category: 'Educational Degree',
        fileName: 'AAU_Degree_Computer_Science_AD.pdf',
        fileSize: '2.8 MB',
        uploadedAt: '2022-08-11',
        status: 'Verified',
        verifiedBy: 'Dawit Bekele (HR)',
        documentNumber: 'AAU-DEG-2018-4412'
      },
      {
        id: 'DOC-04',
        title: 'Medical Fitness & Pre-Employment Health Certificate',
        category: 'Medical Clearance',
        fileName: 'Tikur_Anbessa_Health_Clearance.pdf',
        fileSize: '950 KB',
        uploadedAt: '2022-08-05',
        status: 'Verified',
        verifiedBy: 'Staff Medical Advisor',
        documentNumber: 'MED-AA-2022-901'
      },
      {
        id: 'DOC-05',
        title: 'Federal Police Forensic Clearance Certificate',
        category: 'Police Clearance',
        fileName: 'Federal_Police_Good_Conduct_Cert.pdf',
        fileSize: '820 KB',
        uploadedAt: '2022-08-08',
        status: 'Verified',
        verifiedBy: 'Security & Integrity Officer',
        documentNumber: 'POL-ETH-2022-811'
      },
      {
        id: 'DOC-06',
        title: 'Official Fidelity Guarantor Commitment Bond',
        category: 'Guarantor Form',
        fileName: 'Guarantor_Bond_Bethlehem_Demelash.pdf',
        fileSize: '1.6 MB',
        uploadedAt: '2022-08-10',
        status: 'Verified',
        verifiedBy: 'Corporate Legal Advisor',
        documentNumber: 'GRT-2022-550'
      }
    ],
    attendanceProfile: {
      biometricId: 'BIO-AA-2089',
      assignedShift: 'Standard Day Shift (08:30 - 17:30 EAT)',
      workingDays: 'Monday - Friday (Full Day), Saturday (Alternate Half)',
      deviceLocation: 'GIG Corporate Tower - Addis Ababa Entrance Gate A',
      initialStatus: 'Present',
      overtimeEligible: true,
      standardCheckInTime: '08:30',
      standardCheckOutTime: '17:30',
      monthlyPresentDays: 22,
      monthlyLateMinutes: 0
    },
    leaveData: {
      annualLeaveQuota: 20,
      annualLeaveBalance: 14,
      sickLeaveEntitlement: 180,
      sickLeaveBalance: 180,
      maternityPaternityDays: 3,
      bereavementEmergencyDays: 3,
      usedLeaveDays: 6,
      leaveYear: 2026
    },
    performanceEvaluation: {
      initialProbationRating: 94,
      probationGoal: 'ERP infrastructure consolidation & regional VPN network stability',
      kpiTargetCode: 'KPI-IT-2026-Q1',
      quarterlyScore: 96,
      evaluator: 'Selamawit Tadesse (Department Manager)',
      lastEvaluationDate: '2026-03-31',
      nextReviewDate: '2026-06-30',
      performanceGrade: 'A - Outstanding',
      strengthsNotes: 'Exceptional systems architecture acumen, high reliability during enterprise rollouts, zero downtime recorded across regional branches.'
    },
    loanInformation: {
      hasActiveLoan: true,
      loanType: 'Emergency Staff Loan',
      principalAmountETB: 35000,
      disbursedDate: '2025-11-15',
      monthlyDeductionETB: 3500,
      repaidAmountETB: 14000,
      remainingBalanceETB: 21000,
      repaymentTenureMonths: 10,
      approvalStatus: 'Active Disbursed',
      guarantorName: 'Corporate Staff Welfare Fund'
    },
    reimbursementRecords: {
      eligibleCategories: ['Field Technical Travel', 'Fuel & Commute', 'Emergency Hardware Spare', 'Corporate Mobile Airtime'],
      currentBalanceETB: 4850,
      totalClaimedYTD_ETB: 18500,
      totalApprovedYTD_ETB: 18500,
      pendingClaimsCount: 1,
      latestClaim: {
        claimNumber: 'REIMB-2026-042',
        category: 'Field Technical Travel',
        amountETB: 4850,
        submittedDate: '2026-04-12',
        status: 'Approved',
        purpose: 'Emergency Fiber Router Replacement at Modjo Dry Port Staging Yard'
      }
    }
  },
  manager: {
    id: 'GIG-MGR-1044',
    fullName: 'Selamawit Tadesse',
    username: 'selamawit.tadesse',
    email: 'selamawit.t@getasewinvestment.com',
    telephone: '+251 91 140 3382',
    emergencyContact: '+251 91 177 5544 (Dr. Tadesse Haile - Father)',
    department: 'Operations & Engineering Management',
    position: 'Department Manager - Operations',
    hireDate: '2019-03-15',
    contractType: 'Permanent',
    memberSince: 'March 15, 2019',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    cvFileName: 'Selamawit_Tadesse_Executive_CV.pdf',
    cvFileSize: '3.1 MB',
    cvUploadedAt: '2026-01-10 14:15 EAT',
    role: 'MANAGER',
    salaryGrade: 'Grade IX - Senior Department Head',
    branchLocation: 'GIG Corporate Tower, Addis Ababa'
  },
  hr: {
    id: 'GIG-HR-0082',
    fullName: 'Dawit Bekele',
    username: 'dawit.bekele',
    email: 'dawit.bekele@getasewinvestment.com',
    telephone: '+251 91 299 1845',
    emergencyContact: '+251 91 300 4821 (Almaz Bekele - Spouse)',
    department: 'Corporate Human Resources',
    position: 'Corporate Human Resource Officer',
    hireDate: '2017-06-01',
    contractType: 'Permanent',
    memberSince: 'June 01, 2017',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    cvFileName: 'Dawit_Bekele_HR_Officer_Credentials.pdf',
    cvFileSize: '1.8 MB',
    cvUploadedAt: '2026-04-20 09:00 EAT',
    role: 'HR_ADMIN',
    salaryGrade: 'Grade X - Corporate Executive Administration',
    branchLocation: 'GIG Corporate Tower, Addis Ababa'
  },
  ceo: {
    id: 'GIG-EXEC-0001',
    fullName: 'Getasew Ayalew',
    username: 'getasew.ayalew',
    email: 'ceo.office@getasewinvestment.com',
    telephone: '+251 11 667 8900',
    emergencyContact: '+251 91 100 0000 (Executive Secretariat)',
    department: 'Executive Board',
    position: 'Chief Executive Officer & Founder',
    hireDate: '2011-02-22',
    contractType: 'Permanent',
    memberSince: 'February 22, 2011',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    cvFileName: 'Getasew_Ayalew_Corporate_Dossier.pdf',
    cvFileSize: '4.5 MB',
    cvUploadedAt: '2026-01-01 08:00 EAT',
    role: 'CEO',
    salaryGrade: 'Executive Grade - Board Principal',
    branchLocation: 'GIG Headquarters, Addis Ababa'
  }
};

export const SISTER_COMPANIES = [
  {
    id: 'GAIE',
    name: 'Getasew Ayalew Import and Export',
    established: 'February 22, 2003 E.C.',
    type: 'Sole Proprietorship / Group Anchor',
    summary: 'One of the leading high caliber business companies in Ethiopia, offering comprehensive trade services tailored to customer needs. GAIE primarily undertakes machinery rentals, edible oil manufacturing, agricultural export (Soybean, Sesame, Green Mung), and heavy construction machinery importation.',
    coreLines: [
      'Export of Soybean, Sesame and Green Mung Beans',
      'Import of construction machinery and factory raw materials',
      'Edible Oil Manufacturing Industry',
      'Machinery rentals & fleet operations'
    ],
    status: 'Operational · High Output'
  },
  {
    id: 'WEYNUT',
    name: 'Weynut Trading PLC',
    established: '2016 G.C.',
    type: 'Private Limited Company',
    summary: 'Focused on industrial distribution, medical equipment procurement, heavy cargo logistics, and hospital diagnostic hardware distribution throughout Addis Ababa and regional distribution hubs.',
    coreLines: [
      'Import of Human Medicine & Hospital Equipment',
      'Cargo trucks and commercial transport fleets',
      'Wholesale pharmaceutical supply chain',
      'Factory consumables & equipment leasing'
    ],
    status: 'Operational · Expanding'
  },
  {
    id: 'PGM',
    name: 'PGM Sustainable Harvest Marketing PLC',
    established: '2018 G.C.',
    type: 'Private Limited Company',
    summary: 'Pioneering agro-industrial processing, value-added packaging for domestic oilseed markets, animal feeding pellets, and certified green sustainable harvesting initiatives across rural Ethiopian farming cooperatives.',
    coreLines: [
      'Top Edible Oil refining & domestic bottling',
      'Animal feed processing and organic pellets',
      'Contract farming with 12+ regional farmer unions',
      'Sustainable harvest quality assurance laboratories'
    ],
    status: 'Operational · Sustainable Certified'
  }
];

export const PRODUCTS_CATALOG = {
  exportProducts: [
    { name: 'Defatted Soybean', category: 'Agro-Industrial', grade: 'Feed & Food Grade', purity: '99.2%', packaging: '50kg Polypropylene Sacks' },
    { name: 'Green Mung Beans', category: 'Pulses & Legumes', grade: 'Machine Cleaned Export Grade', purity: '98.8%', packaging: '50kg Woven Bags' },
    { name: 'Chickpeas (Desi & Kabuli)', category: 'Pulses & Legumes', grade: 'First Grade Cleaned', purity: '99.0%', packaging: '25kg / 50kg Bags' },
    { name: 'White Pea Beans', category: 'Pulses & Legumes', grade: 'Hand Picked Selected (HPS)', purity: '99.5%', packaging: '50kg Export Bags' },
    { name: 'Soybean Powder', category: 'Processed Agro', grade: 'Micronized Organic', purity: '99.8%', packaging: '25kg Multi-wall Paper' },
    { name: 'Sesame Seeds (Humera & Wollega)', category: 'Oil Seeds', grade: 'Natural Whitish Export Grade', purity: '99.5% Min', packaging: '50kg Jute / PP' },
    { name: 'Niger Seeds', category: 'Oil Seeds', grade: 'Standard Export Purity', purity: '98.5%', packaging: '50kg Poly Sacks' },
    { name: 'Red Kidney Beans', category: 'Pulses & Legumes', grade: 'Dark Red Ethiopian Origin', purity: '99.1%', packaging: '50kg Woven Bags' }
  ],
  importProducts: [
    { name: 'Dump Trucks (Heavy Duty)', origin: 'Sinotruk / HOWO / Shacman', capacity: '25 - 40 Tons', purpose: 'Mining & Infrastructure' },
    { name: 'Cargo Trucks & Haulers', origin: 'European & Asian Spec', capacity: '30 - 60 Tons Long Haul', purpose: 'Cross-border logistics' },
    { name: 'Construction Machineries', origin: 'Caterpillar / Komatsu / XCMG', capacity: 'Excavators, Loaders, Graders', purpose: 'Civil projects & leasing' },
    { name: 'Human Medicine (Essential Formulary)', origin: 'WHO-GMP Certified European/Asian', capacity: 'Tablets, Injectables, IV Fluids', purpose: 'Ministry of Health & Private Hospitals' },
    { name: 'Medical, Laboratory & Hospital Equipment', origin: 'ISO 13485 Certified', capacity: 'Ultrasound, Autoclaves, Hematology Analyzers', purpose: 'Hospital procurement' }
  ],
  manufacturingProducts: [
    { name: 'Animal Feed Factory', output: '450 Metric Tons / Month', product: 'Poultry, Dairy & Cattle Feed Pellets', location: 'Oromia Industrial Hub' },
    { name: 'Top Edible Oil Refinery', output: '120,000 Liters / Month', product: 'Refined Soybean & Sunflower Cooking Oil', location: 'Addis Ababa Kality Zone' },
    { name: 'Plastic Factory', output: '85 Metric Tons / Month', product: 'Heavy-duty crates, preforms, industrial packaging', location: 'Bole Lemi Industrial Zone' }
  ],
  otherServices: [
    { name: 'Real Estate Development', details: 'Commercial complexes and residential condominiums in prime urban centers' },
    { name: 'Machinery Rental Fleet', details: 'Over 85 active heavy equipment units leased for road and dam construction' },
    { name: 'Information Technology & Systems', details: 'Enterprise ERP deployment, supply chain telemetry, hardware imports' },
    { name: 'Commercial Industrial Cleaning', details: 'Institutional facility maintenance, hygienic plant sanitization' }
  ]
};

export const UPCOMING_PROJECTS = [
  {
    id: 'PRJ-01',
    title: 'Bahir Dar Textile & Agro-Industrial Complex',
    area: '40,000 M²',
    location: 'Bahir Dar City, Amhara Region',
    status: 'Site Allocation & Groundbreaking Preparation',
    description: 'Establishment of state-of-the-art textile weaving, modern garment manufacturing, and integrated animal feeding processes with direct export rail corridor link.'
  },
  {
    id: 'PRJ-02',
    title: 'North Shewa Tulefa Agro-Logistics Center',
    area: '18,000 M²',
    location: 'North Shewa Tulefa Woreda, Amhara Region',
    status: 'Land Acquired & Master Civil Planning',
    description: 'Regional aggregation facility for oilseeds, sesame bulk drying, mechanical cleaning stations, and regional trade staging depot.'
  },
  {
    id: 'PRJ-03',
    title: 'Kality Garment & Cargo Mega-Warehouse',
    area: '2,000+ M²',
    location: 'Kality Industrial District, Addis Ababa',
    status: 'Structure Erected & Interior Fit-Out',
    description: 'Specialized bonded warehouse tailored for garment staging, container stuffing, heavy machinery spare parts storage, and cold-chain medical staging.'
  }
];

export const REGIONS_SERVED = [
  'Afar Region',
  'Amhara Region',
  'Benishangul-Gumuz',
  'Gambela',
  'Harari',
  'Oromia',
  'Sidama',
  'Somali',
  'South West Ethiopia',
  'Southern Ethiopia',
  'Tigray',
  'Addis Ababa',
  'Dire Dawa'
];

export const CORE_VALUES = [
  { name: 'Respect', desc: 'Treating all employees, stakeholders, and community partners with utmost dignity.' },
  { name: 'Collaboration', desc: 'Fostering collective synergy across our three sister companies and regional teams.' },
  { name: 'Integrity', desc: 'Conducting all import/export and financial dealings with uncompromising honesty.' },
  { name: 'Accountability', desc: 'Taking full ownership of commitments, project milestones, and quality deliverables.' },
  { name: 'Excellence', desc: 'Striving for international grade standards in commodities and industrial operations.' },
  { name: 'Empowerment', desc: 'Cultivating local Ethiopian talent through continuous training and leadership pathways.' },
  { name: 'Dignity', desc: 'Preserving safe, ethical, and equitable working environments in all facilities.' },
  { name: 'Safety', desc: 'Strict zero-compromise health, safety, and environmental protocols in all factories.' },
  { name: 'Innovation', desc: 'Applying modern ERP, precision agro-processing, and efficient trade logistics.' },
  { name: 'Social Responsibility', desc: 'Investing in local community welfare, educational support, and sustainable agriculture.' },
  { name: 'Customer Centric', desc: 'Tailoring trade and industrial solutions specifically to client needs.' }
];

export const INITIAL_LEAVE_REQUESTS: LeaveRequest[] = [
  {
    id: 'LEV-2026-041',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    type: 'Annual leave',
    startDate: '2026-10-18',
    endDate: '2026-10-22',
    durationDays: 5,
    reason: 'Family engagement and annual rest following successful ERP module migration.',
    status: 'Pending Manager',
    createdAt: '2026-10-05 14:20 EAT'
  },
  {
    id: 'LEV-2026-039',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    type: 'Remote work request',
    startDate: '2026-09-28',
    endDate: '2026-09-29',
    durationDays: 2,
    reason: 'Server firmware upgrade window scheduled over weekend; remote monitoring required.',
    status: 'Approved',
    createdAt: '2026-09-25 09:10 EAT',
    managerDecision: { approved: true, date: '2026-09-26', approver: 'Selamawit Tadesse', comment: 'Approved for off-site monitoring.' },
    hrDecision: { approved: true, date: '2026-09-26', approver: 'Dawit Bekele', comment: 'Remote access logged in security audit.' }
  },
  {
    id: 'LEV-2026-038',
    employeeId: 'GIG-EMP-3102',
    employeeName: 'Kalkidan Girma',
    department: 'Operations & Engineering',
    type: 'Maternity / Paternity',
    startDate: '2026-11-01',
    endDate: '2027-02-01',
    durationDays: 90,
    reason: 'Maternity leave under Ethiopian Labour Proclamation No. 1156/2019 provisions.',
    status: 'Pending HR',
    createdAt: '2026-10-02 11:00 EAT',
    managerDecision: { approved: true, date: '2026-10-03', approver: 'Selamawit Tadesse', comment: 'Department coverage plan verified.' }
  },
  {
    id: 'LEV-2026-035',
    employeeId: 'GIG-EMP-4015',
    employeeName: 'Yared Teshome',
    department: 'Logistics & Fleet',
    type: 'Sick leave',
    startDate: '2026-09-15',
    endDate: '2026-09-17',
    durationDays: 3,
    reason: 'Medical certificate issued by St. Paul Hospital for acute respiratory treatment.',
    status: 'Approved',
    createdAt: '2026-09-15 08:30 EAT',
    managerDecision: { approved: true, date: '2026-09-15', approver: 'Selamawit Tadesse' },
    hrDecision: { approved: true, date: '2026-09-16', approver: 'Dawit Bekele' }
  }
];

export const INITIAL_TASKS: JobTask[] = [
  {
    id: 'TSK-101',
    title: 'Deploy EIMS Role-Based Redirection Module',
    description: 'Ensure multi-factor login token correctly routes regular employees, department managers, and HR administrators to designated dashboards.',
    assignedTo: 'GIG-EMP-2089',
    assignedToName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    priority: 'High',
    status: 'In Progress',
    deadline: '2026-10-12',
    estimatedHours: 16,
    createdAt: '2026-10-01'
  },
  {
    id: 'TSK-102',
    title: 'Conduct Bahir Dar Site Telemetry Sensor Audit',
    description: 'Verify 40,000 M² warehouse perimeter sensor feeds and IoT temperature loggers for agro-commodity storage silos.',
    assignedTo: 'GIG-EMP-2089',
    assignedToName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    priority: 'Medium',
    status: 'Pending',
    deadline: '2026-10-20',
    estimatedHours: 24,
    createdAt: '2026-10-03'
  },
  {
    id: 'TSK-103',
    title: 'Monthly Export Clearance ERP Data Sync',
    description: 'Synchronize sesame and defatted soybean export documentation with Ethiopian Customs Commission Single Window system.',
    assignedTo: 'GIG-EMP-2089',
    assignedToName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    priority: 'High',
    status: 'Completed',
    deadline: '2026-10-05',
    estimatedHours: 8,
    createdAt: '2026-09-28'
  },
  {
    id: 'TSK-104',
    title: 'Q3 Factory Machinery Maintenance Inspection',
    description: 'Complete quarterly calibration on Kality oil refining centrifuge and automated filling line 2.',
    assignedTo: 'GIG-EMP-1044',
    assignedToName: 'Selamawit Tadesse',
    department: 'Operations & Engineering Management',
    priority: 'High',
    status: 'In Progress',
    deadline: '2026-10-15',
    estimatedHours: 40,
    createdAt: '2026-10-02'
  }
];

export const INITIAL_REPORTS: WorkReport[] = [
  {
    id: 'REP-2026-W39',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    reportType: 'Weekly',
    periodDate: 'Week Ending October 04, 2026',
    executiveSummary: 'Maintained 99.94% corporate network uptime across Addis Ababa HQ and regional depots. Completed security audit of employee credentials and automated backup for export manifests.',
    keyAchievements: [
      'Configured two-factor authentication (2FA) verification gateways for EIMS system.',
      'Completed network link failover test with Ethio Telecom fiber redundancy.',
      'Audited ERP user permissions for 120 permanent logistics staff.'
    ],
    challengesEncountered: 'Minor fiber latency during peak afternoon hours in Hawassa regional office; escalated with Ethio Telecom enterprise desk.',
    planForNextPeriod: 'Deploy digital leave workflow calendar integration and complete quarterly KPI assessment submissions.',
    submittedAt: '2026-10-04 17:30 EAT',
    status: 'Reviewed',
    managerComments: 'Exceptional uptime maintenance. Proceed with the leave approval calendar automation.'
  },
  {
    id: 'REP-2026-M09',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    reportType: 'Monthly',
    periodDate: 'September 2026 Comprehensive Report',
    executiveSummary: 'Full-scale monthly technological performance review covering all three sister companies (Getasew Ayalew Import & Export, Weynut Trading, PGM Sustainable Harvest).',
    keyAchievements: [
      'Migrated 100% of staff records to encrypted digital profile format with CV upload capability.',
      'Implemented automated report remainder notifications at 48h and 24h intervals.',
      'Installed biometric time-attendance units at Kality warehouse.'
    ],
    challengesEncountered: 'Staff adoption during the first week required three in-person orientation sessions.',
    planForNextPeriod: 'Roll out executive KPI heatmap visualizer for department heads.',
    submittedAt: '2026-09-30 18:00 EAT',
    status: 'Reviewed',
    managerComments: 'Well-structured progress report. The HR officer noted great improvement in digital record accuracy.'
  }
];

export const INITIAL_GRIEVANCES: FeedbackGrievance[] = [
  {
    id: 'FB-2026-014',
    type: 'Comment',
    category: 'Operations',
    subject: 'Proposal for Automated Freight Manifest Notification',
    message: 'To reduce customs dwell time in Galafi and Modjo dry port, I suggest setting up an automated SMS alert triggered whenever cargo trucks depart Kality warehouse.',
    isAnonymous: false,
    submitterName: 'Amanuel Demelash',
    submitterDepartment: 'Information Technology & Systems',
    attachmentName: 'Freight_SMS_Workflow_Diagram.pdf',
    submittedAt: '2026-10-02 11:15 EAT',
    status: 'Action Taken',
    managementResponse: 'Great initiative. Department Manager and Head of Logistics have approved pilot testing on 10 trucks starting next Monday.'
  },
  {
    id: 'FB-2026-012',
    type: 'Complaint',
    category: 'Facilities & Logistics',
    subject: 'Kality Plant Staff Cafeteria Water Filtration Pressure',
    message: 'The secondary water purification unit in the shift dining area has low pressure during the 12:30 PM lunch break, causing long queues for drinking water.',
    isAnonymous: true,
    submittedAt: '2026-09-27 15:40 EAT',
    status: 'Action Taken',
    managementResponse: 'Facilities team dispatched replacement cartridge and installed an auxiliary pressure booster pump on September 29.'
  }
];

export const KPI_METRICS: KPIMetric[] = [
  {
    id: 'KPI-1',
    quarter: 'Q3 2026',
    kpiCode: 'IT-SYS-01',
    description: 'System Availability & ERP Uptime across all 3 sister companies (Target >= 99.5%)',
    weightage: 25,
    targetScore: 99.5,
    achievedScore: 99.8,
    selfAssessment: 98,
    managerRating: 99,
    status: 'Exceeds Expectations'
  },
  {
    id: 'KPI-2',
    quarter: 'Q3 2026',
    kpiCode: 'SEC-GOV-02',
    description: 'Zero Security Breaches and Successful 2FA Implementation rollout',
    weightage: 25,
    targetScore: 100,
    achievedScore: 100,
    selfAssessment: 100,
    managerRating: 100,
    status: 'Exceeds Expectations'
  },
  {
    id: 'KPI-3',
    quarter: 'Q3 2026',
    kpiCode: 'OPS-TKT-03',
    description: 'Internal Support Ticket SLA Resolution (Average Resolution < 2.5 hours)',
    weightage: 25,
    targetScore: 90,
    achievedScore: 92,
    selfAssessment: 90,
    managerRating: 91,
    status: 'Meets Standard'
  },
  {
    id: 'KPI-4',
    quarter: 'Q3 2026',
    kpiCode: 'REG-EXP-04',
    description: 'Regional Depots Connectivity & Bahir Dar IT Infrastructure Deployment on schedule',
    weightage: 25,
    targetScore: 85,
    achievedScore: 88,
    selfAssessment: 85,
    managerRating: 88,
    status: 'Meets Standard'
  }
];

export const TRAINING_COURSES: TrainingCourse[] = [
  {
    id: 'TRN-HR-01',
    title: 'Project Management',
    instructor: 'Dawit Bekele',
    instructorTitle: 'Corporate HR Officer & Operations Coordinator',
    insertedBy: 'CORPORATE_HR',
    category: 'Leadership & Operations',
    hours: 16,
    enrollmentCount: 148,
    progressPercent: 45,
    status: 'Enrolled',
    description: 'Practical project planning, milestone tracking, budget control, risk management, and on-time delivery for Ethiopian trade, logistics, and manufacturing teams.',
    syllabus: [
      'Defining Clear Project Goals, Scope, and Responsibilities',
      'Building Realistic Schedules, Milestones, and Resource Plans',
      'Managing Risks, Budgets, and Cross-Team Coordination',
      'Project Handover, Quality Review, and Post-Project Evaluation'
    ],
    learningObjectives: [
      'Plan and track projects from kickoff to completion with clear timelines',
      'Identify bottlenecks early and coordinate across regional hubs',
      'Deliver measurable outcomes within approved budgets'
    ]
  },
  {
    id: 'TRN-HR-02',
    title: 'Time Management and Prioritization',
    instructor: 'Dawit Bekele',
    instructorTitle: 'Corporate HR Officer',
    insertedBy: 'CORPORATE_HR',
    category: 'Personal Productivity',
    hours: 10,
    enrollmentCount: 192,
    progressPercent: 100,
    status: 'Completed',
    certificateCode: 'GIG-CERT-2026-TMP-412',
    description: 'Hands-on methods for organizing daily work, separating urgent from high-impact tasks, running focused meetings, and meeting reporting deadlines without burnout.',
    syllabus: [
      'Prioritizing High-Impact Work Using the Priority Matrix',
      'Structuring Daily & Weekly Work Blocks Around Core Goals',
      'Reducing Meeting Overload & Handling Interruptions Professionally',
      'Sustaining Consistent Punctuality and Deadline Discipline'
    ],
    learningObjectives: [
      'Prioritize daily tasks based on business impact and deadlines',
      'Eliminate time-wasting habits and improve weekly output',
      'Balance urgent requests with long-term operational goals'
    ]
  },
  {
    id: 'TRN-HR-03',
    title: 'Business Writing and Communication',
    instructor: 'Dawit Bekele',
    instructorTitle: 'Corporate HR Officer',
    insertedBy: 'CORPORATE_HR',
    category: 'Communication Skills',
    hours: 12,
    enrollmentCount: 165,
    progressPercent: 60,
    status: 'Enrolled',
    description: 'Write clear, polite, and concise emails, daily and weekly work reports, executive memos, and client communications in plain, understandable English.',
    syllabus: [
      'Writing Clear Subject Lines and Direct Actionable Emails',
      'Structuring Daily, Weekly, and Monthly Work Reports for Managers',
      'Drafting Formal Business Letters, Proposals, and Memos',
      'Active Listening and Clear Cross-Departmental Updates'
    ],
    learningObjectives: [
      'Communicate complex updates in simple, clear English',
      'Write structured reports that save managers reading time',
      'Avoid misunderstandings in written requests and approvals'
    ]
  },
  {
    id: 'TRN-HR-04',
    title: 'Leadership & Interpersonal Skills',
    instructor: 'Dawit Bekele & Selamawit Tadesse',
    instructorTitle: 'Corporate HR & Operations Leadership',
    insertedBy: 'CORPORATE_HR',
    category: 'Leadership & Management',
    hours: 18,
    enrollmentCount: 124,
    progressPercent: 25,
    status: 'Available',
    description: 'Develop supportive team leadership, constructive feedback habits, conflict resolution, delegation, and trust-building across Addis Ababa and regional branches.',
    syllabus: [
      'Leading by Example & Building Psychologically Safe Teams',
      'Effective Delegation with Clear Expectations and Support',
      'Holding Constructive 1-on-1 Feedback and Coaching Conversations',
      'Resolving Workplace Disagreements Fairly and Respectfully'
    ],
    learningObjectives: [
      'Motivate teams and delegate responsibilities clearly',
      'Give helpful, respectful feedback that improves performance',
      'Navigate difficult workplace conversations calmly'
    ]
  },
  {
    id: 'TRN-IT-01',
    title: 'Cybersecurity and Data Privacy Awareness',
    instructor: 'Amanuel Demelash',
    instructorTitle: 'IT Manager & System Administrator',
    insertedBy: 'IT_MANAGER',
    category: 'IT & Digital Security',
    hours: 12,
    enrollmentCount: 210,
    progressPercent: 75,
    status: 'Enrolled',
    description: 'Essential security habits for every employee: spotting phishing emails, creating strong passwords, using two-factor verification, and protecting private employee and company data.',
    syllabus: [
      'Spotting Phishing Emails, Fraudulent Links, and Social Engineering',
      'Password Hygiene, Two-Factor Security, and Account Protection',
      'Protecting Employee Privacy and Confidential Company Files',
      'Reporting Suspicious Activity and Lost Devices Immediately'
    ],
    learningObjectives: [
      'Recognize and block common email and phone scams',
      'Protect personal and company accounts from unauthorized access',
      'Follow safe file-sharing and device custody rules'
    ]
  },
  {
    id: 'TRN-IT-02',
    title: 'Data Literacy and Spreadsheet Skills',
    instructor: 'Amanuel Demelash',
    instructorTitle: 'IT Manager & System Administrator',
    insertedBy: 'IT_MANAGER',
    category: 'Digital & Analytical Skills',
    hours: 14,
    enrollmentCount: 136,
    progressPercent: 20,
    status: 'Available',
    description: 'Build practical confidence with spreadsheets, clean data entry, formulas, pivot summaries, KPI tracking tables, and turning operational numbers into clear charts.',
    syllabus: [
      'Organizing Clean Spreadsheets & Preventing Entry Errors',
      'Essential Business Formulas (SUMIFS, XLOOKUP, IF, Averages)',
      'Building Summary Tables and KPI Tracking Dashboards',
      'Presenting Financial and Export Figures Clearly to Leadership'
    ],
    learningObjectives: [
      'Organize operational and financial records accurately in spreadsheets',
      'Use everyday formulas to summarize inventory, payroll, and sales data',
      'Spot data errors quickly before submitting reports'
    ]
  },
  {
    id: 'TRN-HR-05',
    title: 'Workplace Ethics and Compliance',
    instructor: 'Dawit Bekele',
    instructorTitle: 'Corporate HR Officer',
    insertedBy: 'CORPORATE_HR',
    category: 'Governance & Compliance',
    hours: 10,
    enrollmentCount: 225,
    progressPercent: 100,
    status: 'Completed',
    certificateCode: 'GIG-CERT-2026-ETH-518',
    description: 'Understand company integrity standards, anti-bribery rules, fair employee treatment, Ethiopian Labour Proclamation No. 1156/2019, and transparent asset stewardship.',
    syllabus: [
      'Integrity, Anti-Bribery, and Conflict of Interest Standards',
      'Respectful Workplace Conduct and Equal Opportunity',
      'Key Rights & Duties Under Ethiopian Labour Law (Proc. 1156/2019)',
      'Fair Reporting Channels & Whistleblower Protection'
    ],
    learningObjectives: [
      'Apply ethical judgment in procurement, sales, and HR decisions',
      'Understand employee rights, safety duties, and reporting channels',
      'Maintain transparency with company property and funds'
    ]
  },
  {
    id: 'TRN-IT-03',
    title: 'Biometric Attendance Operations & Shift Accuracy',
    instructor: 'Amanuel Demelash',
    instructorTitle: 'IT Manager & System Administrator',
    insertedBy: 'IT_MANAGER',
    category: 'Operations Technology',
    hours: 8,
    enrollmentCount: 180,
    progressPercent: 100,
    status: 'Completed',
    certificateCode: 'GIG-CERT-2026-BIO-901',
    description: 'Practical guide to biometric check-in terminals, 15-minute morning grace window, shift handovers, and logging approved field missions.',
    syllabus: [
      'Using Biometric & RFID Attendance Terminals',
      'Shift Schedules, Grace Periods, and Overtime Rules',
      'Syncing Attendance with Monthly Payroll',
      'Recording Field Travel and Off-Site Assignments'
    ],
    learningObjectives: [
      'Check in and out accurately every shift',
      'Understand overtime and field-duty approvals',
      'Keep attendance logs consistent across all branches'
    ]
  }
];

export const COMPANY_EVENTS: EmployeeEvent[] = [
  {
    id: 'EVT-01',
    title: 'GIG Q3 Strategic Corporate Town Hall & Performance Honors',
    date: '2026-10-25',
    time: '14:00 - 17:30 EAT',
    location: 'GIG Grand Auditorium, 6th Floor Bole Tower & Livestream',
    type: 'Town Hall',
    description: 'Keynote address by Founder & CEO Ato Getasew Ayalew reviewing export achievements, groundbreaking of the Bahir Dar 40,000 M² project, and quarterly employee excellence awards.',
    organizer: 'Corporate Executive Secretariat'
  },
  {
    id: 'EVT-02',
    title: 'Agro-Export Quality Standards & Seed Purity Workshop',
    date: '2026-11-04',
    time: '09:00 - 13:00 EAT',
    location: 'Kality Quality Assurance Center, Addis Ababa',
    type: 'Operational Workshop',
    description: 'Technical calibration on sesame Humera/Wollega export standards, moisture measurement, and phytosanitary certificates.',
    organizer: 'GAIE Commodity Quality Inspection Unit'
  },
  {
    id: 'EVT-03',
    title: 'Annual Inter-Company Sports Day & Employee Family Welfare Gala',
    date: '2026-11-21',
    time: '08:30 - 16:00 EAT',
    location: 'Abebe Bikila Stadium Sports Grounds, Addis Ababa',
    type: 'Social & Welfare',
    description: 'Friendly football tournament between Getasew Ayalew Import/Export, Weynut Trading, and PGM Sustainable Harvest, followed by community family picnic.',
    organizer: 'Corporate HR & Staff Welfare Association'
  }
];

export const COMPANY_NOTICES: CompanyNotice[] = [
  {
    id: 'NOT-1',
    title: 'Strict Adherence to Monthly Work Report Submission Schedule',
    date: '2026-10-04',
    category: 'Reminder',
    body: 'All department managers and permanent staff are reminded that Q3 closing reports are due by the 5th of this month. Automated notifications will remain active in the EIMS header until submitted.',
    isUrgent: true
  },
  {
    id: 'NOT-2',
    title: 'Updated Policy on KPI-Linked Performance Bonus Disbursal',
    date: '2026-09-28',
    category: 'Policy',
    body: 'Permanent employees with KPI scores exceeding 90% in two consecutive quarters will be eligible for Grade Step increment and annual performance dividend as per Group Regulation Article 14.',
    isUrgent: false
  },
  {
    id: 'NOT-3',
    title: 'Bahir Dar 40,000 M² Textile & Agro Project Progress Briefing',
    date: '2026-09-20',
    category: 'Operation',
    body: 'Master site demarcation completed in Bahir Dar City. Civil engineers and logistics personnel deployed for initial boundary construction.',
    isUrgent: false
  }
];

// Org Chart Hierarchy Data matching Image & Executive Chain of Command
export interface OrgMember {
  id: string;
  name: string;
  title: string;
  department: string;
  location: string;
  parentId?: string;
  avatar?: string;
  email: string;
  phone: string;
  chainType: 'TOP_LEADERSHIP' | 'IT_ADMIN' | 'AA_CHAIN' | 'REGIONAL_CHAIN';
  nodeType: 'CEO' | 'CORPORATE_HR' | 'IT_MANAGER' | 'AA_DEPT_MGR' | 'AA_EMPLOYEE' | 'REGIONAL_HR' | 'REGIONAL_DEPT_MGR' | 'REGIONAL_EMPLOYEE';
  boxStyle: 'blue' | 'orange' | 'orange_border' | 'cyan_border' | 'green' | 'light_green';
  interconnectedWithAll?: boolean;
  notes?: string;
}

export const ORG_CHART_MEMBERS: OrgMember[] = [
  // 1. TOP LEADERSHIP
  {
    id: 'CEO',
    name: 'Getasew Ayalew',
    title: 'CEO',
    department: 'Executive Board',
    location: 'Headquarters, Addis Ababa',
    email: 'ceo.office@getasewinvestment.com',
    phone: '+251 11 667 8900',
    chainType: 'TOP_LEADERSHIP',
    nodeType: 'CEO',
    boxStyle: 'blue',
    notes: 'Top Leadership with direct oversight of Corporate HR and the IT Manager.'
  },

  // 2. CORPORATE HR (Under CEO)
  {
    id: 'CHRO',
    name: 'Dawit Bekele',
    title: 'Corporate HR',
    department: 'Corporate Human Resources',
    location: 'Corporate HQ, Addis Ababa',
    parentId: 'CEO',
    email: 'hr.corporate@getasewinvestment.com',
    phone: '+251 91 299 1845',
    chainType: 'TOP_LEADERSHIP',
    nodeType: 'CORPORATE_HR',
    boxStyle: 'orange',
    notes: 'Direct oversight of Addis Ababa Department Managers and Regional HR Managers.'
  },

  // 3. IT MANAGER (Under CEO - System Administrator)
  {
    id: 'IT_MANAGER',
    name: 'Amanuel Demelash',
    title: 'IT Manager',
    department: 'Information Technology & Systems',
    location: 'Headquarters, Addis Ababa',
    parentId: 'CEO',
    email: 'amanueldem17@gmail.com',
    phone: '+251 91 184 7291',
    chainType: 'IT_ADMIN',
    nodeType: 'IT_MANAGER',
    boxStyle: 'orange',
    interconnectedWithAll: true,
    notes: 'Acts as system administrator, interacting with all employees to manage access, fix issues, and adjust system settings based on individual positions.'
  },

  // ==========================================
  // ADDIS ABABA (AA) CHAIN OF COMMAND
  // (AA Dept Managers report to Corporate HR; Employees report to Dept Managers)
  // ==========================================

  // AA Chain Branch 1: Operations
  {
    id: 'AA_DEPT_MGR_OPS',
    name: 'Selamawit Tadesse',
    title: 'Department Manager AA',
    department: 'Operations & Engineering Management',
    location: 'Addis Ababa Hub',
    parentId: 'CHRO',
    email: 'selamawit.t@getasewinvestment.com',
    phone: '+251 91 140 3382',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports directly to Corporate HR. Manages AA Operations and technical employees.'
  },
  {
    id: 'AA_EMP_OPS',
    name: 'Kassahun Melaku & Operations Team',
    title: 'Employees',
    department: 'Operations & Engineering Management',
    location: 'Addis Ababa Hub',
    parentId: 'AA_DEPT_MGR_OPS',
    email: 'ops.staff@getasewinvestment.com',
    phone: '+251 91 555 1122',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Regular employees reporting directly to their AA Department Manager.'
  },

  // AA Chain Branch 2: Logistics & Fleet
  {
    id: 'AA_DEPT_MGR_LOG',
    name: 'Henok Tefera',
    title: 'Department Manager AA',
    department: 'Logistics, Fleet & Import-Export',
    location: 'Addis Ababa Hub',
    parentId: 'CHRO',
    email: 'logistics.head@getasewinvestment.com',
    phone: '+251 91 333 4455',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports directly to Corporate HR. Manages logistics, fleet drivers, and staging officers.'
  },
  {
    id: 'AA_EMP_LOG',
    name: 'Mulugeta Bekele & Fleet Crew',
    title: 'Employees',
    department: 'Logistics, Fleet & Import-Export',
    location: 'Addis Ababa Hub',
    parentId: 'AA_DEPT_MGR_LOG',
    email: 'logistics.crew@getasewinvestment.com',
    phone: '+251 91 444 3322',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Regular fleet drivers and dispatchers reporting to AA Logistics Manager.'
  },

  // AA Chain Branch 3: Finance & Accounts
  {
    id: 'AA_DEPT_MGR_FIN',
    name: 'Alemayehu Kebede',
    title: 'Department Manager AA',
    department: 'Corporate Finance & Accounts',
    location: 'Addis Ababa Hub',
    parentId: 'CHRO',
    email: 'finance@getasewinvestment.com',
    phone: '+251 11 667 8912',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports directly to Corporate HR. Manages corporate finance and accounting team.'
  },
  {
    id: 'AA_EMP_FIN',
    name: 'Tigist Haile & Accounting Officers',
    title: 'Employees',
    department: 'Corporate Finance & Accounts',
    location: 'Addis Ababa Hub',
    parentId: 'AA_DEPT_MGR_FIN',
    email: 'accounts.staff@getasewinvestment.com',
    phone: '+251 91 777 8899',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Regular accountants and billing clerks reporting to AA Finance Manager.'
  },

  // ==========================================
  // REGIONAL CHAIN OF COMMAND
  // (Regional HR reports to Corporate HR -> Regional Dept Mgr reports to Regional HR -> Regional Employees report to Dept Mgr)
  // ==========================================

  // Regional Chain Branch 1: Hawassa Hub
  {
    id: 'RHR_HAWASSA',
    name: 'Marta Asrat',
    title: 'Regional HR',
    department: 'Regional Human Resources',
    location: 'Hawassa Regional Hub, Sidama',
    parentId: 'CHRO',
    email: 'marta.asrat@getasewinvestment.com',
    phone: '+251 91 166 7788',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_HR',
    boxStyle: 'cyan_border',
    notes: 'Reports directly to Corporate HR. Oversees regional staffing and Hawassa Department Managers.'
  },
  {
    id: 'RDM_HAWASSA',
    name: 'Yonas Kebede',
    title: 'Department Manager',
    department: 'Hawassa Agro-Processing & Farm Operations',
    location: 'Hawassa Regional Hub',
    parentId: 'RHR_HAWASSA',
    email: 'yonas.k@getasewinvestment.com',
    phone: '+251 91 199 4321',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports directly to Regional HR Hawassa.'
  },
  {
    id: 'REMP_HAWASSA',
    name: 'Hawassa Agro Technicians & Staff',
    title: 'Employees',
    department: 'Hawassa Agro-Processing & Farm Operations',
    location: 'Hawassa Regional Hub',
    parentId: 'RDM_HAWASSA',
    email: 'hawassa.staff@getasewinvestment.com',
    phone: '+251 91 888 2211',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Regional employees reporting directly to their Regional Department Manager.'
  },

  // Regional Chain Branch 2: Bahir Dar Hub
  {
    id: 'RHR_BAHIR_DAR',
    name: 'Temesgen Worku',
    title: 'Regional HR',
    department: 'Regional Human Resources',
    location: 'Bahir Dar Hub, Amhara Region',
    parentId: 'CHRO',
    email: 'temesgen.w@getasewinvestment.com',
    phone: '+251 91 144 2233',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_HR',
    boxStyle: 'cyan_border',
    notes: 'Reports directly to Corporate HR. Oversees regional staffing and Bahir Dar Department Managers.'
  },
  {
    id: 'RDM_BAHIR_DAR',
    name: 'Eng. Solomon Desta',
    title: 'Department Manager',
    department: 'Bahir Dar 40,000 M² Project & Engineering',
    location: 'Bahir Dar Hub',
    parentId: 'RHR_BAHIR_DAR',
    email: 'eng.desta@getasewinvestment.com',
    phone: '+251 91 222 3344',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports directly to Regional HR Bahir Dar.'
  },
  {
    id: 'REMP_BAHIR_DAR',
    name: 'Bahir Dar Site Engineers & Technicians',
    title: 'Employees',
    department: 'Bahir Dar 40,000 M² Project & Engineering',
    location: 'Bahir Dar Hub',
    parentId: 'RDM_BAHIR_DAR',
    email: 'bahirdar.site@getasewinvestment.com',
    phone: '+251 91 666 4433',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Regional employees reporting directly to their Regional Department Manager.'
  },

  // Regional Chain Branch 3: Dire Dawa / Modjo Hub
  {
    id: 'RHR_DIRE_DAWA',
    name: 'Kidus Hailu',
    title: 'Regional HR',
    department: 'Regional Human Resources',
    location: 'Dire Dawa / Modjo Dry Port Hub',
    parentId: 'CHRO',
    email: 'kidus.h@getasewinvestment.com',
    phone: '+251 91 333 9988',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_HR',
    boxStyle: 'cyan_border',
    notes: 'Reports directly to Corporate HR. Oversees regional staffing and Modjo Department Managers.'
  },
  {
    id: 'RDM_DIRE_DAWA',
    name: 'Tsegaye Hailu',
    title: 'Department Manager',
    department: 'Modjo Container Terminal & Transit Depot',
    location: 'Modjo / Dire Dawa Hub',
    parentId: 'RHR_DIRE_DAWA',
    email: 'factory.manager@getasewinvestment.com',
    phone: '+251 91 444 5566',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports directly to Regional HR Dire Dawa / Modjo Hub.'
  },
  {
    id: 'REMP_DIRE_DAWA',
    name: 'Modjo Terminal Crew & Cargo Handlers',
    title: 'Employees',
    department: 'Modjo Container Terminal & Transit Depot',
    location: 'Modjo / Dire Dawa Hub',
    parentId: 'RDM_DIRE_DAWA',
    email: 'modjo.crew@getasewinvestment.com',
    phone: '+251 91 999 7766',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Regional employees reporting directly to their Regional Department Manager.'
  },

  // Additional AA Chain Branch 4: Commercial, Trading & Export Sales
  {
    id: 'AA_DEPT_MGR_COMM',
    name: 'Biruk Teshome',
    title: 'Department Manager AA',
    department: 'Commercial, Export & Commodity Sales',
    location: 'Addis Ababa Hub',
    parentId: 'CHRO',
    email: 'biruk.t@getasewinvestment.com',
    phone: '+251 91 223 8844',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports directly to Corporate HR. Manages international grain exports and key accounts.'
  },
  {
    id: 'AA_EMP_COMM',
    name: 'Commercial Account Officers & Sales Associates',
    title: 'Employees',
    department: 'Commercial, Export & Commodity Sales',
    location: 'Addis Ababa Hub',
    parentId: 'AA_DEPT_MGR_COMM',
    email: 'export.sales@getasewinvestment.com',
    phone: '+251 91 555 4321',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Regular commodity trading officers reporting to AA Commercial Manager.'
  },

  // Additional AA Chain Branch 5: Quality Assurance & Standards
  {
    id: 'AA_DEPT_MGR_QA',
    name: 'Senait Getachew',
    title: 'Department Manager AA',
    department: 'Quality Assurance, ISO & Safety Standards',
    location: 'Addis Ababa Hub',
    parentId: 'CHRO',
    email: 'qa.director@getasewinvestment.com',
    phone: '+251 91 887 6543',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports directly to Corporate HR. Supervises laboratory quality verification.'
  },
  {
    id: 'AA_EMP_QA',
    name: 'Lab Chemists, Grading Inspectors & Safety Officers',
    title: 'Employees',
    department: 'Quality Assurance, ISO & Safety Standards',
    location: 'Addis Ababa Hub',
    parentId: 'AA_DEPT_MGR_QA',
    email: 'quality.lab@getasewinvestment.com',
    phone: '+251 91 777 6655',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Laboratory quality personnel reporting to AA Quality Assurance Manager.'
  },

  // Additional Regional Chain Branch 4: Mekelle Regional Transit Depot
  {
    id: 'RHR_MEKELLE',
    name: 'Almaz Wolde',
    title: 'Regional HR',
    department: 'Regional Human Resources',
    location: 'Mekelle Regional Transit Hub, Tigray',
    parentId: 'CHRO',
    email: 'almaz.w@getasewinvestment.com',
    phone: '+251 91 444 8877',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_HR',
    boxStyle: 'cyan_border',
    notes: 'Reports directly to Corporate HR. Oversees regional staffing and Mekelle Department Managers.'
  },
  {
    id: 'RDM_MEKELLE',
    name: 'Berhane Gebre',
    title: 'Department Manager',
    department: 'Northern Regional Logistics Depot',
    location: 'Mekelle Regional Transit Hub',
    parentId: 'RHR_MEKELLE',
    email: 'berhane.g@getasewinvestment.com',
    phone: '+251 91 222 9900',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports directly to Regional HR Mekelle.'
  },
  {
    id: 'REMP_MEKELLE',
    name: 'Northern Fleet Operators & Warehouse Crew',
    title: 'Employees',
    department: 'Northern Regional Logistics Depot',
    location: 'Mekelle Regional Transit Hub',
    parentId: 'RDM_MEKELLE',
    email: 'mekelle.staff@getasewinvestment.com',
    phone: '+251 91 888 7766',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Regional employees reporting directly to their Regional Department Manager.'
  },

  // Executive Advisory Directorate
  {
    id: 'EXEC_AUDIT',
    name: 'Helen Kassaye',
    title: 'Chief Internal Auditor & Risk Counsel',
    department: 'Internal Audit & Risk Oversight Directorate',
    location: 'Corporate HQ, Addis Ababa',
    parentId: 'CEO',
    email: 'audit.head@getasewinvestment.com',
    phone: '+251 91 112 3344',
    chainType: 'TOP_LEADERSHIP',
    nodeType: 'CORPORATE_HR',
    boxStyle: 'orange',
    notes: 'Independent audit and risk oversight reporting directly to CEO.'
  },
  {
    id: 'EXEC_LEGAL',
    name: 'Advocate Mesfin Gebremariam',
    title: 'Senior Corporate Legal Counsel',
    department: 'Legal Affairs & Statutory Regulatory Directorate',
    location: 'Corporate HQ, Addis Ababa',
    parentId: 'CEO',
    email: 'legal.counsel@getasewinvestment.com',
    phone: '+251 91 223 9911',
    chainType: 'TOP_LEADERSHIP',
    nodeType: 'CORPORATE_HR',
    boxStyle: 'orange',
    notes: 'Corporate legal defense, contract governance, and Labour Proclamation 1156/2019 compliance reporting to CEO.'
  },

  // Additional Regional Chain Branch 5: Kality Industrial & Manufacturing Complex
  {
    id: 'RHR_KALITY',
    name: 'Daniel Moges',
    title: 'Plant Regional HR',
    department: 'Plant Human Resources & Industrial Welfare',
    location: 'Kality Industrial Complex, Addis Ababa',
    parentId: 'CHRO',
    email: 'daniel.moges@getasewinvestment.com',
    phone: '+251 91 444 8899',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_HR',
    boxStyle: 'cyan_border',
    notes: 'Reports directly to Corporate HR. Oversees manufacturing personnel and safety compliance.'
  },
  {
    id: 'RDM_KALITY',
    name: 'Eng. Solomon Desta',
    title: 'Plant Operations & Technical Manager',
    department: 'Top Edible Oil Refining & Animal Feed Processing',
    location: 'Kality Industrial Complex',
    parentId: 'RHR_KALITY',
    email: 'eng.desta@getasewinvestment.com',
    phone: '+251 91 222 3344',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports to Plant Regional HR. Manages edible oil centrifuges and feed pellet production lines.'
  },
  {
    id: 'REMP_KALITY',
    name: 'Bereket Tulu & Refinery Technical Team',
    title: 'Employees',
    department: 'Top Edible Oil Refining & Animal Feed Processing',
    location: 'Kality Industrial Complex',
    parentId: 'RDM_KALITY',
    email: 'refinery.crew@getasewinvestment.com',
    phone: '+251 91 789 0123',
    chainType: 'REGIONAL_CHAIN',
    nodeType: 'REGIONAL_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Industrial plant technicians, chemical lab assistants, and automated line operators.'
  },

  // Additional Chain: Agricultural Extension & Sourcing Liaison
  {
    id: 'AA_DEPT_MGR_AGRI',
    name: 'Dr. Getachew Assefa',
    title: 'Department Manager AA',
    department: 'Agro-Commodity Sourcing & Farmer Cooperatives',
    location: 'Corporate HQ, Addis Ababa',
    parentId: 'CHRO',
    email: 'agro.sourcing@getasewinvestment.com',
    phone: '+251 91 334 7722',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_DEPT_MGR',
    boxStyle: 'orange_border',
    notes: 'Reports to Corporate HR. Manages direct contract farming relationships and raw oilseed aggregations.'
  },
  {
    id: 'AA_EMP_AGRI',
    name: 'Tewodros Kassaye & Field Agronomists',
    title: 'Employees',
    department: 'Agro-Commodity Sourcing & Farmer Cooperatives',
    location: 'Regional Farming Corridors (Oromia & Amhara)',
    parentId: 'AA_DEPT_MGR_AGRI',
    email: 'field.agronomy@getasewinvestment.com',
    phone: '+251 91 890 1234',
    chainType: 'AA_CHAIN',
    nodeType: 'AA_EMPLOYEE',
    boxStyle: 'green',
    notes: 'Field agronomists, soil testing technicians, and farmer union extension liaisons.'
  }
];

export const RULES_AND_REGULATIONS = [
  {
    code: 'POL-01',
    title: 'Standard Working Hours, Attendance & Punctuality',
    description: 'Official group operating hours are Monday through Friday, 8:30 AM to 5:30 PM (with a 1-hour lunch break), and Saturday from 8:30 AM to 12:30 PM. All employees are required to log biometric check-ins upon arrival and departure.',
    penalties: [
      { offense: '1st Unexcused Tardiness (>15 mins)', consequence: 'Verbal notification recorded in electronic attendance' },
      { offense: '2nd Tardiness within calendar month', consequence: 'Formal written reprimand by direct supervisor' },
      { offense: '3rd Repeated Tardiness or unauthorized departure', consequence: 'Salary deduction equivalent to half day work and HR counselling' }
    ]
  },
  {
    code: 'POL-02',
    title: 'Workplace Safety, Heavy Machinery & Factory Floor Protocols',
    description: 'Mandatory Personal Protective Equipment (PPE) is strictly enforced in all Kality manufacturing plants, warehousing yards, and machinery rental depots. No employee or visitor may enter operational zones without safety boots and hard hats.',
    penalties: [
      { offense: 'Failure to wear mandatory PPE', consequence: 'Immediate removal from factory floor + formal written safety warning' },
      { offense: 'Unauthorized operation of heavy machinery or trucks', consequence: '14-day administrative suspension + mandatory safety re-certification' },
      { offense: 'Willful bypass of safety guard or emergency shutoff', consequence: 'Gross negligence referral to Corporate Disciplinary Committee' }
    ]
  },
  {
    code: 'POL-03',
    title: 'Periodic Reporting & Information Management (EIMS)',
    description: 'In accordance with operational guidelines, weekly activity reports must be submitted on Fridays before 5:30 PM, and monthly reports must be finalized before the 5th of each month via the EIMS portal.',
    penalties: [
      { offense: 'Late submission without prior supervisor notice', consequence: 'EIMS automated alert flag + notification to Department Manager' },
      { offense: 'Consecutive unsubmitted periodic reports', consequence: 'Negative impact on quarterly KPI score (up to -10% deduction)' }
    ]
  },
  {
    code: 'POL-04',
    title: 'Confidentiality, Trade Secrets & Import-Export Integrity',
    description: 'Employees must maintain strict confidentiality regarding commodity export pricing formulas, international buyer registries, freight forwarding contracts, and banking letters of credit.',
    penalties: [
      { offense: 'Unauthorized disclosure of internal commercial data', consequence: 'Immediate suspension, disciplinary tribunal, and legal prosecution under Ethiopian commercial law' },
      { offense: 'Conflict of interest / unauthorized external trading', consequence: 'Summary termination under Proclamation 1156/2019 Article 27' }
    ]
  },
  {
    code: 'POL-05',
    title: 'Feedback, Grievances & Anti-Harassment Standards',
    description: 'Getasew Investment Group guarantees a respectful, harassment-free workplace. Permanent employees are encouraged to submit comments and complaints directly to top management through the EIMS grievance channel.',
    penalties: [
      { offense: 'Retaliation against any whistle-blower or complainant', consequence: 'Strict disciplinary dismissal and removal from supervisory role' },
      { offense: 'Frivolous or malicious slanderous allegations', consequence: 'Official warning and mandatory ethics mediation' }
    ]
  }
];

export const CONTRACT_DOCUMENT = {
  contractTitle: 'PERMANENT CONTRACT OF EMPLOYMENT',
  employerName: 'GETASEW INVESTMENT GROUP (GIG)',
  employerRepresentative: 'Ato Getasew Ayalew (CEO & Executive Chairman)',
  employeeName: 'Mr. Amanuel Demelash',
  employeeId: 'GIG-EMP-2089',
  nationalId: 'ET-AA-99201-B',
  position: 'Senior IT Systems & ERP Operations Lead',
  department: 'Information Technology & Systems',
  contractType: 'Permanent / Full-Time Indefinite',
  effectiveDate: 'August 11, 2022',
  probationPeriod: '60 Days (Successfully Completed on October 11, 2022)',
  dutyStation: 'Addis Ababa (with travel to Bahir Dar, Hawassa, and regional sister company facilities)',
  compensation: {
    baseSalaryETB: '45,000 ETB / Month',
    transportAllowanceETB: '8,000 ETB / Month',
    housingHardshipAllowanceETB: '6,500 ETB / Month',
    grossMonthlyETB: '59,500 ETB / Month',
    pensionContribution: '11% Employer + 7% Employee as mandated by Ethiopian Social Security Agency',
    annualBonus: 'Eligible for 1 to 3 months gross salary based on verified annual KPI score exceeding 85%'
  },
  leaveEntitlements: {
    annualLeave: '16 working days per initial year + 1 additional working day for every 2 full years of service',
    sickLeave: 'Up to 6 months in total over 12 months with medical board certification as per Proclamation 1156/2019',
    maternityPaternity: '120 consecutive calendar days for maternity / 3 consecutive working days for paternity',
    mourningLeave: '3 consecutive working days for immediate family bereavement'
  },
  terminationTerms: 'Either party may terminate this employment agreement by giving thirty (30) days prior written notice, or payment in lieu of notice, subject to the conditions provided in Ethiopian Labour Proclamation No. 1156/2019.'
};

export const EMPLOYEE_BENEFITS = [
  {
    title: 'GIG saving',
    category: 'Financial Welfare & Cooperative',
    eligibility: 'All Permanent & Confirmed Employees',
    coverage: 'Internal staff savings & credit scheme. Employees can contribute 5%–20% of monthly salary with a guaranteed 9.5% annual corporate yield, matched savings grants, and instant emergency liquidity.',
    linkedToKPI: false,
    benefitValue: '9.5% Annual Interest · Matching Grants'
  },
  {
    title: 'GIG loan',
    category: 'Loan & Credit Facilities',
    eligibility: 'Permanent Employees with >= 6 Months Service',
    coverage: 'Flexible zero-interest staff emergency loans and salary advances up to 6 months gross salary. Automatic payroll deduction and transparent redeposit plan tracking.',
    linkedToKPI: false,
    benefitValue: 'Up to ETB 100,000 · 0% Interest'
  },
  {
    title: 'Transportation',
    category: 'Mobility & Commuter Logistics',
    eligibility: 'All Corporate & Regional Operating Staff',
    coverage: 'Subsidized group commuter shuttle buses running across Addis Ababa corridors (Megenagna, Mexico, Tor Hailoch, Kality, CMC) plus ETB 8,000 monthly statutory transport allowance and field fuel vouchers.',
    linkedToKPI: false,
    benefitValue: 'ETB 8,000 / Month + Free Shuttle Bus'
  },
  {
    title: 'House allowance',
    category: 'Housing & Living Support',
    eligibility: 'All Full-Time Permanent Employees',
    coverage: 'Monthly housing allowance of ETB 6,500 included in statutory payroll compensation, plus additional regional hardship housing subsidies for personnel stationed at Sidama/Hawassa and Bahir Dar hubs.',
    linkedToKPI: false,
    benefitValue: 'ETB 6,500 / Month + Regional Subsidy'
  },
  {
    title: '🎓 Professional training',
    category: 'Academic & Career Development',
    eligibility: 'All Permanent Staff & High Performers',
    coverage: 'Full corporate tuition sponsorship for university degrees (AAU), post-graduate programs, and global professional accreditations (Cisco CCNA, PMP, ACCA, OHS Safety, ERP Specializations) with certification fee coverage.',
    linkedToKPI: true,
    benefitValue: '100% Tuition & Exam Fee Sponsorship'
  },
  {
    title: 'Comprehensive Medical & Hospitalization Insurance',
    category: 'Healthcare',
    eligibility: 'All Permanent Employees & Up to 4 Direct Dependents',
    coverage: '100% outpatient and inpatient care at recognized hospitals in Addis Ababa, Hawassa, and Bahir Dar, including prescription coverage.',
    linkedToKPI: false,
    benefitValue: '100% Hospitalization & Pharmacy'
  },
  {
    title: 'KPI-Linked Performance Incentive & Annual Dividend',
    category: 'Financial Incentive',
    eligibility: 'Permanent Employees with KPI >= 85%',
    coverage: 'Quarterly bonus multiplier equivalent to 15% to 35% of monthly salary based on department & individual scorecard achievement.',
    linkedToKPI: true,
    benefitValue: '15% – 35% Quarterly Bonus'
  }
];

// GIG Digital Knowledge Library & Resource Documents (Including Curated Self-Help Books)
export const GIG_LIBRARY_DOCUMENTS = [
  {
    id: 'BOOK-001',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self-Help & Personal Growth' as const,
    fileFormat: 'BOOK' as const,
    fileSize: '320 Pages · Study Guide',
    updatedDate: '2026-10-12',
    downloadCount: 642,
    coverImageKey: 'atomic_habits' as const,
    readingTime: '20 min executive summary',
    description: 'An easy and proven way to build good habits and break bad ones through tiny 1% daily improvements, habit stacking, and designing an environment that supports peak performance.',
    sisterCompany: 'GIG Personal Growth & Leadership Shelf',
    keyLessons: [
      'Small 1% improvements compound into remarkable career and personal results over time.',
      'Focus on building reliable daily systems rather than obsessing over isolated goals.',
      'Make good habits obvious, attractive, easy, and satisfying inside your workspace.',
      'Identity-based habits: every action is a vote for the type of professional you want to become.'
    ]
  },
  {
    id: 'BOOK-002',
    title: 'The Four Agreements',
    author: 'Don Miguel Ruiz',
    category: 'Self-Help & Personal Growth' as const,
    fileFormat: 'BOOK' as const,
    fileSize: '160 Pages · Study Guide',
    updatedDate: '2026-10-10',
    downloadCount: 518,
    coverImageKey: 'four_agreements' as const,
    readingTime: '15 min executive summary',
    description: 'A practical guide to personal freedom, calm decision-making, and healthier workplace relationships built on four simple daily commitments.',
    sisterCompany: 'GIG Personal Growth & Leadership Shelf',
    keyLessons: [
      '1. Be impeccable with your word — speak with integrity and avoid workplace gossip.',
      '2. Do not take anything personally — others’ reactions reflect their own reality, not your worth.',
      '3. Do not make assumptions — ask clear questions directly to prevent misunderstandings.',
      '4. Always do your best — give honest effort consistently without harsh self-judgment.'
    ]
  },
  {
    id: 'BOOK-003',
    title: 'Set Boundaries, Find Peace',
    author: 'Nedra Glover Tawwab',
    category: 'Self-Help & Personal Growth' as const,
    fileFormat: 'BOOK' as const,
    fileSize: '288 Pages · Study Guide',
    updatedDate: '2026-10-08',
    downloadCount: 489,
    coverImageKey: 'set_boundaries' as const,
    readingTime: '18 min executive summary',
    description: 'A practical guide to reclaiming balance, protecting work-life energy, saying no respectfully, and communicating clear limits with colleagues and teams.',
    sisterCompany: 'GIG Personal Growth & Leadership Shelf',
    keyLessons: [
      'Clear boundaries protect your focus, prevent burnout, and improve team trust.',
      'Say what you mean directly and kindly without over-apologizing or feeling guilty.',
      'Protect personal rest hours and communicate realistic turnaround times on tasks.',
      'Healthy boundaries create sustainable, high-quality long-term performance.'
    ]
  },
  {
    id: 'BOOK-004',
    title: 'Crucial Conversations',
    author: 'Kerry Patterson, Joseph Grenny, Ron McMillan & Al Switzler',
    category: 'Self-Help & Personal Growth' as const,
    fileFormat: 'BOOK' as const,
    fileSize: '272 Pages · Study Guide',
    updatedDate: '2026-10-05',
    downloadCount: 574,
    coverImageKey: 'crucial_conversations' as const,
    readingTime: '22 min executive summary',
    description: 'Tools for talking calmly and constructively when stakes are high, opinions differ, and emotions run strong in project reviews, management meetings, and negotiations.',
    sisterCompany: 'GIG Personal Growth & Leadership Shelf',
    keyLessons: [
      'Start with the right motive: focus on mutual purpose and shared team success.',
      'Make it safe to speak honestly by showing respect even when you disagree.',
      'Share observable facts first before explaining your conclusions, and invite other views.',
      'End every crucial conversation with clear ownership, deadlines, and follow-up.'
    ]
  },
  {
    id: 'LIB-001',
    title: 'Ethiopian Labour Proclamation No. 1156/2019 Legal Handbook',
    category: 'Policies & Labour Law' as const,
    fileFormat: 'PDF' as const,
    fileSize: '4.2 MB',
    updatedDate: '2026-08-15',
    downloadCount: 382,
    description: 'Comprehensive statutory guide covering employee rights, maximum overtime allowances, severance terms, and disciplinary committee regulations in Ethiopia.',
    sisterCompany: 'Getasew Investment Group (HQ)'
  },
  {
    id: 'LIB-002',
    title: 'SOP-AGRI-04: Sesame Seed & Soybean Export Quality Inspection Protocol',
    category: 'SOPs & Technical Manuals' as const,
    fileFormat: 'PDF' as const,
    fileSize: '2.8 MB',
    updatedDate: '2026-09-10',
    downloadCount: 214,
    description: 'Standard operating manual for moisture sampling, mechanical cleaning, and phytosanitary container stuffing at Kality and Modjo dry port.',
    sisterCompany: 'Getasew Ayalew Import and Export'
  },
  {
    id: 'LIB-003',
    title: 'SOP-PLANT-09: Edible Oil Refining Centrifuge Safety & Maintenance Manual',
    category: 'SOPs & Technical Manuals' as const,
    fileFormat: 'PDF' as const,
    fileSize: '6.1 MB',
    updatedDate: '2026-07-22',
    downloadCount: 165,
    description: 'Technical preventive maintenance procedures for centrifugal pumps, pressure vessels, and automated filling lines at the Kality refinery.',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC'
  },
  {
    id: 'LIB-004',
    title: 'Official GIG Digital Leave & Permission Request Form Template',
    category: 'Official Forms & Templates' as const,
    fileFormat: 'DOCX' as const,
    fileSize: '540 KB',
    updatedDate: '2026-09-01',
    downloadCount: 520,
    description: 'Standard printable paper form used for offline leave endorsements, duty delegation receipts, and medical certificate submission.',
    sisterCompany: 'Corporate HR'
  },
  {
    id: 'LIB-005',
    title: 'Field Expense & Regional Per-Diem Reimbursement Voucher',
    category: 'Official Forms & Templates' as const,
    fileFormat: 'XLSX' as const,
    fileSize: '820 KB',
    updatedDate: '2026-08-30',
    downloadCount: 440,
    description: 'Pre-calculated spreadsheet for travel allowances to Bahir Dar, Hawassa, North Shewa, and Modjo dry port operations.',
    sisterCompany: 'Corporate Finance & Accounts'
  },
  {
    id: 'LIB-006',
    title: 'ISO 9001:2015 Quality Management System Manual (GIG Group)',
    category: 'Quality & Safety (ISO)' as const,
    fileFormat: 'PDF' as const,
    fileSize: '5.6 MB',
    updatedDate: '2026-06-18',
    downloadCount: 310,
    description: 'Certified operational quality manual detailing internal audit criteria, continuous improvement, and customer satisfaction audits.',
    sisterCompany: 'Getasew Investment Group (HQ)'
  },
  {
    id: 'LIB-007',
    title: 'Occupational Health and Safety (OHS) Factory Floor Standards',
    category: 'Quality & Safety (ISO)' as const,
    fileFormat: 'PDF' as const,
    fileSize: '3.4 MB',
    updatedDate: '2026-08-04',
    downloadCount: 290,
    description: 'Mandatory PPE usage guidelines, hazardous chemical storage protocols, fire emergency drill instructions, and first-aid response procedures.',
    sisterCompany: 'Operations & Engineering'
  },
  {
    id: 'LIB-008',
    title: 'GIG Annual Trade & Agro-Industrial Performance Report 2025/2026',
    category: 'Corporate Reports' as const,
    fileFormat: 'PDF' as const,
    fileSize: '8.9 MB',
    updatedDate: '2026-09-25',
    downloadCount: 475,
    description: 'Comprehensive financial report and executive review of commodity export tonnages, heavy machinery fleet utilization, and Bahir Dar 40,000 M² project milestones.',
    sisterCompany: 'Executive Secretariat'
  }
];

// Employee Payslips (Commercial Bank of Ethiopia / Dashen Bank disbursement records)
export const INITIAL_PAYSLIPS = [
  {
    id: 'PAY-2026-09',
    month: 'September 2026',
    periodYear: 2026,
    baseSalaryETB: 45000,
    transportAllowanceETB: 8000,
    housingAllowanceETB: 6500,
    performanceBonusETB: 4500,
    grossPayETB: 64000,
    incomeTaxETB: 15450,
    employeePensionETB: 3150, // 7% of 45,000
    employerPensionETB: 4950, // 11% of 45,000
    otherDeductionsETB: 0,
    netPayETB: 45400,
    bankName: 'Commercial Bank of Ethiopia (CBE)',
    accountNumber: '1000293847291 (Bole Branch)',
    disbursedDate: '2026-09-28'
  },
  {
    id: 'PAY-2026-08',
    month: 'August 2026',
    periodYear: 2026,
    baseSalaryETB: 45000,
    transportAllowanceETB: 8000,
    housingAllowanceETB: 6500,
    performanceBonusETB: 0,
    grossPayETB: 59500,
    incomeTaxETB: 14100,
    employeePensionETB: 3150,
    employerPensionETB: 4950,
    otherDeductionsETB: 0,
    netPayETB: 42250,
    bankName: 'Commercial Bank of Ethiopia (CBE)',
    accountNumber: '1000293847291 (Bole Branch)',
    disbursedDate: '2026-08-28'
  },
  {
    id: 'PAY-2026-07',
    month: 'July 2026',
    periodYear: 2026,
    baseSalaryETB: 45000,
    transportAllowanceETB: 8000,
    housingAllowanceETB: 6500,
    performanceBonusETB: 3000,
    grossPayETB: 62500,
    incomeTaxETB: 14950,
    employeePensionETB: 3150,
    employerPensionETB: 4950,
    otherDeductionsETB: 0,
    netPayETB: 44400,
    bankName: 'Commercial Bank of Ethiopia (CBE)',
    accountNumber: '1000293847291 (Bole Branch)',
    disbursedDate: '2026-07-28'
  }
];

// Employee Biometric Attendance Logs (Page 6 & 8)
export const INITIAL_ATTENDANCE = [
  {
    id: 'ATT-01',
    date: '2026-10-12',
    dayOfWeek: 'Monday',
    checkIn: '08:24 AM',
    checkOut: '05:32 PM',
    workingHours: 8.5,
    status: 'Present' as const,
    location: 'Bole Corporate Tower, Addis Ababa'
  },
  {
    id: 'ATT-02',
    date: '2026-10-09',
    dayOfWeek: 'Friday',
    checkIn: '08:28 AM',
    checkOut: '05:35 PM',
    workingHours: 8.5,
    status: 'Present' as const,
    location: 'Bole Corporate Tower, Addis Ababa'
  },
  {
    id: 'ATT-03',
    date: '2026-10-08',
    dayOfWeek: 'Thursday',
    checkIn: '08:15 AM',
    checkOut: '05:40 PM',
    workingHours: 8.7,
    status: 'Present' as const,
    location: 'Kality Plant Server Room'
  },
  {
    id: 'ATT-04',
    date: '2026-10-07',
    dayOfWeek: 'Wednesday',
    checkIn: '08:42 AM',
    checkOut: '05:30 PM',
    workingHours: 8.1,
    status: 'Late' as const,
    location: 'Bole Corporate Tower, Addis Ababa'
  },
  {
    id: 'ATT-05',
    date: '2026-10-06',
    dayOfWeek: 'Tuesday',
    checkIn: '08:20 AM',
    checkOut: '05:30 PM',
    workingHours: 8.5,
    status: 'Present' as const,
    location: 'Bole Corporate Tower, Addis Ababa'
  }
];

// Assigned Company Assets & Equipment
export const INITIAL_ASSIGNED_ASSETS: AssignedAsset[] = [
  {
    id: 'AST-01',
    assetTag: 'GIG-IT-LTP-088',
    name: 'Lenovo ThinkPad P16 Mobile Workstation',
    category: 'IT Hardware' as const,
    serialNumber: 'PF3X8920-ET',
    issuedDate: '2024-02-15',
    condition: 'Excellent' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-EMP-2089',
    assignedToEmployeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    location: 'Bole Corporate Tower, Addis Ababa',
    valueETB: 185000,
    notes: 'Primary engineering workstation equipped with dual NVMe encrypted drives.'
  },
  {
    id: 'AST-02',
    assetTag: 'GIG-SEC-TAG-2089',
    name: 'Encrypted Biometric Smart ID Badge & Gate Pass',
    category: 'Access & Security' as const,
    serialNumber: 'RFID-GIG-2089-AA',
    issuedDate: '2022-08-11',
    condition: 'Good' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-EMP-2089',
    assignedToEmployeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    location: 'Bole Corporate Tower, Addis Ababa',
    valueETB: 4500,
    notes: 'Level 4 master cryptographic security access key.'
  },
  {
    id: 'AST-03',
    assetTag: 'GIG-SAF-PPE-104',
    name: 'Industrial Heavy Duty Hard Hat & Steel-Toe Boots (Size 43)',
    category: 'Safety & PPE' as const,
    serialNumber: 'PPE-EN397-2025',
    issuedDate: '2025-01-20',
    condition: 'Good' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-EMP-2089',
    assignedToEmployeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    location: 'Kality Plant Server Room',
    valueETB: 8500,
    notes: 'Certified for plant visits and warehouse server installations.'
  },
  {
    id: 'AST-04',
    assetTag: 'GIG-TEL-SIM-412',
    name: 'Corporate Post-Paid SIM & Mobile 5G Router (Ethio Telecom)',
    category: 'IT Hardware' as const,
    serialNumber: 'SIM-89251-4091',
    issuedDate: '2023-04-10',
    condition: 'Excellent' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-EMP-2089',
    assignedToEmployeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    location: 'Headquarters, Addis Ababa',
    valueETB: 14000,
    notes: 'Enterprise unlimited data package for 24/7 on-call failover.'
  },
  {
    id: 'AST-05',
    assetTag: 'GIG-VEH-014',
    name: 'Toyota Hilux 4x4 Double Cabin Field Operations Pickup',
    category: 'Vehicle & Logistics' as const,
    serialNumber: 'VIN-AHTFR22P80912',
    issuedDate: '2023-06-15',
    condition: 'Good' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-MGR-1044',
    assignedToEmployeeName: 'Selamawit Tadesse',
    department: 'Operations & Engineering Management',
    location: 'Addis Ababa HQ / Kality Corridor',
    valueETB: 4800000,
    notes: 'Equipped with GPS telematics tracker and corporate commercial permit.'
  },
  {
    id: 'AST-06',
    assetTag: 'GIG-IT-LTP-102',
    name: 'Dell Latitude 5540 Core i7 Executive Laptop',
    category: 'IT Hardware' as const,
    serialNumber: 'DL-5540-88192',
    issuedDate: '2024-01-10',
    condition: 'Excellent' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-HR-0082',
    assignedToEmployeeName: 'Dawit Bekele',
    department: 'Corporate Human Resources',
    location: 'Bole Corporate Tower, Addis Ababa',
    valueETB: 125000,
    notes: 'Corporate HR master management terminal.'
  },
  {
    id: 'AST-07',
    assetTag: 'GIG-TRK-771',
    name: 'Sinotruk HOWO A7 Heavy Cargo Freight Hauler 420HP',
    category: 'Vehicle & Logistics' as const,
    serialNumber: 'VIN-ZZ4257V3247N1',
    issuedDate: '2023-11-01',
    condition: 'Good' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-EMP-5012',
    assignedToEmployeeName: 'Kassahun Bekele',
    department: 'Logistics & Fleet Transport',
    location: 'Modjo Cargo Depot / Galafi Corridor',
    valueETB: 7200000,
    notes: 'Long-haul export container carrier with satellite dispatch tracker.'
  },
  {
    id: 'AST-08',
    assetTag: 'GIG-EQP-082',
    name: 'Caterpillar DP35NT Diesel Industrial Forklift 3.5-Ton',
    category: 'Heavy Machinery' as const,
    serialNumber: 'CAT-DP35-90184',
    issuedDate: '2022-04-18',
    condition: 'Good' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-EMP-3115',
    assignedToEmployeeName: 'Yonas Kebede',
    department: 'Operations & Engineering Management',
    location: 'Kality Plant Storage Yard',
    valueETB: 2850000,
    notes: 'Hydraulic preventive maintenance logged monthly.'
  },
  {
    id: 'AST-09',
    assetTag: 'GIG-AGR-401',
    name: 'Dickey-John Mini GAC Plus Handheld Grain Moisture Analyzer',
    category: 'Heavy Machinery' as const,
    serialNumber: 'DJ-MGAC-2023-41',
    issuedDate: '2023-11-15',
    condition: 'Excellent' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-EMP-7018',
    assignedToEmployeeName: 'Rahel Dagnachew',
    department: 'Commodity Quality & Grading',
    location: 'Bahir Dar Hub',
    valueETB: 95000,
    notes: 'High-precision sesame & soybean seed moisture sensor.'
  },
  {
    id: 'AST-10',
    assetTag: 'GIG-TAB-019',
    name: 'Samsung Galaxy Tab S9 Enterprise Rugged Tablet',
    category: 'IT Hardware' as const,
    serialNumber: 'SM-X710-9921',
    issuedDate: '2024-05-20',
    condition: 'Excellent' as const,
    status: 'Assigned' as const,
    assignedToEmployeeId: 'GIG-EMP-2089',
    assignedToEmployeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    location: 'Mobile / Regional Depots',
    valueETB: 68000,
    notes: 'Used for field server inspections, regional network audits, and mobile biometrics.'
  }
];

// Colleague & Staff Directory across GIG
export const COLLEAGUE_DIRECTORY = [
  {
    name: 'Getasew Ayalew',
    position: 'Chief Executive Officer & Founder',
    department: 'Executive Board',
    company: 'Getasew Investment Group',
    phone: '+251 11 667 8900',
    email: 'ceo.office@getasewinvestment.com',
    location: 'Headquarters, Addis Ababa'
  },
  {
    name: 'Eng. Solomon Desta',
    position: 'General Operations Director',
    department: 'Technical & Engineering',
    company: 'Getasew Ayalew Import & Export',
    phone: '+251 91 222 3344',
    email: 'eng.desta@getasewinvestment.com',
    location: 'Kality Operations Hub'
  },
  {
    name: 'Selamawit Tadesse',
    position: 'Department Manager - Operations',
    department: 'Operations & Sister Companies',
    company: 'Getasew Investment Group',
    phone: '+251 91 140 3382',
    email: 'selamawit.t@getasewinvestment.com',
    location: 'Headquarters, Addis Ababa'
  },
  {
    name: 'Dawit Bekele',
    position: 'Corporate Human Resource Officer',
    department: 'Corporate Human Resources',
    company: 'Getasew Investment Group',
    phone: '+251 91 299 1845',
    email: 'dawit.bekele@getasewinvestment.com',
    location: 'Headquarters, Addis Ababa'
  },
  {
    name: 'Amanuel Demelash',
    position: 'Senior IT Systems & ERP Operations Lead',
    department: 'Information Technology & Systems',
    company: 'Getasew Investment Group',
    phone: '+251 91 184 7291',
    email: 'amanueldem17@gmail.com',
    location: 'Headquarters, Addis Ababa'
  },
  {
    name: 'Alemayehu Kebede',
    position: 'Head of Finance & Treasury',
    department: 'Finance & Accounts',
    company: 'Getasew Investment Group',
    phone: '+251 11 667 8912',
    email: 'finance@getasewinvestment.com',
    location: 'Headquarters, Addis Ababa'
  },
  {
    name: 'Henok Tefera',
    position: 'Head of Logistics & Fleet Transport',
    department: 'Logistics & Cargo',
    company: 'Weynut Trading PLC',
    phone: '+251 91 333 4455',
    email: 'logistics.head@getasewinvestment.com',
    location: 'Modjo / Addis Ababa Hub'
  },
  {
    name: 'Tsegaye Hailu',
    position: 'Factory & Refinery Manager',
    department: 'Manufacturing (Oil & Feed)',
    company: 'PGM Sustainable Harvest Marketing PLC',
    phone: '+251 91 444 5566',
    email: 'factory.manager@getasewinvestment.com',
    location: 'Kality Industrial Zone'
  },
  {
    name: 'Marta Asrat',
    position: 'Regional HR Manager Hawassa',
    department: 'Regional Administration',
    company: 'Getasew Investment Group',
    phone: '+251 91 166 7788',
    email: 'marta.asrat@getasewinvestment.com',
    location: 'Hawassa Hub, Sidama'
  },
  {
    name: 'Temesgen Worku',
    position: 'Regional HR Manager Bahir Dar',
    department: 'Regional Administration',
    company: 'Getasew Investment Group',
    phone: '+251 91 144 2233',
    email: 'temesgen.w@getasewinvestment.com',
    location: 'Bahir Dar Hub, Amhara'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationAlert[] = [
  // 1. Pending Task Deadlines (for Amanuel Demelash GIG-EMP-2089)
  {
    id: 'NOTIF-TSK-01',
    category: 'TASK_DEADLINE',
    title: 'Imminent Task Deadline: Deploy EIMS Role-Based Redirection',
    message: 'High priority task TSK-101 is due today by 5:30 PM EAT. Ensure MFA token routing for managers and HR administrators is fully tested.',
    timestamp: 'Today at 09:15 AM',
    read: false,
    urgency: 'CRITICAL',
    targetUserId: 'GIG-EMP-2089',
    linkTab: 'tasks',
    referenceId: 'TSK-101',
    actionLabel: 'View Task in Schedule',
    meta: {
      deadlineDate: '2026-10-12',
      daysRemaining: 0,
      hoursRemaining: 8,
      taskPriority: 'High',
      department: 'Information Technology & Systems'
    }
  },
  {
    id: 'NOTIF-REP-01',
    category: 'REPORT_REMINDER',
    title: 'Report Remainder: Q3 Technical & IT Systems Report Due',
    message: 'Departmental periodic report REP-2026-M10 must be submitted to the Operations Desk within 48 hours for quarterly KPI compilation.',
    timestamp: 'Today at 08:00 AM',
    read: false,
    urgency: 'URGENT',
    targetUserId: 'GIG-EMP-2089',
    linkTab: 'reports',
    referenceId: 'REP-2026-M10',
    actionLabel: 'Prepare Work Report',
    meta: {
      deadlineDate: '2026-10-14',
      daysRemaining: 2,
      hoursRemaining: 48,
      department: 'Information Technology & Systems'
    }
  },
  {
    id: 'NOTIF-TSK-02',
    category: 'TASK_DEADLINE',
    title: 'Upcoming Milestone: Bahir Dar Telemetry Sensor Audit',
    message: 'Task TSK-102 (Bahir Dar 40,000 M² warehouse perimeter IoT loggers) is scheduled for completion on October 20, 2026.',
    timestamp: 'Yesterday at 04:30 PM',
    read: true,
    urgency: 'STANDARD',
    targetUserId: 'GIG-EMP-2089',
    linkTab: 'tasks',
    referenceId: 'TSK-102',
    actionLabel: 'Check Logistics Specs',
    meta: {
      deadlineDate: '2026-10-20',
      daysRemaining: 8,
      taskPriority: 'Medium',
      department: 'Information Technology & Systems'
    }
  },

  // 2. Leave Approval Updates (for Amanuel Demelash GIG-EMP-2089)
  {
    id: 'NOTIF-LEV-01',
    category: 'LEAVE_APPROVAL',
    title: 'Leave Application Status: Pending Department Manager Review',
    message: 'Your Annual Leave request LEV-2026-041 (5 days, Oct 18 - Oct 22) was logged and is currently in review by Selamawit Tadesse.',
    timestamp: 'October 05, 2026 at 02:22 PM',
    read: false,
    urgency: 'STANDARD',
    targetUserId: 'GIG-EMP-2089',
    linkTab: 'leave',
    referenceId: 'LEV-2026-041',
    actionLabel: 'View Application Status',
    meta: {
      leaveType: 'Annual leave',
      leaveStatus: 'Pending Manager',
      approver: 'Selamawit Tadesse (Dept Manager)',
      daysRemaining: 6
    }
  },
  {
    id: 'NOTIF-LEV-02',
    category: 'LEAVE_APPROVAL',
    title: 'Leave Request Approved: Remote Work Endorsed',
    message: 'Your Remote Work request LEV-2026-039 for Sep 28-29 was fully approved by HR Officer Dawit Bekele with remote audit credentials logged.',
    timestamp: 'September 26, 2026 at 03:45 PM',
    read: true,
    urgency: 'INFO',
    targetUserId: 'GIG-EMP-2089',
    linkTab: 'leave',
    referenceId: 'LEV-2026-039',
    actionLabel: 'View Approval Letter',
    meta: {
      leaveType: 'Remote work request',
      leaveStatus: 'Approved',
      approver: 'Dawit Bekele & Selamawit Tadesse'
    }
  },

  // Manager & HR Specific Action Alerts
  {
    id: 'NOTIF-MGR-01',
    category: 'LEAVE_APPROVAL',
    title: 'Manager Approval Required: Annual Leave Application',
    message: 'Amanuel Demelash (Senior IT) submitted leave request LEV-2026-041 for Oct 18 - Oct 22 (5 days). Your supervisory review is requested.',
    timestamp: 'October 05, 2026 at 02:25 PM',
    read: false,
    urgency: 'URGENT',
    targetUserId: 'GIG-MGR-1044',
    targetRole: ['MANAGER', 'CEO'],
    linkTab: 'manager-dash',
    referenceId: 'LEV-2026-041',
    actionLabel: 'Open Manager Desk',
    meta: {
      leaveType: 'Annual leave',
      leaveStatus: 'Pending Manager',
      department: 'Information Technology & Systems'
    }
  },
  {
    id: 'NOTIF-HR-01',
    category: 'LEAVE_APPROVAL',
    title: 'HR Final Clearance: Maternity Leave (90 Days)',
    message: 'Kalkidan Girma (Operations) request LEV-2026-038 was endorsed by Operations Manager. Awaiting Corporate HR final endorsement.',
    timestamp: 'October 03, 2026 at 11:30 AM',
    read: false,
    urgency: 'URGENT',
    targetUserId: 'GIG-HR-0082',
    targetRole: ['HR_ADMIN', 'CEO'],
    linkTab: 'hr-dash',
    referenceId: 'LEV-2026-038',
    actionLabel: 'Review in HR Desk',
    meta: {
      leaveType: 'Maternity / Paternity',
      leaveStatus: 'Pending HR',
      department: 'Operations & Engineering'
    }
  },

  // 3. Company Announcements & Corporate Directives (All staff)
  {
    id: 'NOTIF-ANN-01',
    category: 'ANNOUNCEMENT',
    title: 'Executive Notice: Q3 Work Report Submission Protocol',
    message: 'All department managers and permanent personnel must finalize Q3 activity reports before Friday 5:30 PM. Automated reminders will remain active.',
    timestamp: 'Yesterday at 09:00 AM',
    read: false,
    urgency: 'URGENT',
    linkTab: 'reports',
    referenceId: 'NOT-1',
    actionLabel: 'Read Directive',
    meta: {
      announcementCategory: 'Reminder',
      department: 'All Departments'
    }
  },
  {
    id: 'NOTIF-ANN-02',
    category: 'ANNOUNCEMENT',
    title: 'Policy Amendment: KPI-Linked Bonus & Grade Step Increments',
    message: 'Executive Board Circular 2026/09: Permanent staff achieving >=90% in two consecutive quarters are entitled to Grade Step compensation adjustments.',
    timestamp: '3 days ago',
    read: false,
    urgency: 'STANDARD',
    linkTab: 'rules',
    referenceId: 'NOT-2',
    actionLabel: 'Review Regulation Code',
    meta: {
      announcementCategory: 'Policy'
    }
  },
  {
    id: 'NOTIF-ANN-03',
    category: 'ANNOUNCEMENT',
    title: 'Sister Company Expansion: Bahir Dar Agro-Textile Complex',
    message: '40,000 M² site ground preparation in Bahir Dar City has commenced. Direct export rail corridor connection agreements signed.',
    timestamp: '1 week ago',
    read: true,
    urgency: 'INFO',
    linkTab: 'projects',
    referenceId: 'NOT-3',
    actionLabel: 'View Project Blueprint',
    meta: {
      announcementCategory: 'Operation'
    }
  },
  {
    id: 'NOTIF-ANN-04',
    category: 'ANNOUNCEMENT',
    title: 'Occupational Safety Compliance: Factory PPE Standards',
    message: 'Mandatory PPE audit across Kality feed & oil plants starts this Thursday in compliance with Ethiopian Labour Proclamation No. 1156/2019.',
    timestamp: '2 weeks ago',
    read: true,
    urgency: 'STANDARD',
    linkTab: 'rules',
    referenceId: 'POL-02',
    actionLabel: 'Read Safety Rules',
    meta: {
      announcementCategory: 'Safety'
    }
  }
];

// ==========================================
// CORPORATE & REGIONAL HR MANAGERS DIRECTORY
// ==========================================
export const HR_MANAGERS: Record<string, HRManagerProfile> = {
  corporate_hq: {
    id: 'GIG-HR-0082',
    fullName: 'Dawit Bekele',
    username: 'dawit.bekele',
    email: 'dawit.bekele@getasewinvestment.com',
    telephone: '+251 91 299 1845',
    emergencyContact: '+251 91 300 4821 (Almaz Bekele - Spouse)',
    department: 'Corporate Human Resources',
    position: 'Chief Human Resources Officer & Corporate HR Manager',
    hireDate: '2017-06-01',
    contractType: 'Permanent',
    memberSince: 'June 01, 2017',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    cvFileName: 'Dawit_Bekele_Corporate_HR_Credentials.pdf',
    cvFileSize: '2.1 MB',
    cvUploadedAt: '2026-04-20 09:00 EAT',
    role: 'HR_ADMIN',
    salaryGrade: 'Grade X - Corporate Executive Administration',
    branchLocation: 'Corporate Headquarters Tower, Addis Ababa',
    deskScope: 'CORPORATE',
    regionAssigned: 'Corporate HQ (Addis Ababa)',
    managedBranches: [
      'GIG Headquarters Tower, Bole Sub-City',
      'Hawassa Regional Hub & Warehouses',
      'Bahir Dar Agro-Industrial Complex',
      'Kality & Bole Lemi Manufacturing Plants',
      'Modjo Cargo & Fleet Logistics Depot'
    ],
    headcountUnderOversight: 518
  },
  regional_hawassa: {
    id: 'GIG-RHR-0142',
    fullName: 'Marta Asrat',
    username: 'marta.asrat',
    email: 'marta.asrat@getasewinvestment.com',
    telephone: '+251 91 166 7788',
    emergencyContact: '+251 91 233 4455 (Girma Asrat - Brother)',
    department: 'Regional Human Resources',
    position: 'Regional HR Manager - Hawassa Hub & Southern Operations',
    hireDate: '2020-04-10',
    contractType: 'Permanent',
    memberSince: 'April 10, 2020',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    cvFileName: 'Marta_Asrat_Regional_HR_Credentials.pdf',
    cvFileSize: '1.9 MB',
    cvUploadedAt: '2026-02-15 11:20 EAT',
    role: 'HR_ADMIN',
    salaryGrade: 'Grade IX - Senior Department Head',
    branchLocation: 'Hawassa Regional Office, Sidama Region',
    deskScope: 'REGIONAL',
    regionAssigned: 'Hawassa Regional Hub (Sidama Region)',
    managedBranches: [
      'Hawassa Main Staging Yard',
      'Yirgalem Agro Aggregation Depot',
      'Dilla Pulses Inspection Station'
    ],
    headcountUnderOversight: 84
  },
  regional_bahirdar: {
    id: 'GIG-RHR-0155',
    fullName: 'Temesgen Worku',
    username: 'temesgen.worku',
    email: 'temesgen.w@getasewinvestment.com',
    telephone: '+251 91 144 2233',
    emergencyContact: '+251 91 388 9900 (Aster Worku - Spouse)',
    department: 'Regional Human Resources',
    position: 'Regional HR Manager - Bahir Dar Hub & Amhara Operations',
    hireDate: '2021-08-01',
    contractType: 'Permanent',
    memberSince: 'August 01, 2021',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    cvFileName: 'Temesgen_Worku_BahirDar_HR_Dossier.pdf',
    cvFileSize: '2.4 MB',
    cvUploadedAt: '2026-03-01 10:15 EAT',
    role: 'HR_ADMIN',
    salaryGrade: 'Grade IX - Senior Department Head',
    branchLocation: 'Bahir Dar Hub, Amhara Region',
    deskScope: 'REGIONAL',
    regionAssigned: 'Bahir Dar Hub (Amhara Region)',
    managedBranches: [
      'Bahir Dar 40,000 M² Textile & Agro-Industrial Complex',
      'Gondar Grain Logistics Yard',
      'North Shewa Tulefa Depot'
    ],
    headcountUnderOversight: 96
  },
  regional_kality: {
    id: 'GIG-RHR-0168',
    fullName: 'Daniel Moges',
    username: 'daniel.moges',
    email: 'daniel.moges@getasewinvestment.com',
    telephone: '+251 91 444 8899',
    emergencyContact: '+251 91 555 1122 (Hiwot Moges - Spouse)',
    department: 'Plant Human Resources',
    position: 'Regional HR Manager - Kality Industrial & Manufacturing Complex',
    hireDate: '2019-11-15',
    contractType: 'Permanent',
    memberSince: 'November 15, 2019',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    cvFileName: 'Daniel_Moges_Industrial_HR_File.pdf',
    cvFileSize: '2.0 MB',
    cvUploadedAt: '2026-01-18 14:00 EAT',
    role: 'HR_ADMIN',
    salaryGrade: 'Grade IX - Senior Department Head',
    branchLocation: 'Kality Industrial Zone, Addis Ababa / Oromia',
    deskScope: 'REGIONAL',
    regionAssigned: 'Kality & Lemi Plants (Industrial Zone)',
    managedBranches: [
      'Top Edible Oil Refinery (Kality)',
      'Animal Feed Factory (Oromia Hub)',
      'Plastic Manufacturing Plant (Bole Lemi)'
    ],
    headcountUnderOversight: 185
  }
};

// ==========================================
// REGIONAL STAFF MASTER DATABASE (CROSS-GROUP)
// ==========================================
export const REGIONAL_STAFF_DATABASE: RegionalStaffRecord[] = [
  {
    id: 'GIG-EMP-2089',
    fullName: 'Amanuel Demelash',
    position: 'Senior IT Systems & ERP Operations Lead',
    department: 'Information Technology & Systems',
    sisterCompany: 'Getasew Investment Group Corporate',
    branchLocation: 'Corporate HQ Tower, Addis Ababa',
    region: 'Addis Ababa',
    hireDate: '2022-08-11',
    contractType: 'Permanent',
    probationStatus: 'Passed',
    salaryGrade: 'Grade VII',
    baseSalaryETB: 45000,
    regionalHardshipAllowanceETB: 0,
    telephone: '+251 91 184 7291',
    email: 'amanueldem17@gmail.com',
    avatarUrl: '/src/assets/images/amanuel_demelash_avatar_1791299419455.jpg',
    status: 'Active',
    biometricId: 'BIO-AA-2089',
    initialPassword: 'gig@secure2026',
    directSupervisor: 'Selamawit Tadesse (Operations Manager)',
    extendedInfoStatus: 'Completed',
    extendedDetails: {
      nationalIdNumber: 'ETH-ID-99281044',
      dateOfBirth: '1995-04-18',
      gender: 'Male',
      maritalStatus: 'Single',
      bloodGroup: 'O+',
      motherName: 'Almaz Tadesse',
      personalPhone: '+251 91 184 7291',
      alternativePhone: '+251 92 344 8109',
      residentialCity: 'Addis Ababa',
      subCity: 'Bole Sub-City',
      woreda: 'Woreda 03',
      houseNumber: 'House No. 412/B',
      primaryEmergencyName: 'Bethlehem Demelash',
      primaryEmergencyRelation: 'Sister',
      primaryEmergencyPhone: '+251 92 344 8109',
      primaryEmergencyAddress: 'Addis Ababa, Bole Atlas',
      bankName: 'Commercial Bank of Ethiopia (CBE)',
      bankAccountNumber: '1000288491028',
      tinNumber: '0048192044',
      pensionNumber: 'PEN-ETH-98214',
      highestEducation: 'Bachelor of Science (BSc)',
      institution: 'Addis Ababa University (AAU)',
      fieldOfStudy: 'Computer Science & Software Engineering',
      graduationYear: '2018',
      certifications: 'Cisco CCNA, Red Hat Certified Engineer, SAP ERP Specialist',
      extendedInfoSubmitted: true,
      extendedInfoSubmittedAt: '2026-01-15 14:00',
      initialAccountCreatedBy: 'Corporate HR & IT Systems',
      directSupervisor: 'Selamawit Tadesse (Operations Manager)'
    },
    documents: [
      {
        id: 'DOC-01',
        title: 'National Kebele Digital ID Card',
        category: 'National ID',
        fileName: 'Amanuel_Demelash_National_ID.pdf',
        fileSize: '1.2 MB',
        uploadedAt: '2022-08-11',
        status: 'Verified',
        verifiedBy: 'Dawit Bekele (HR)',
        documentNumber: 'ETH-ID-99281044'
      },
      {
        id: 'DOC-02',
        title: 'Permanent Employment Contract (Signed & Sealed)',
        category: 'Employment Contract',
        fileName: 'GIG_Permanent_Contract_Amanuel_D.pdf',
        fileSize: '3.4 MB',
        uploadedAt: '2022-08-11',
        status: 'Verified',
        verifiedBy: 'Corporate Legal & HR',
        documentNumber: 'GIG-CTR-2022-089'
      },
      {
        id: 'DOC-03',
        title: 'BSc Computer Science Degree & Student Copy',
        category: 'Educational Degree',
        fileName: 'AAU_Degree_Computer_Science_AD.pdf',
        fileSize: '2.8 MB',
        uploadedAt: '2022-08-11',
        status: 'Verified',
        verifiedBy: 'Dawit Bekele (HR)',
        documentNumber: 'AAU-DEG-2018-4412'
      },
      {
        id: 'DOC-04',
        title: 'Medical Fitness & Pre-Employment Health Certificate',
        category: 'Medical Clearance',
        fileName: 'Tikur_Anbessa_Health_Clearance.pdf',
        fileSize: '950 KB',
        uploadedAt: '2022-08-05',
        status: 'Verified',
        verifiedBy: 'Staff Medical Advisor',
        documentNumber: 'MED-AA-2022-901'
      },
      {
        id: 'DOC-05',
        title: 'Federal Police Forensic Clearance Certificate',
        category: 'Police Clearance',
        fileName: 'Federal_Police_Good_Conduct_Cert.pdf',
        fileSize: '820 KB',
        uploadedAt: '2022-08-08',
        status: 'Verified',
        verifiedBy: 'Security & Integrity Officer',
        documentNumber: 'POL-ETH-2022-811'
      },
      {
        id: 'DOC-06',
        title: 'Official Fidelity Guarantor Commitment Bond',
        category: 'Guarantor Form',
        fileName: 'Guarantor_Bond_Bethlehem_Demelash.pdf',
        fileSize: '1.6 MB',
        uploadedAt: '2022-08-10',
        status: 'Verified',
        verifiedBy: 'Corporate Legal Advisor',
        documentNumber: 'GRT-2022-550'
      }
    ],
    attendanceProfile: {
      biometricId: 'BIO-AA-2089',
      assignedShift: 'Standard Day Shift (08:30 - 17:30 EAT)',
      workingDays: 'Monday - Friday (Full Day), Saturday (Alternate Half)',
      deviceLocation: 'GIG Corporate Tower - Addis Ababa Entrance Gate A',
      initialStatus: 'Present',
      overtimeEligible: true,
      standardCheckInTime: '08:30',
      standardCheckOutTime: '17:30',
      monthlyPresentDays: 22,
      monthlyLateMinutes: 0
    },
    leaveData: {
      annualLeaveQuota: 20,
      annualLeaveBalance: 14,
      sickLeaveEntitlement: 180,
      sickLeaveBalance: 180,
      maternityPaternityDays: 3,
      bereavementEmergencyDays: 3,
      usedLeaveDays: 6,
      leaveYear: 2026
    },
    performanceEvaluation: {
      initialProbationRating: 94,
      probationGoal: 'ERP infrastructure consolidation & regional VPN network stability',
      kpiTargetCode: 'KPI-IT-2026-Q1',
      quarterlyScore: 96,
      evaluator: 'Selamawit Tadesse (Department Manager)',
      lastEvaluationDate: '2026-03-31',
      nextReviewDate: '2026-06-30',
      performanceGrade: 'A - Outstanding',
      strengthsNotes: 'Exceptional systems architecture acumen, high reliability during enterprise rollouts, zero downtime recorded across regional branches.'
    },
    loanInformation: {
      hasActiveLoan: true,
      loanType: 'Emergency Staff Loan',
      principalAmountETB: 35000,
      disbursedDate: '2025-11-15',
      monthlyDeductionETB: 3500,
      repaidAmountETB: 14000,
      remainingBalanceETB: 21000,
      repaymentTenureMonths: 10,
      approvalStatus: 'Active Disbursed',
      guarantorName: 'Corporate Staff Welfare Fund'
    },
    reimbursementRecords: {
      eligibleCategories: ['Field Technical Travel', 'Fuel & Commute', 'Emergency Hardware Spare', 'Corporate Mobile Airtime'],
      currentBalanceETB: 4850,
      totalClaimedYTD_ETB: 18500,
      totalApprovedYTD_ETB: 18500,
      pendingClaimsCount: 1,
      latestClaim: {
        claimNumber: 'REIMB-2026-042',
        category: 'Field Technical Travel',
        amountETB: 4850,
        submittedDate: '2026-04-12',
        status: 'Approved',
        purpose: 'Emergency Fiber Router Replacement at Modjo Dry Port Staging Yard'
      }
    }
  },
  {
    id: 'GIG-EMP-1044',
    fullName: 'Selamawit Tadesse',
    position: 'Department Manager - Operations & Engineering',
    department: 'Operations & Engineering Management',
    sisterCompany: 'Getasew Ayalew Import and Export',
    branchLocation: 'Corporate HQ Tower, Addis Ababa',
    region: 'Addis Ababa',
    hireDate: '2019-03-15',
    contractType: 'Permanent',
    probationStatus: 'Passed',
    salaryGrade: 'Grade IX',
    baseSalaryETB: 62000,
    regionalHardshipAllowanceETB: 0,
    telephone: '+251 91 140 3382',
    email: 'selamawit.t@getasewinvestment.com',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-AA-1044'
  },
  {
    id: 'GIG-EMP-3102',
    fullName: 'Kalkidan Girma',
    position: 'Regional Agro Quality Inspection Lead',
    department: 'Commodity Quality & Grading',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC',
    branchLocation: 'Hawassa Main Staging Yard',
    region: 'Sidama',
    hireDate: '2021-02-10',
    contractType: 'Permanent',
    probationStatus: 'Passed',
    salaryGrade: 'Grade VI',
    baseSalaryETB: 32000,
    regionalHardshipAllowanceETB: 4500,
    telephone: '+251 91 234 5678',
    email: 'kalkidan.g@pgmharvest.com',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    status: 'On Leave',
    biometricId: 'BIO-HAW-3102'
  },
  {
    id: 'GIG-EMP-3115',
    fullName: 'Fikadu Zeleke',
    position: 'Senior Agro Commodity Storage Specialist',
    department: 'Warehousing & Grain Storage',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC',
    branchLocation: 'Hawassa Main Staging Yard',
    region: 'Sidama',
    hireDate: '2023-05-18',
    contractType: 'Permanent',
    probationStatus: 'Passed',
    salaryGrade: 'Grade V',
    baseSalaryETB: 24000,
    regionalHardshipAllowanceETB: 4500,
    telephone: '+251 91 345 6789',
    email: 'fikadu.z@pgmharvest.com',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-HAW-3115'
  },
  {
    id: 'GIG-EMP-4015',
    fullName: 'Yared Teshome',
    position: 'Heavy Haul Logistics Fleet Supervisor',
    department: 'Logistics & Cargo Transport',
    sisterCompany: 'Weynut Trading PLC',
    branchLocation: 'Bahir Dar Hub',
    region: 'Amhara',
    hireDate: '2020-09-01',
    contractType: 'Permanent',
    probationStatus: 'Passed',
    salaryGrade: 'Grade VI',
    baseSalaryETB: 31000,
    regionalHardshipAllowanceETB: 5000,
    telephone: '+251 91 456 7890',
    email: 'yared.t@weynuttrading.com',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-BDR-4015'
  },
  {
    id: 'GIG-EMP-4028',
    fullName: 'Betelehem Hailu',
    position: 'Regional Civil Site Coordinator',
    department: 'Capital Projects & Civil Works',
    sisterCompany: 'Getasew Ayalew Import and Export',
    branchLocation: 'Bahir Dar 40,000 M² Complex',
    region: 'Amhara',
    hireDate: '2024-01-15',
    contractType: 'Contract',
    contractExpiryDate: '2026-11-15',
    probationStatus: 'Passed',
    salaryGrade: 'Grade VII',
    baseSalaryETB: 38000,
    regionalHardshipAllowanceETB: 5500,
    telephone: '+251 91 567 8901',
    email: 'betelehem.h@getasewinvestment.com',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-BDR-4028'
  },
  {
    id: 'GIG-EMP-5012',
    fullName: 'Kassahun Bekele',
    position: 'Heavy Cargo Freight Truck Driver',
    department: 'Logistics & Fleet Transport',
    sisterCompany: 'Weynut Trading PLC',
    branchLocation: 'Modjo Cargo Depot / Galafi Corridor',
    region: 'Oromia',
    hireDate: '2023-11-01',
    contractType: 'Contract',
    contractExpiryDate: '2026-10-31',
    probationStatus: 'Passed',
    salaryGrade: 'Grade IV',
    baseSalaryETB: 19500,
    regionalHardshipAllowanceETB: 6000,
    telephone: '+251 91 678 9012',
    email: 'kassahun.b@weynuttrading.com',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-MDJ-5012'
  },
  {
    id: 'GIG-EMP-6019',
    fullName: 'Eng. Solomon Desta',
    position: 'Refinery Technical Head & Plant Engineer',
    department: 'Manufacturing (Oil & Feed)',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC',
    branchLocation: 'Kality Edible Oil Refinery',
    region: 'Addis Ababa',
    hireDate: '2018-07-20',
    contractType: 'Permanent',
    probationStatus: 'Passed',
    salaryGrade: 'Grade VIII',
    baseSalaryETB: 52000,
    regionalHardshipAllowanceETB: 0,
    telephone: '+251 91 222 3344',
    email: 'eng.desta@getasewinvestment.com',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-KAL-6019'
  },
  {
    id: 'GIG-EMP-6033',
    fullName: 'Bereket Tulu',
    position: 'Automated Oil Filling Line Operator',
    department: 'Manufacturing & Packaging',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC',
    branchLocation: 'Kality Edible Oil Refinery',
    region: 'Addis Ababa',
    hireDate: '2024-03-01',
    contractType: 'Contract',
    contractExpiryDate: '2026-11-20',
    probationStatus: 'Passed',
    salaryGrade: 'Grade III',
    baseSalaryETB: 15500,
    regionalHardshipAllowanceETB: 0,
    telephone: '+251 91 789 0123',
    email: 'bereket.t@pgmharvest.com',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-KAL-6033'
  },
  {
    id: 'GIG-EMP-7004',
    fullName: 'Tewodros Kassaye',
    position: 'Junior Agro Agronomist',
    department: 'Agricultural Extension & Sourcing',
    sisterCompany: 'Getasew Ayalew Import and Export',
    branchLocation: 'Hawassa Main Staging Yard',
    region: 'Sidama',
    hireDate: '2026-08-15',
    contractType: 'Permanent',
    probationStatus: 'Under 60-Day Review',
    salaryGrade: 'Grade V',
    baseSalaryETB: 22000,
    regionalHardshipAllowanceETB: 4500,
    telephone: '+251 91 890 1234',
    email: 'tewodros.k@getasewinvestment.com',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-HAW-7004'
  },
  {
    id: 'GIG-EMP-7018',
    fullName: 'Rahel Dagnachew',
    position: 'Sesame Seed Purity & Lab Assistant',
    department: 'Commodity Quality & Grading',
    sisterCompany: 'Getasew Ayalew Import and Export',
    branchLocation: 'Bahir Dar Hub',
    region: 'Amhara',
    hireDate: '2023-11-15',
    contractType: 'Contract',
    contractExpiryDate: '2026-11-15',
    probationStatus: 'Passed',
    salaryGrade: 'Grade IV',
    baseSalaryETB: 18500,
    regionalHardshipAllowanceETB: 5000,
    telephone: '+251 91 901 2345',
    email: 'rahel.d@getasewinvestment.com',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-BDR-7018'
  },
  {
    id: 'GIG-EMP-8022',
    fullName: 'Alemayehu Kebede',
    position: 'Head of Corporate Finance & Accounts',
    department: 'Corporate Finance & Accounts',
    sisterCompany: 'Getasew Investment Group Corporate',
    branchLocation: 'Corporate HQ Tower, Addis Ababa',
    region: 'Addis Ababa',
    hireDate: '2016-09-01',
    contractType: 'Permanent',
    probationStatus: 'Passed',
    salaryGrade: 'Grade X',
    baseSalaryETB: 68000,
    regionalHardshipAllowanceETB: 0,
    telephone: '+251 11 667 8912',
    email: 'finance@getasewinvestment.com',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    status: 'Active',
    biometricId: 'BIO-AA-8022'
  }
];

// ==========================================
// INTER-REGIONAL STAFF TRANSFERS & DEPLOYMENTS
// ==========================================
export const INITIAL_STAFF_TRANSFERS: StaffTransferRecord[] = [
  {
    id: 'TRF-2026-018',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    currentPosition: 'Senior IT Systems & ERP Operations Lead',
    currentBranch: 'Corporate HQ Tower, Addis Ababa',
    currentRegion: 'Addis Ababa',
    targetBranch: 'Bahir Dar 40,000 M² Complex',
    targetRegion: 'Amhara',
    effectiveDate: '2026-11-01',
    reason: 'Temporary 6-month deployment to establish telemetry fiber link, weighbridge ERP connectivity, and train regional staff.',
    relocationAllowanceETB: 18000,
    status: 'Pending Corporate Approval',
    regionalHREndorser: 'Temesgen Worku (Regional HR Bahir Dar)',
    regionalNotes: 'Site infrastructure requires senior ERP presence. Housing allowance allocation confirmed with regional project director.'
  },
  {
    id: 'TRF-2026-016',
    employeeId: 'GIG-EMP-7018',
    employeeName: 'Rahel Dagnachew',
    currentPosition: 'Sesame Seed Purity & Lab Assistant',
    currentBranch: 'Bahir Dar Hub',
    currentRegion: 'Amhara',
    targetBranch: 'Hawassa Main Staging Yard',
    targetRegion: 'Sidama',
    effectiveDate: '2026-10-25',
    reason: 'Mutual swap to support peak Southern harvest season commodity inspection (green mung beans & soybean certification).',
    relocationAllowanceETB: 12000,
    status: 'Pending Regional Endorsement',
    regionalNotes: 'Awaiting Hawassa Regional HR review on laboratory roster accommodation.'
  },
  {
    id: 'TRF-2026-012',
    employeeId: 'GIG-EMP-5012',
    employeeName: 'Kassahun Bekele',
    currentPosition: 'Heavy Cargo Freight Truck Driver',
    currentBranch: 'Modjo Cargo Depot / Galafi Corridor',
    currentRegion: 'Oromia',
    targetBranch: 'Kality Industrial Zone',
    targetRegion: 'Addis Ababa',
    effectiveDate: '2026-10-01',
    reason: 'Transfer from long-haul Djibouti corridor to localized industrial tanker fleet for edible oil distribution.',
    relocationAllowanceETB: 8000,
    status: 'Approved & Dispatched',
    regionalHREndorser: 'Daniel Moges (Kality Plant HR)',
    corporateHRApprover: 'Dawit Bekele (Corporate HR Officer)',
    corporateNotes: 'Endorsed. Medical fit-to-drive test verified and updated in central HR fleet file.'
  }
];

// ==========================================
// CORPORATE-REGIONAL HR COMMUNICATION DIRECTIVES
// ==========================================
export const INITIAL_HR_DIRECTIVES: HRDirectiveMessage[] = [
  {
    id: 'DIR-2026-044',
    title: 'Directive on Q3/Q4 Contract Expirations & Statutory 60-Day Probation Reviews',
    senderName: 'Dawit Bekele',
    senderRole: 'Corporate Human Resources Officer (HQ)',
    senderScope: 'CORPORATE',
    targetDesks: ['All Regional HRs', 'Hawassa Hub', 'Bahir Dar Hub', 'Kality Industrial'],
    date: '2026-10-08 09:30 EAT',
    priority: 'Urgent Legal Directive',
    category: 'Policy Circular',
    message: 'Regional HR Managers are instructed to conduct formal performance evaluations for all fixed-term contract staff expiring before November 30, 2026. Transition to permanent status must adhere strictly to Ethiopian Labour Proclamation No. 1156/2019 criteria.',
    attachments: ['Contract_Renewal_Standard_Evaluation_Form.docx', 'Labour_Proclamation_1156_Summary.pdf'],
    status: 'Action Required'
  },
  {
    id: 'DIR-2026-041',
    title: 'Regional Staffing Requisition: 4 Certified Heavy Equipment Mechanics for Bahir Dar',
    senderName: 'Temesgen Worku',
    senderRole: 'Regional HR Manager - Bahir Dar Hub',
    senderScope: 'REGIONAL',
    targetDesks: ['Corporate HQ (Dawit Bekele)', 'Operations Management'],
    date: '2026-10-06 14:15 EAT',
    priority: 'High Priority',
    category: 'Regional Manpower Requisition',
    message: 'Bahir Dar civil groundbreaking requires 4 certified diesel mechanics with Caterpillar/Sinotruk experience. We request Corporate HR clearance to publish external regional vacancy and review potential inter-branch transfers from Modjo depot.',
    status: 'Active'
  },
  {
    id: 'DIR-2026-039',
    title: 'Biometric Attendance Audit & Regional Punctuality Report Submission',
    senderName: 'Dawit Bekele',
    senderRole: 'Corporate Human Resources Officer (HQ)',
    senderScope: 'CORPORATE',
    targetDesks: ['All Regional HRs'],
    date: '2026-10-02 11:00 EAT',
    priority: 'Routine',
    category: 'Compliance Audit',
    message: 'All regional branches must synchronize biometric check-in records weekly on Mondays before 10:00 AM. Tardiness deductions under Group Policy POL-01 Article 3 must be approved jointly by Regional HR before corporate payroll processing.',
    attachments: ['Biometric_Sync_Procedure_SOP.pdf'],
    status: 'Acknowledged'
  },
  {
    id: 'DIR-2026-035',
    title: 'Regional Hardship & Transport Allowance Review for Sidama Agricultural Fields',
    senderName: 'Marta Asrat',
    senderRole: 'Regional HR Manager - Hawassa Hub',
    senderScope: 'REGIONAL',
    targetDesks: ['Corporate HQ (Dawit Bekele)', 'Corporate Finance'],
    date: '2026-09-28 16:45 EAT',
    priority: 'High Priority',
    category: 'Payroll Memo',
    message: 'Due to expansion into remote farm cluster aggregations in Yirgalem and Dilla, we propose revising field transit allowance by +15% for quality grading officers to ensure retention during peak export collection.',
    status: 'Active'
  }
];

// ==========================================
// REGIONAL DISCIPLINARY & GRIEVANCE CASES
// ==========================================
export const INITIAL_DISCIPLINARY_CASES: DisciplinaryCaseRecord[] = [
  {
    id: 'DISC-2026-009',
    employeeId: 'GIG-EMP-6033',
    employeeName: 'Bereket Tulu',
    branchLocation: 'Kality Edible Oil Refinery',
    incidentDate: '2026-10-04',
    offenseCategory: 'Safety & PPE Breach',
    offenseSeverity: 'Minor (Verbal/1st Written)',
    proclamationArticle: 'Group Safety Policy POL-02 & Proclamation 1156/2019 Art. 14',
    description: 'Found operating industrial packaging line without mandatory high-visibility vest and ear protection during high-decibel bottling cycle.',
    regionalHRInvestigator: 'Daniel Moges (Kality Plant HR)',
    corporateHRDecision: 'First formal safety warning recorded. Mandatory PPE re-briefing completed on Oct 06.',
    status: 'Sanction Enacted'
  },
  {
    id: 'DISC-2026-008',
    employeeId: 'GIG-EMP-5012',
    employeeName: 'Kassahun Bekele',
    branchLocation: 'Modjo Cargo Depot',
    incidentDate: '2026-09-29',
    offenseCategory: 'Minor Tardiness',
    offenseSeverity: 'Moderate (Written Warning & Penalty)',
    proclamationArticle: 'POL-01 Article 3 (Repeated Unexcused Tardiness)',
    description: 'Third unexcused late departure logged on freight dispatch manifest, delaying Modjo port container convoy departure by 2.5 hours.',
    regionalHRInvestigator: 'Temesgen Worku / Logistics Desk',
    status: 'Awaiting Corporate Endorsement'
  },
  {
    id: 'DISC-2026-005',
    employeeId: 'GIG-EMP-7004',
    employeeName: 'Tewodros Kassaye',
    branchLocation: 'Hawassa Main Staging Yard',
    incidentDate: '2026-09-22',
    offenseCategory: 'Workplace Conduct',
    offenseSeverity: 'Minor (Verbal/1st Written)',
    proclamationArticle: 'Group Ethics Code POL-05',
    description: 'Dispute with third-party truck driver during grain sampling line weight check. Mediation held by Hawassa HR.',
    regionalHRInvestigator: 'Marta Asrat (Regional HR Hawassa)',
    corporateHRDecision: 'Verbal caution issued. No formal demerit to permanent record.',
    status: 'Dismissed'
  }
];

// ==========================================
// REGIONAL RECRUITMENT VACANCIES PIPELINE
// ==========================================
export const INITIAL_REGIONAL_VACANCIES: RegionalRecruitmentVacancy[] = [
  {
    id: 'VAC-2026-031',
    title: 'Senior Commodity Export Documentation Officer',
    sisterCompany: 'Getasew Ayalew Import and Export',
    branchLocation: 'Corporate HQ Tower, Addis Ababa',
    department: 'Agricultural Export & Logistics',
    openingsCount: 2,
    applicantsCount: 28,
    postedDate: '2026-09-25',
    deadline: '2026-10-25',
    salaryGrade: 'Grade VII (35,000 - 45,000 ETB)',
    status: 'Regional Interviews',
    regionalLead: 'Dawit Bekele (Corporate HR)'
  },
  {
    id: 'VAC-2026-033',
    title: 'Heavy Diesel Machineries Maintenance Mechanic',
    sisterCompany: 'Getasew Ayalew Import and Export',
    branchLocation: 'Bahir Dar 40,000 M² Complex',
    department: 'Engineering & Heavy Machinery Rental',
    openingsCount: 4,
    applicantsCount: 19,
    postedDate: '2026-10-04',
    deadline: '2026-10-30',
    salaryGrade: 'Grade V (22,000 - 28,000 ETB + Hardship)',
    status: 'Shortlisting',
    regionalLead: 'Temesgen Worku (Regional HR Bahir Dar)'
  },
  {
    id: 'VAC-2026-029',
    title: 'Agricultural Commodity Sourcing Field Agronomist',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC',
    branchLocation: 'Hawassa Regional Office, Sidama',
    department: 'Agro Extension & Sourcing',
    openingsCount: 3,
    applicantsCount: 34,
    postedDate: '2026-09-18',
    deadline: '2026-10-18',
    salaryGrade: 'Grade VI (26,000 - 32,000 ETB + Hardship)',
    status: 'Corporate Offer Clearance',
    regionalLead: 'Marta Asrat (Regional HR Hawassa)'
  },
  {
    id: 'VAC-2026-027',
    title: 'Industrial Plant Electrical Maintenance Technician',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC',
    branchLocation: 'Kality Edible Oil Refinery',
    department: 'Plant Engineering & Technical',
    openingsCount: 2,
    applicantsCount: 15,
    postedDate: '2026-09-15',
    deadline: '2026-10-20',
    salaryGrade: 'Grade VI (28,000 - 34,000 ETB)',
    status: 'Regional Interviews',
    regionalLead: 'Daniel Moges (Kality Plant HR)'
  }
];

// Regional Key Statistics Helper
export const REGIONS_HR_OVERVIEW = [
  {
    id: 'hq',
    regionName: 'Corporate HQ (Addis Ababa)',
    managerName: 'Dawit Bekele',
    managerTitle: 'Corporate HR Head',
    managedHeadcount: 518,
    branchHeadcount: 125,
    activeLeaveCount: 4,
    pendingTransferCount: 2,
    attendanceRateToday: '98.4%',
    contractExpiries30Days: 2,
    openVacancies: 2
  },
  {
    id: 'hawassa',
    regionName: 'Hawassa Hub (Sidama Region)',
    managerName: 'Marta Asrat',
    managerTitle: 'Regional HR Manager',
    managedHeadcount: 84,
    branchHeadcount: 84,
    activeLeaveCount: 2,
    pendingTransferCount: 1,
    attendanceRateToday: '96.2%',
    contractExpiries30Days: 1,
    openVacancies: 3
  },
  {
    id: 'bahirdar',
    regionName: 'Bahir Dar Hub (Amhara Region)',
    managerName: 'Temesgen Worku',
    managerTitle: 'Regional HR Manager',
    managedHeadcount: 96,
    branchHeadcount: 96,
    activeLeaveCount: 1,
    pendingTransferCount: 2,
    attendanceRateToday: '95.8%',
    contractExpiries30Days: 2,
    openVacancies: 4
  },
  {
    id: 'kality',
    regionName: 'Kality Industrial Plants',
    managerName: 'Daniel Moges',
    managerTitle: 'Regional HR Manager',
    managedHeadcount: 185,
    branchHeadcount: 185,
    activeLeaveCount: 6,
    pendingTransferCount: 1,
    attendanceRateToday: '97.1%',
    contractExpiries30Days: 3,
    openVacancies: 2
  },
  {
    id: 'modjo',
    regionName: 'Modjo Logistics & Fleet Hub',
    managerName: 'Dawit Bekele (Oversight)',
    managerTitle: 'Fleet HR Liaison',
    managedHeadcount: 28,
    branchHeadcount: 28,
    activeLeaveCount: 1,
    pendingTransferCount: 1,
    attendanceRateToday: '94.5%',
    contractExpiries30Days: 1,
    openVacancies: 1
  }
];

// ==========================================
// ENTERPRISE EMPLOYMENT CONTRACTS REPOSITORY
// With Multi-Tier Digital Signatures & Cryptographic Audit Trails
// ==========================================
export const INITIAL_EMPLOYMENT_CONTRACTS: EmploymentContractRecord[] = [
  {
    id: 'CNTR-2026-088',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    employeePosition: 'Senior IT Systems & ERP Operations Lead',
    department: 'Information Technology & Systems',
    sisterCompany: 'Getasew Investment Group Corporate',
    branchLocation: 'Corporate HQ Tower, Addis Ababa',
    region: 'Addis Ababa',
    avatarUrl: '/src/assets/images/amanuel_demelash_avatar_1791299419455.jpg',
    contractType: 'Permanent',
    startDate: '2022-08-11',
    probationPeriodDays: 60,
    probationStatus: 'Passed',
    salaryGrade: 'Grade VII',
    baseSalaryETB: 45000,
    transportAllowanceETB: 4500,
    regionalHardshipETB: 0,
    housingAllowanceETB: 6500,
    grossSalaryETB: 56000,
    governingLaw: 'Ethiopian Labour Proclamation No. 1156/2019',
    signingStatus: 'Fully Executed & Sealed',
    documentRef: 'GIG/LEGAL/EMP-CNTR/2026/088',
    specialCovenants: 'Standard enterprise IP assignment, cloud system encryption access confidentiality, and 2-year non-disclosure covenant.',
    digitalSignatures: {
      regionalHR: {
        signatureType: 'TYPED',
        typedSignatureText: 'Dawit Bekele',
        fontFamily: 'font-serif',
        signerName: 'Dawit Bekele',
        signerTitle: 'Corporate HR Operations Director',
        signingScope: 'CORPORATE',
        branchLocation: 'Corporate HQ Tower, Addis Ababa',
        signedAt: '2026-08-11 10:15:33 EAT',
        certificateHash: 'SHA256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
        securityPinUsed: '2026'
      },
      corporateHR: {
        signatureType: 'STAMP',
        signerName: 'Getasew Ayalew',
        signerTitle: 'Chief Executive Officer & Executive Chairman',
        signingScope: 'CORPORATE',
        branchLocation: 'Corporate HQ Tower, Addis Ababa',
        signedAt: '2026-08-11 14:40:12 EAT',
        certificateHash: 'SHA256:2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
        securityPinUsed: '9901'
      },
      employee: {
        signatureType: 'DRAWN',
        typedSignatureText: 'Amanuel Demelash',
        signerName: 'Amanuel Demelash',
        signerTitle: 'Senior IT Systems Lead',
        signingScope: 'CORPORATE',
        branchLocation: 'Addis Ababa HQ',
        signedAt: '2026-08-12 09:22:04 EAT',
        certificateHash: 'SHA256:fcde2b2edba56bf408686e333d3a24ee6ab49004a95db84d169d9d4fedb27feb',
        securityPinUsed: '1109'
      }
    },
    officialSealApplied: true,
    officialSealSerial: 'GIG-SEAL-2026-HQ-0088',
    lastModified: '2026-08-12 09:22:04 EAT',
    auditTrail: [
      {
        id: 'AUD-8801',
        contractId: 'CNTR-2026-088',
        action: 'CONTRACT_CREATED',
        actionLabel: 'Contract Draft Generated & Legal Template Bound',
        actorName: 'System HR Engine',
        actorTitle: 'Automated Compliance Dispatcher',
        actorRole: 'CORPORATE',
        branchLocation: 'Corporate HQ, Addis Ababa',
        timestamp: '2026-08-10 16:30:00 EAT',
        ipAddress: '196.189.44.12 (Internal Server Gateway)',
        deviceFingerprint: 'DEV-SRV-AA-HQ01',
        signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
        certificateHash: 'SHA256:0b9c3f0c3a8863f898129e9ae443f140fb0859c00bcf9e73ec23ce818c34fbc8',
        verificationCode: 'GIG-DOC-INCEPTION-088',
        notes: 'Initial contract created under Statutory Grade VII structure.'
      },
      {
        id: 'AUD-8802',
        contractId: 'CNTR-2026-088',
        action: 'CORPORATE_HR_DIGITALLY_SIGNED',
        actionLabel: 'Corporate HR Director Digital Approval & Cryptographic Signature',
        actorName: 'Dawit Bekele',
        actorTitle: 'Corporate HR Operations Director',
        actorRole: 'CORPORATE',
        branchLocation: 'Corporate HQ Tower, Addis Ababa',
        timestamp: '2026-08-11 10:15:33 EAT',
        ipAddress: '196.189.44.12 (Ethio Telecom Enterprise Fibre)',
        deviceFingerprint: 'MAC-AA-CORP-DESK-42',
        signatureMethod: 'TYPED_FORMAL',
        certificateHash: 'SHA256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
        verificationCode: 'GIG-HR-EXEC-APPV-088',
        notes: 'Verified against Ethiopian Labour Proclamation No. 1156/2019 standards and GIG HR Grade VII scale.'
      },
      {
        id: 'AUD-8803',
        contractId: 'CNTR-2026-088',
        action: 'EMPLOYEE_ACKNOWLEDGED',
        actionLabel: 'Employee Digital Review & Counter-Signature Completed',
        actorName: 'Amanuel Demelash',
        actorTitle: 'Employee (ID: GIG-EMP-2089)',
        actorRole: 'EMPLOYEE',
        branchLocation: 'Addis Ababa HQ Workstation',
        timestamp: '2026-08-12 09:22:04 EAT',
        ipAddress: '196.189.44.55 (Workstation Subnet)',
        deviceFingerprint: 'DESK-IT-EMP-2089',
        signatureMethod: 'DRAWN_CANVAS',
        certificateHash: 'SHA256:fcde2b2edba56bf408686e333d3a24ee6ab49004a95db84d169d9d4fedb27feb',
        verificationCode: 'GIG-EMP-ACK-088',
        notes: 'Employee completed biometric/canvas signature and accepted all covenants.'
      },
      {
        id: 'AUD-8804',
        contractId: 'CNTR-2026-088',
        action: 'CORPORATE_SEAL_AFFIXED',
        actionLabel: 'Official Corporate Seal & Tamper-Proof Cryptographic Certificate Affixed',
        actorName: 'Getasew Ayalew',
        actorTitle: 'Executive Chairman & CEO',
        actorRole: 'EXECUTIVE',
        branchLocation: 'Executive Suite, Bole Sub-City',
        timestamp: '2026-08-12 11:05:19 EAT',
        ipAddress: '196.189.44.1 (Executive Secure AP)',
        deviceFingerprint: 'CEO-EXEC-SECURE-PAD',
        signatureMethod: 'CORPORATE_HR_STAMP',
        certificateHash: 'SHA256:2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
        verificationCode: 'GIG-SEAL-CERT-0088',
        notes: 'Official Getasew Investment Group Corporate Seal applied. Registry status locked.'
      }
    ]
  },
  {
    id: 'CNTR-2026-041',
    employeeId: 'GIG-EMP-4088',
    employeeName: 'Dr. Tewodros Kassahun',
    employeePosition: 'Senior Agro Export Quality Lead',
    department: 'Quality Assurance & Export Inspection',
    sisterCompany: 'Getasew Ayalew Import and Export',
    branchLocation: 'Bahir Dar 40,000 M² Complex',
    region: 'Amhara',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    contractType: 'Contract',
    durationMonths: 24,
    startDate: '2024-01-15',
    expiryDate: '2026-11-15',
    probationPeriodDays: 60,
    probationStatus: 'Passed',
    salaryGrade: 'Grade VII',
    baseSalaryETB: 38000,
    transportAllowanceETB: 3500,
    regionalHardshipETB: 5000,
    housingAllowanceETB: 4500,
    grossSalaryETB: 51000,
    governingLaw: 'Ethiopian Labour Proclamation No. 1156/2019',
    signingStatus: 'Pending Corporate HR Signature',
    documentRef: 'GIG/GAIE/EMP-CNTR/2026/041',
    specialCovenants: 'Phytosanitary certification authority, sesame export grading protocol oversight, and technical audit confidentiality.',
    digitalSignatures: {
      regionalHR: {
        signatureType: 'TYPED',
        typedSignatureText: 'Temesgen Worku',
        fontFamily: 'font-serif',
        signerName: 'Temesgen Worku',
        signerTitle: 'Regional HR Manager Bahir Dar Hub',
        signingScope: 'REGIONAL',
        branchLocation: 'Bahir Dar 40,000 M² Complex',
        signedAt: '2026-10-11 14:18:45 EAT',
        certificateHash: 'SHA256:d5558cd6a0b01f3583272f10e8d254df46b4c6c68936ab840e9e37450f0f21df',
        securityPinUsed: '2026'
      }
    },
    officialSealApplied: false,
    lastModified: '2026-10-11 14:18:45 EAT',
    auditTrail: [
      {
        id: 'AUD-4101',
        contractId: 'CNTR-2026-041',
        action: 'CONTRACT_CREATED',
        actionLabel: 'Renewal Contract Formulated by Regional HR Desk',
        actorName: 'Temesgen Worku',
        actorTitle: 'Regional HR Manager',
        actorRole: 'REGIONAL',
        branchLocation: 'Bahir Dar Hub',
        timestamp: '2026-10-10 11:00:21 EAT',
        ipAddress: '197.156.92.14 (Ethio Telecom Bahir Dar Hub)',
        deviceFingerprint: 'RHR-BDR-TERMINAL-01',
        signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
        certificateHash: 'SHA256:12ca17b49af2289436f303e0166030a21e525d266e209267433801a8fd4071a0',
        verificationCode: 'GIG-BDR-INIT-041',
        notes: '2-year contract extension drafted pursuant to high KPI evaluation.'
      },
      {
        id: 'AUD-4102',
        contractId: 'CNTR-2026-041',
        action: 'REGIONAL_HR_ENDORSED',
        actionLabel: 'Regional HR Endorsement & Statutory Review Completed',
        actorName: 'Temesgen Worku',
        actorTitle: 'Regional HR Manager Bahir Dar',
        actorRole: 'REGIONAL',
        branchLocation: 'Bahir Dar 40,000 M² Complex',
        timestamp: '2026-10-11 14:18:45 EAT',
        ipAddress: '197.156.92.14 (Ethio Telecom Bahir Dar Hub)',
        deviceFingerprint: 'RHR-BDR-TERMINAL-01',
        signatureMethod: 'TYPED_FORMAL',
        certificateHash: 'SHA256:d5558cd6a0b01f3583272f10e8d254df46b4c6c68936ab840e9e37450f0f21df',
        verificationCode: 'GIG-RHR-APPR-041',
        notes: 'Regional endorsement applied. Forwarded to Corporate HR Director Dawit Bekele for final digital signature & group seal.'
      }
    ]
  },
  {
    id: 'CNTR-2026-092',
    employeeId: 'GIG-EMP-5012',
    employeeName: 'Rahel Assefa',
    employeePosition: 'Regional Logistics Clearing Officer',
    department: 'Logistics & Cargo Transport',
    sisterCompany: 'Weynut Trading PLC',
    branchLocation: 'Modjo Cargo Depot / Galafi Corridor',
    region: 'Oromia',
    avatarUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=400',
    contractType: 'Contract',
    durationMonths: 12,
    startDate: '2023-11-01',
    expiryDate: '2026-10-31',
    probationPeriodDays: 60,
    probationStatus: 'Passed',
    salaryGrade: 'Grade IV',
    baseSalaryETB: 19500,
    transportAllowanceETB: 2500,
    regionalHardshipETB: 3500,
    housingAllowanceETB: 2000,
    grossSalaryETB: 27500,
    governingLaw: 'Ethiopian Labour Proclamation No. 1156/2019',
    signingStatus: 'Pending Regional Endorsement',
    documentRef: 'GIG/WYN/EMP-CNTR/2026/092',
    specialCovenants: 'Customs transit documentation accuracy and bonded warehouse safety regulations.',
    digitalSignatures: {},
    officialSealApplied: false,
    lastModified: '2026-10-09 15:45:10 EAT',
    auditTrail: [
      {
        id: 'AUD-9201',
        contractId: 'CNTR-2026-092',
        action: 'CONTRACT_CREATED',
        actionLabel: 'Annual Renewal Notice Triggered by 30-Day Expiry Watchlist',
        actorName: 'System HR Engine',
        actorTitle: 'Statutory Lifecycle Tracker',
        actorRole: 'CORPORATE',
        branchLocation: 'Corporate HQ, Addis Ababa',
        timestamp: '2026-10-09 15:45:10 EAT',
        ipAddress: '196.189.44.12',
        deviceFingerprint: 'DEV-SRV-AA-HQ01',
        signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
        certificateHash: 'SHA256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        verificationCode: 'GIG-SYS-ALERT-092',
        notes: 'Contract expiring on 2026-10-31. Requires immediate Regional HR review & renewal signature.'
      }
    ]
  },
  {
    id: 'CNTR-2026-104',
    employeeId: 'GIG-EMP-2150',
    employeeName: 'Mulugeta Bekele',
    employeePosition: 'Industrial Centrifuge Technician Lead',
    department: 'Refinery Maintenance & Operations',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC',
    branchLocation: 'Kality Edible Oil Refinery',
    region: 'Addis Ababa',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    contractType: 'Contract',
    durationMonths: 24,
    startDate: '2024-03-01',
    expiryDate: '2026-11-20',
    probationPeriodDays: 60,
    probationStatus: 'Passed',
    salaryGrade: 'Grade III',
    baseSalaryETB: 15500,
    transportAllowanceETB: 2000,
    regionalHardshipETB: 0,
    housingAllowanceETB: 2500,
    grossSalaryETB: 20000,
    governingLaw: 'Ethiopian Labour Proclamation No. 1156/2019',
    signingStatus: 'Pending Corporate HR Signature',
    documentRef: 'GIG/PGM/EMP-CNTR/2026/104',
    specialCovenants: 'Centrifugal refinery pressure equipment safety standards and hazardous machinery lockout/tagout protocol.',
    digitalSignatures: {
      regionalHR: {
        signatureType: 'TYPED',
        typedSignatureText: 'Daniel Moges',
        fontFamily: 'font-serif',
        signerName: 'Daniel Moges',
        signerTitle: 'Regional HR Manager Kality Industrial Plants',
        signingScope: 'REGIONAL',
        branchLocation: 'Kality Edible Oil Refinery',
        signedAt: '2026-10-12 09:40:12 EAT',
        certificateHash: 'SHA256:5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
        securityPinUsed: '2026'
      }
    },
    officialSealApplied: false,
    lastModified: '2026-10-12 09:40:12 EAT',
    auditTrail: [
      {
        id: 'AUD-1041',
        contractId: 'CNTR-2026-104',
        action: 'CONTRACT_CREATED',
        actionLabel: 'Transition to Permanent Service Contract Formulated',
        actorName: 'Daniel Moges',
        actorTitle: 'Regional HR Manager Kality',
        actorRole: 'REGIONAL',
        branchLocation: 'Kality Industrial Plants',
        timestamp: '2026-10-11 16:10:00 EAT',
        ipAddress: '196.189.44.88 (Kality Plant Office)',
        deviceFingerprint: 'RHR-KAL-TERM-02',
        signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
        certificateHash: 'SHA256:4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
        verificationCode: 'GIG-KAL-INIT-104',
        notes: 'Technician completed exemplary 2-year service. Transition to indefinite permanent tenure recommended.'
      },
      {
        id: 'AUD-1042',
        contractId: 'CNTR-2026-104',
        action: 'REGIONAL_HR_ENDORSED',
        actionLabel: 'Regional HR Manager Endorsement Affixed',
        actorName: 'Daniel Moges',
        actorTitle: 'Regional HR Manager Kality',
        actorRole: 'REGIONAL',
        branchLocation: 'Kality Industrial Plants',
        timestamp: '2026-10-12 09:40:12 EAT',
        ipAddress: '196.189.44.88 (Kality Plant Office)',
        deviceFingerprint: 'RHR-KAL-TERM-02',
        signatureMethod: 'TYPED_FORMAL',
        certificateHash: 'SHA256:5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
        verificationCode: 'GIG-KAL-RHR-104',
        notes: 'Endorsed by Plant HR. Ready for Corporate HR Director Dawit Bekele digital signature.'
      }
    ]
  },
  {
    id: 'CNTR-2026-077',
    employeeId: 'GIG-EMP-3200',
    employeeName: 'Genet Alemu',
    employeePosition: 'Regional Commodity Inspector',
    department: 'Commodity Quality & Grading',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC',
    branchLocation: 'Hawassa Main Staging Yard',
    region: 'Sidama',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    contractType: 'Permanent',
    startDate: '2026-08-15',
    probationPeriodDays: 60,
    probationStatus: 'Under 60-Day Review',
    salaryGrade: 'Grade V',
    baseSalaryETB: 22000,
    transportAllowanceETB: 2500,
    regionalHardshipETB: 4500,
    housingAllowanceETB: 3000,
    grossSalaryETB: 32000,
    governingLaw: 'Ethiopian Labour Proclamation No. 1156/2019',
    signingStatus: 'Pending Regional Endorsement',
    documentRef: 'GIG/PGM/EMP-CNTR/2026/077',
    specialCovenants: 'Standard 60-day statutory probationary covenant pursuant to Article 11 of Labour Proclamation 1156/2019.',
    digitalSignatures: {},
    officialSealApplied: false,
    lastModified: '2026-08-15 08:30:00 EAT',
    auditTrail: [
      {
        id: 'AUD-7701',
        contractId: 'CNTR-2026-077',
        action: 'CONTRACT_CREATED',
        actionLabel: 'Probationary Employment Agreement Registered',
        actorName: 'Marta Asrat',
        actorTitle: 'Regional HR Manager Hawassa',
        actorRole: 'REGIONAL',
        branchLocation: 'Hawassa Regional Office',
        timestamp: '2026-08-15 08:30:00 EAT',
        ipAddress: '197.156.88.23 (Ethio Telecom Hawassa Staging)',
        deviceFingerprint: 'RHR-HAW-TERM-04',
        signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
        certificateHash: 'SHA256:ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d',
        verificationCode: 'GIG-HAW-INIT-077',
        notes: 'Candidate recruited from regional vacancy pool. 60-day probationary tracking started.'
      }
    ]
  },
  {
    id: 'CNTR-2026-118',
    employeeId: 'GIG-EMP-4015',
    employeeName: 'Yared Teshome',
    employeePosition: 'Heavy Haul Logistics Fleet Supervisor',
    department: 'Logistics & Cargo Transport',
    sisterCompany: 'Weynut Trading PLC',
    branchLocation: 'Bahir Dar Hub',
    region: 'Amhara',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    contractType: 'Permanent',
    startDate: '2020-09-01',
    probationPeriodDays: 60,
    probationStatus: 'Passed',
    salaryGrade: 'Grade VI',
    baseSalaryETB: 31000,
    transportAllowanceETB: 3000,
    regionalHardshipETB: 5000,
    housingAllowanceETB: 4000,
    grossSalaryETB: 43000,
    governingLaw: 'Ethiopian Labour Proclamation No. 1156/2019',
    signingStatus: 'Fully Executed & Sealed',
    documentRef: 'GIG/WYN/EMP-CNTR/2026/118',
    specialCovenants: 'Commercial cargo GPS tracking compliance and fuel voucher audit accountability.',
    digitalSignatures: {
      regionalHR: {
        signatureType: 'TYPED',
        typedSignatureText: 'Temesgen Worku',
        fontFamily: 'font-serif',
        signerName: 'Temesgen Worku',
        signerTitle: 'Regional HR Manager',
        signingScope: 'REGIONAL',
        branchLocation: 'Bahir Dar Hub',
        signedAt: '2024-09-02 11:30:15 EAT',
        certificateHash: 'SHA256:a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0',
        securityPinUsed: '2026'
      },
      corporateHR: {
        signatureType: 'TYPED',
        typedSignatureText: 'Dawit Bekele',
        fontFamily: 'font-serif',
        signerName: 'Dawit Bekele',
        signerTitle: 'Corporate HR Operations Director',
        signingScope: 'CORPORATE',
        branchLocation: 'Corporate HQ, Addis Ababa',
        signedAt: '2024-09-03 14:15:22 EAT',
        certificateHash: 'SHA256:b2c3d4e5f6a17890123456789abcdef0123456789abcdef0123456789abcdef1',
        securityPinUsed: '2026'
      }
    },
    officialSealApplied: true,
    officialSealSerial: 'GIG-SEAL-2024-BDR-0118',
    lastModified: '2024-09-03 14:15:22 EAT',
    auditTrail: [
      {
        id: 'AUD-1181',
        contractId: 'CNTR-2026-118',
        action: 'CONTRACT_CREATED',
        actionLabel: 'Fleet Supervisory Contract Initialized',
        actorName: 'Temesgen Worku',
        actorTitle: 'Regional HR Manager',
        actorRole: 'REGIONAL',
        branchLocation: 'Bahir Dar Hub',
        timestamp: '2024-09-01 09:00:00 EAT',
        ipAddress: '197.156.92.14',
        deviceFingerprint: 'RHR-BDR-TERMINAL-01',
        signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
        certificateHash: 'SHA256:3a4b5c6d7e8f90123456789abcdef0123456789abcdef0123456789abcdef2',
        verificationCode: 'GIG-BDR-INIT-118',
        notes: 'Supervisory promotion agreement executed.'
      },
      {
        id: 'AUD-1182',
        contractId: 'CNTR-2026-118',
        action: 'CORPORATE_HR_DIGITALLY_SIGNED',
        actionLabel: 'Corporate HR Director Signature & Group Seal Affixed',
        actorName: 'Dawit Bekele',
        actorTitle: 'Corporate HR Operations Director',
        actorRole: 'CORPORATE',
        branchLocation: 'Corporate HQ, Addis Ababa',
        timestamp: '2024-09-03 14:15:22 EAT',
        ipAddress: '196.189.44.12',
        deviceFingerprint: 'MAC-AA-CORP-DESK-42',
        signatureMethod: 'TYPED_FORMAL',
        certificateHash: 'SHA256:b2c3d4e5f6a17890123456789abcdef0123456789abcdef0123456789abcdef1',
        verificationCode: 'GIG-SEAL-CERT-0118',
        notes: 'Corporate authorization sealed.'
      }
    ]
  }
];

// ==========================================
// SECURITY CONFIGURATION & AUDIT REPOSITORY
// ==========================================
export const DEFAULT_SECURITY_SETTINGS: SecuritySettings = {
  inactivityTimeoutMinutes: 15,
  twoFactorEnabled: true,
  twoFactorMethod: 'SMS_OTP',
  registeredPhone: '+251 91 184 7291',
  registeredEmail: 'amanueldem17@gmail.com',
  maxFailedAttempts: 3,
  lockoutDurationMinutes: 15,
  currentFailedAttempts: 0,
  lockedUntil: null
};

export const INITIAL_EDIT_PERMISSIONS: EditPermissionGrant[] = [
  {
    id: 'GRANT-2026-081',
    managerId: 'GIG-MGR-1044',
    managerName: 'Selamawit Tadesse (Operations Manager)',
    subordinateId: 'GIG-EMP-2089',
    subordinateName: 'Amanuel Demelash',
    subordinatePosition: 'Senior IT Systems & ERP Operations Lead',
    reason: 'Annual Performance Appraisal Assessment & Systems KPI Adjustment',
    authorizedScope: 'Performance & Notes',
    grantedAt: '2026-10-12 09:30 EAT',
    expiresAt: '2026-10-19 23:59 EAT',
    status: 'ACTIVE',
    approvedBy: 'Dawit Bekele (Corporate HR Officer)',
    securityToken: 'SEC-PERM-8902-ETHIO'
  }
];

export const INITIAL_SECURITY_AUDIT_LOGS: SecurityAuditEntry[] = [
  {
    id: 'SEC-LOG-901',
    timestamp: '2026-10-15 05:20:12 EAT',
    username: 'amanuel.demelash',
    role: 'EMPLOYEE',
    ipAddress: '197.156.71.84 (Ethio Telecom, Addis Ababa)',
    eventType: 'TWO_FACTOR_VERIFIED',
    details: 'SMS OTP Code 2026 successfully verified via mobile +251 91 184 7291.',
    severity: 'NORMAL'
  },
  {
    id: 'SEC-LOG-902',
    timestamp: '2026-10-15 05:20:10 EAT',
    username: 'amanuel.demelash',
    role: 'EMPLOYEE',
    ipAddress: '197.156.71.84 (Ethio Telecom, Addis Ababa)',
    eventType: 'LOGIN_SUCCESS',
    details: 'Primary credentials verified. Employee-level isolation enforced.',
    severity: 'NORMAL'
  },
  {
    id: 'SEC-LOG-903',
    timestamp: '2026-10-14 16:45:00 EAT',
    username: 'selamawit.tadesse',
    role: 'MANAGER',
    ipAddress: '196.189.44.12 (Corporate HQ Tower)',
    eventType: 'PERMISSION_GRANTED',
    details: 'Temporary edit delegation approved for subordinate Amanuel Demelash (Token: SEC-PERM-8902-ETHIO).',
    severity: 'NORMAL'
  },
  {
    id: 'SEC-LOG-904',
    timestamp: '2026-10-14 11:12:33 EAT',
    username: 'unknown_guest',
    role: 'UNAUTHORIZED',
    ipAddress: '197.156.102.55 (Public IP, Addis Ababa)',
    eventType: 'LOGIN_FAILED',
    details: 'Password mismatch on manager portal login attempt. Attempt count incremented to 1.',
    severity: 'WARNING'
  },
  {
    id: 'SEC-LOG-905',
    timestamp: '2026-10-13 18:00:15 EAT',
    username: 'amanuel.demelash',
    role: 'EMPLOYEE',
    ipAddress: '197.156.71.84',
    eventType: 'INACTIVITY_TIMEOUT',
    details: 'Session timed out after 15 minutes of classified user inactivity. Auto-lockout enforced.',
    severity: 'NORMAL'
  }
];

export const ORGANIZATION_HIERARCHY_TREE: OrganizationHierarchyNode[] = [
  {
    id: 'GIG-EXEC-0001',
    name: 'Getasew Ayalew',
    position: 'Chief Executive Officer & Founder',
    role: 'CEO',
    department: 'Executive Board',
    subordinateIds: ['GIG-HR-0082', 'GIG-MGR-1044'],
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    canEditSubordinates: true
  },
  {
    id: 'GIG-HR-0082',
    name: 'Dawit Bekele',
    position: 'Corporate Human Resource Officer',
    role: 'HR_ADMIN',
    department: 'Corporate Human Resources',
    reportsToId: 'GIG-EXEC-0001',
    reportsToName: 'Getasew Ayalew (CEO)',
    subordinateIds: ['GIG-HR-BDR', 'GIG-HR-HAW', 'GIG-HR-DIR'],
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    canEditSubordinates: true
  },
  {
    id: 'GIG-MGR-1044',
    name: 'Selamawit Tadesse',
    position: 'Department Manager - Operations & Engineering',
    role: 'MANAGER',
    department: 'Operations & Engineering Management',
    reportsToId: 'GIG-EXEC-0001',
    reportsToName: 'Getasew Ayalew (CEO)',
    subordinateIds: ['GIG-EMP-2089', 'GIG-EMP-3115', 'GIG-EMP-3120'],
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    canEditSubordinates: false // restricted unless explicit permit is active!
  },
  {
    id: 'GIG-EMP-2089',
    name: 'Amanuel Demelash',
    position: 'Senior IT Systems & ERP Operations Lead',
    role: 'EMPLOYEE',
    department: 'Information Technology & Systems',
    reportsToId: 'GIG-MGR-1044',
    reportsToName: 'Selamawit Tadesse (Operations Manager)',
    subordinateIds: [],
    avatarUrl: '/src/assets/images/amanuel_demelash_avatar_1791299419455.jpg',
    canEditSubordinates: false
  },
  {
    id: 'GIG-EMP-3115',
    name: 'Yonas Kebede',
    position: 'Heavy Machinery & Fleet Maintenance Supervisor',
    role: 'EMPLOYEE',
    department: 'Operations & Engineering Management',
    reportsToId: 'GIG-MGR-1044',
    reportsToName: 'Selamawit Tadesse (Operations Manager)',
    subordinateIds: [],
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
    canEditSubordinates: false
  },
  {
    id: 'GIG-EMP-3120',
    name: 'Tigist Mulugeta',
    position: 'Logistics Fleet Dispatch Officer',
    role: 'EMPLOYEE',
    department: 'Operations & Engineering Management',
    reportsToId: 'GIG-MGR-1044',
    reportsToName: 'Selamawit Tadesse (Operations Manager)',
    subordinateIds: [],
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    canEditSubordinates: false
  }
];

export const INITIAL_ETHIOPIAN_HOLIDAYS: HolidayItem[] = [
  {
    id: 'ETH-HOL-01',
    name: 'Genna / Ethiopian Christmas',
    amharicName: 'የገና በዓል (የጌታችን የኢየሱስ ክርስቶስ ልደት)',
    date: '2026-01-07',
    ethiopianDate: 'Tahsas 29, 2018 E.C.',
    dayOfWeek: 'Wednesday',
    type: 'Orthodox Christian',
    isPaid: true,
    isRecurring: true,
    description: 'Statutory public holiday celebrating the Nativity of Christ according to the Ethiopian Orthodox Tewahedo calendar. Corporate offices and factory branches closed.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'amber'
  },
  {
    id: 'ETH-HOL-02',
    name: 'Timket / Ethiopian Epiphany',
    amharicName: 'የጥምቀት በዓል',
    date: '2026-01-19',
    ethiopianDate: 'Tir 11, 2018 E.C.',
    dayOfWeek: 'Monday',
    type: 'Orthodox Christian',
    isPaid: true,
    isRecurring: true,
    description: 'UNESCO Intangible Cultural Heritage feast commemorating the baptism of Jesus in the Jordan River with ceremonial Tabot processions. All business units closed.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'blue'
  },
  {
    id: 'ETH-HOL-03',
    name: 'Victory of Adwa Day',
    amharicName: 'የአድዋ ድል በዓል',
    date: '2026-03-02',
    ethiopianDate: 'Yekatit 23, 2018 E.C.',
    dayOfWeek: 'Monday',
    type: 'National Public Holiday',
    isPaid: true,
    isRecurring: true,
    description: 'National holiday commemorating the historic 1896 victory of Ethiopian forces led by Emperor Menelik II and Empress Taytu over the Italian colonial army.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'emerald'
  },
  {
    id: 'ETH-HOL-04',
    name: 'Eid al-Fitr (End of Ramadan)',
    amharicName: 'ዒድ አልፈጥር (የረመዳን ጾም ፍቺ በዓል)',
    date: '2026-03-20',
    ethiopianDate: 'Megabit 11, 2018 E.C.',
    dayOfWeek: 'Friday',
    type: 'Islamic',
    isPaid: true,
    isRecurring: false,
    description: 'Official Islamic public holiday marking the end of the Holy Month of Ramadan. (Exact date subject to moon sighting confirmation by the Ethiopian Islamic Affairs Supreme Council).',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'emerald'
  },
  {
    id: 'ETH-HOL-05',
    name: 'Siklet / Ethiopian Good Friday',
    amharicName: 'ስቅለት (የስቅለት አርብ)',
    date: '2026-04-10',
    ethiopianDate: 'Miazia 2, 2018 E.C.',
    dayOfWeek: 'Friday',
    type: 'Orthodox Christian',
    isPaid: true,
    isRecurring: false,
    description: 'Solemn Orthodox Christian holiday observing the passion and crucifixion of Jesus Christ. Recognized national public holiday.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'purple'
  },
  {
    id: 'ETH-HOL-06',
    name: 'Fasika / Ethiopian Easter Sunday',
    amharicName: 'የትንሳኤ በዓል (ፋሲካ)',
    date: '2026-04-12',
    ethiopianDate: 'Miazia 4, 2018 E.C.',
    dayOfWeek: 'Sunday',
    type: 'Orthodox Christian',
    isPaid: true,
    isRecurring: false,
    description: 'Grand feast of the Resurrection marking the end of the 55-day Great Lent (Hudadi) fast.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'amber'
  },
  {
    id: 'ETH-HOL-07',
    name: 'International Labour Day',
    amharicName: 'የሰራተኞች ቀን',
    date: '2026-05-01',
    ethiopianDate: 'Miazia 23, 2018 E.C.',
    dayOfWeek: 'Friday',
    type: 'National Public Holiday',
    isPaid: true,
    isRecurring: true,
    description: 'Statutory workers celebration under Ethiopian Labour Proclamation No. 1156/2019. Full day paid time off across all operational shifts.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'rose'
  },
  {
    id: 'ETH-HOL-08',
    name: 'Patriots\' Victory Day (Miazia 27)',
    amharicName: 'የአርበኞች ድል በዓል',
    date: '2026-05-05',
    ethiopianDate: 'Miazia 27, 2018 E.C.',
    dayOfWeek: 'Tuesday',
    type: 'National Public Holiday',
    isPaid: true,
    isRecurring: true,
    description: 'National holiday marking the 1941 liberation of Addis Ababa from Fascist occupation and honoring the heroic Ethiopian patriots (Arbegnoch).',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'indigo'
  },
  {
    id: 'ETH-HOL-09',
    name: 'Eid al-Adha / Arefa',
    amharicName: 'ዒድ አል-አድሃ (አረፋ)',
    date: '2026-05-27',
    ethiopianDate: 'Ginbot 19, 2018 E.C.',
    dayOfWeek: 'Wednesday',
    type: 'Islamic',
    isPaid: true,
    isRecurring: false,
    description: 'Feast of the Sacrifice honoring Ibrahim\'s devotion. Official national statutory time-off.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'emerald'
  },
  {
    id: 'ETH-HOL-10',
    name: 'Downfall of the Derg (Ginbot 20)',
    amharicName: 'ደርግ የወደቀበት ቀን (ግንቦት 20)',
    date: '2026-05-28',
    ethiopianDate: 'Ginbot 20, 2018 E.C.',
    dayOfWeek: 'Thursday',
    type: 'National Public Holiday',
    isPaid: true,
    isRecurring: true,
    description: 'National commemorative holiday marking the defeat of the military Derg regime in 1991.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'sky'
  },
  {
    id: 'ETH-HOL-11',
    name: 'Mawlid / Birthday of Prophet Muhammad',
    amharicName: 'የነቢዩ መሐመድ የልደት በዓል (መውሊድ)',
    date: '2026-08-26',
    ethiopianDate: 'Nehase 20, 2018 E.C.',
    dayOfWeek: 'Wednesday',
    type: 'Islamic',
    isPaid: true,
    isRecurring: false,
    description: 'National Islamic celebration of the birth of Prophet Muhammad observed with prayer assemblies and charitable banquets.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'teal'
  },
  {
    id: 'ETH-HOL-12',
    name: 'Enkutatash / Ethiopian New Year',
    amharicName: 'እንቁጣጣሽ (የኢትዮጵያ አዲስ ዓመት 2019)',
    date: '2026-09-11',
    ethiopianDate: 'Meskerem 1, 2019 E.C.',
    dayOfWeek: 'Friday',
    type: 'National Public Holiday',
    isPaid: true,
    isRecurring: true,
    description: 'The Ethiopian New Year celebrating the transition from rainy season to sunshine, marked by yellow Adey Abeba blossoms, song, and family reunions. Grand corporate holiday.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'yellow'
  },
  {
    id: 'ETH-HOL-13',
    name: 'Meskel / Finding of the True Cross',
    amharicName: 'የመስቀል በዓል (ደመራ)',
    date: '2026-09-27',
    ethiopianDate: 'Meskerem 17, 2019 E.C.',
    dayOfWeek: 'Sunday',
    type: 'Orthodox Christian',
    isPaid: true,
    isRecurring: true,
    description: 'UNESCO-inscribed festival commemorating Empress Helena\'s discovery of the True Cross with the Demera bonfire lit in Meskel Square and towns across Ethiopia.',
    affectedBranches: 'All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)',
    colorTheme: 'amber'
  },
  {
    id: 'ETH-HOL-14',
    name: 'GIG Annual Foundation Day',
    amharicName: 'የጌታሰው ኢንቨስትመንት ግሩፕ አመታዊ የምስረታ ቀን',
    date: '2026-10-15',
    ethiopianDate: 'Tikimt 5, 2019 E.C.',
    dayOfWeek: 'Thursday',
    type: 'Company Holiday',
    isPaid: true,
    isRecurring: true,
    description: 'Annual corporate celebration honoring the founding of Getasew Investment Group, staff milestone recognitions, and executive town hall banquet.',
    affectedBranches: 'All Branches (Corporate HQ & Sister Companies)',
    colorTheme: 'indigo'
  }
];

// ==========================================
// PERFORMANCE MANAGEMENT SYSTEM DATA (Page / Review)
// ==========================================
export const INITIAL_MONTHLY_PERFORMANCE: MonthlyPerformanceRecord[] = [
  {
    id: 'PERF-2026-10-01',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    position: 'Senior ERP & Full Stack Systems Specialist',
    department: 'Information Technology & Systems',
    shift: 'Morning Shift (08:30 - 17:30)',
    month: 'October 2026',
    year: 2026,
    productivityScore: 97,
    managerRating: 4.85,
    qualityScore: 98,
    attendanceScore: 99,
    executionScore: 97,
    initiativeScore: 96,
    strategicAlignment: 95,
    evaluatorId: 'GIG-EMP-1044',
    evaluatorName: 'Selamawit Tadesse',
    evaluatorRole: 'Department Operations Manager',
    feedbackNotes: 'Preliminary draft assessment for October cycle in progress. Final review meeting scheduled for end of month.',
    strengths: 'Outstanding system security enhancements, rapid bug turnarounds, and zero server downtime.',
    areasOfImprovement: 'Assist junior IT technicians in documentation writing.',
    promotionRecommendation: 'Recommended for Promotion',
    status: 'Draft' // Still draft! Demonstrates: "This will be shown only if the manager had submitted the rating to an employee in the Performance Management System."
  },
  {
    id: 'PERF-2026-09-01',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    position: 'Senior ERP & Full Stack Systems Specialist',
    department: 'Information Technology & Systems',
    shift: 'Morning Shift (08:30 - 17:30)',
    month: 'September 2026',
    year: 2026,
    productivityScore: 96,
    managerRating: 4.8,
    qualityScore: 98,
    attendanceScore: 98,
    executionScore: 95,
    initiativeScore: 96,
    strategicAlignment: 93,
    evaluatorId: 'GIG-EMP-1044',
    evaluatorName: 'Selamawit Tadesse',
    evaluatorRole: 'Department Operations Manager',
    feedbackNotes: 'Exemplary execution of EIMS ERP migration. Completed digital contract signing and 2FA workflows ahead of statutory deadline.',
    strengths: 'High technical problem solving, adherence to Ethiopian Labour law automation, and team responsiveness.',
    areasOfImprovement: 'Continue cross-departmental coordination with regional depots.',
    promotionRecommendation: 'Recommended for Promotion',
    status: 'Submitted',
    submittedAt: '2026-09-30 17:45 EAT'
  },
  {
    id: 'PERF-2026-08-01',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    position: 'Senior ERP & Full Stack Systems Specialist',
    department: 'Information Technology & Systems',
    shift: 'Morning Shift (08:30 - 17:30)',
    month: 'August 2026',
    year: 2026,
    productivityScore: 94,
    managerRating: 4.7,
    qualityScore: 95,
    attendanceScore: 97,
    executionScore: 94,
    initiativeScore: 93,
    strategicAlignment: 91,
    evaluatorId: 'GIG-EMP-1044',
    evaluatorName: 'Selamawit Tadesse',
    evaluatorRole: 'Department Operations Manager',
    feedbackNotes: 'Robust uptime performance during annual export surge. Excellent handling of server maintenance and network failover tests.',
    strengths: 'Punctuality, database integrity, proactive maintenance.',
    promotionRecommendation: 'Eligible for Merit Increment',
    status: 'Submitted',
    submittedAt: '2026-08-31 16:30 EAT'
  },
  {
    id: 'PERF-2026-09-02',
    employeeId: 'GIG-EMP-1044',
    employeeName: 'Selamawit Tadesse',
    position: 'Department Operations Manager',
    department: 'Operations & Engineering Management',
    shift: 'Morning Shift (08:30 - 17:30)',
    month: 'September 2026',
    year: 2026,
    productivityScore: 98,
    managerRating: 4.9,
    qualityScore: 99,
    attendanceScore: 99,
    executionScore: 98,
    initiativeScore: 97,
    strategicAlignment: 97,
    evaluatorId: 'GIG-EXEC-0001',
    evaluatorName: 'Getasew Ayalew',
    evaluatorRole: 'Chief Executive Officer & Founder',
    feedbackNotes: 'Flawless management of agro-industrial export processing lines and machinery leasing fleet operations.',
    strengths: 'Strategic leadership, operational discipline, and inter-company synergy across GAIE and Weynut.',
    promotionRecommendation: 'Fast-Track Talent',
    status: 'Submitted',
    submittedAt: '2026-09-29 18:00 EAT'
  },
  {
    id: 'PERF-2026-09-03',
    employeeId: 'GIG-HR-0021',
    employeeName: 'Dawit Bekele',
    position: 'Corporate HR Officer & Management Representative',
    department: 'Corporate Human Resources',
    shift: 'Morning Shift (08:30 - 17:30)',
    month: 'September 2026',
    year: 2026,
    productivityScore: 92,
    managerRating: 4.6,
    qualityScore: 94,
    attendanceScore: 95,
    executionScore: 91,
    initiativeScore: 90,
    strategicAlignment: 90,
    evaluatorId: 'GIG-EXEC-0001',
    evaluatorName: 'Getasew Ayalew',
    evaluatorRole: 'Chief Executive Officer & Founder',
    feedbackNotes: 'Successfully audited compliance with Ethiopian Labour Proclamation 1156/2019 and initiated regional talent transfers.',
    strengths: 'Regulatory compliance, objective conflict resolution, recruitment velocity.',
    promotionRecommendation: 'Eligible for Merit Increment',
    status: 'Submitted',
    submittedAt: '2026-09-30 14:00 EAT'
  },
  {
    id: 'PERF-2026-09-04',
    employeeId: 'GIG-HR-0034',
    employeeName: 'Marta Asrat',
    position: 'Regional HR Manager Hawassa & Sidama Agro Corridor',
    department: 'Regional Human Resources',
    shift: 'Morning Shift (08:30 - 17:30)',
    month: 'September 2026',
    year: 2026,
    productivityScore: 95,
    managerRating: 4.8,
    qualityScore: 96,
    attendanceScore: 98,
    executionScore: 95,
    initiativeScore: 93,
    strategicAlignment: 93,
    evaluatorId: 'GIG-HR-0021',
    evaluatorName: 'Dawit Bekele',
    evaluatorRole: 'Corporate HR Officer',
    feedbackNotes: 'Excellent mobilization of agro seasonal workforce and swift processing of field transit allowances.',
    strengths: 'Local union negotiations, prompt grievance resolution, punctuality.',
    promotionRecommendation: 'Recommended for Promotion',
    status: 'Submitted',
    submittedAt: '2026-09-28 16:15 EAT'
  },
  {
    id: 'PERF-2026-09-05',
    employeeId: 'GIG-ENG-304',
    employeeName: 'Eng. Solomon Desta',
    position: 'Engineering & Maintenance Head',
    department: 'Operations & Engineering Management',
    shift: 'Morning Shift (08:30 - 17:30)',
    month: 'September 2026',
    year: 2026,
    productivityScore: 97,
    managerRating: 4.85,
    qualityScore: 98,
    attendanceScore: 99,
    executionScore: 98,
    initiativeScore: 95,
    strategicAlignment: 95,
    evaluatorId: 'GIG-EMP-1044',
    evaluatorName: 'Selamawit Tadesse',
    evaluatorRole: 'Department Operations Manager',
    feedbackNotes: 'Zero breakdown hours on heavy machinery rental fleet. Maintained preventive maintenance schedule with precision.',
    strengths: 'Mechanical diagnostics, spare part logistics, shopfloor safety.',
    promotionRecommendation: 'Fast-Track Talent',
    status: 'Submitted',
    submittedAt: '2026-09-30 11:30 EAT'
  },
  {
    id: 'PERF-2026-09-06',
    employeeId: 'GIG-LOG-209',
    employeeName: 'Henok Tefera',
    position: 'Head of Logistics & Fleet Staging',
    department: 'Logistics, Fleet & Import-Export',
    shift: 'Night Logistics Shift (20:00 - 05:00)',
    month: 'September 2026',
    year: 2026,
    productivityScore: 93,
    managerRating: 4.65,
    qualityScore: 94,
    attendanceScore: 95,
    executionScore: 94,
    initiativeScore: 90,
    strategicAlignment: 92,
    evaluatorId: 'GIG-EMP-1044',
    evaluatorName: 'Selamawit Tadesse',
    evaluatorRole: 'Department Operations Manager',
    feedbackNotes: 'Smooth port clearance coordination at Modjo Dry Port and timely cargo hauler dispatches to Djibouti corridor.',
    strengths: 'Night shift coordination, driver welfare management, route efficiency.',
    promotionRecommendation: 'Eligible for Merit Increment',
    status: 'Submitted',
    submittedAt: '2026-09-29 09:00 EAT'
  },
  {
    id: 'PERF-2026-09-07',
    employeeId: 'GIG-FAC-401',
    employeeName: 'Tsegaye Hailu',
    position: 'Factory Production Manager',
    department: 'Manufacturing (Oil, Feed & Plastics)',
    shift: 'Morning Shift (08:30 - 17:30)',
    month: 'September 2026',
    year: 2026,
    productivityScore: 88,
    managerRating: 4.4,
    qualityScore: 89,
    attendanceScore: 92,
    executionScore: 87,
    initiativeScore: 86,
    strategicAlignment: 86,
    evaluatorId: 'GIG-EMP-1044',
    evaluatorName: 'Selamawit Tadesse',
    evaluatorRole: 'Department Operations Manager',
    feedbackNotes: 'Achieved 96% of planned animal feed pellet production. Bottling line speed was constrained by packaging supplies.',
    strengths: 'Plant discipline, waste reduction, worker health checks.',
    promotionRecommendation: 'Satisfactory / Maintain',
    status: 'Submitted',
    submittedAt: '2026-09-30 13:00 EAT'
  },
  {
    id: 'PERF-2026-09-08',
    employeeId: 'GIG-LOG-488',
    employeeName: 'Almaz Kebede',
    position: 'Warehouse Dispatch Clerk',
    department: 'Logistics, Fleet & Import-Export',
    shift: 'Night Logistics Shift (20:00 - 05:00)',
    month: 'September 2026',
    year: 2026,
    productivityScore: 72,
    managerRating: 3.4,
    qualityScore: 70,
    attendanceScore: 75,
    executionScore: 71,
    initiativeScore: 72,
    strategicAlignment: 72,
    evaluatorId: 'GIG-LOG-209',
    evaluatorName: 'Henok Tefera',
    evaluatorRole: 'Head of Logistics',
    feedbackNotes: 'Repeated unexcused downtime recorded during late night freight loading. Waybill entry errors noticed on 3 shipments.',
    strengths: 'Familiar with Kality warehouse bin layout.',
    areasOfImprovement: 'Punctuality adherence, attention to detail in barcode scanning, eliminate idle time.',
    promotionRecommendation: 'Performance Improvement Plan (PIP)',
    status: 'Submitted',
    submittedAt: '2026-09-29 10:00 EAT'
  }
];

// ==========================================
// DOCUMENT MANAGEMENT SYSTEM (FILES & DOCS)
// ==========================================
export const INITIAL_DOCUMENT_ITEMS: DocumentItem[] = [
  // Submitted at Joining
  {
    id: 'DOC-ITEM-01',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'National Digital Kebele Identification Card',
    category: 'National ID',
    submissionTiming: 'At Joining',
    fileName: 'National_ID_Amanuel_Demelash.pdf',
    fileSize: '1.4 MB',
    fileFormat: 'PDF',
    uploadedAt: '2022-08-11',
    status: 'Verified',
    verifiedBy: 'Corporate HR Verification Desk',
    verifiedAt: '2022-08-12',
    documentNumber: 'ETH-KEBELE-AA-8849',
    expiryDate: '2028-08-11',
    notes: 'Biometrically verified Kebele Smart ID issued by Addis Ababa City Administration.'
  },
  {
    id: 'DOC-ITEM-02',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'Permanent Employment Contract (Countersigned & Sealed)',
    category: 'Employment Contract',
    submissionTiming: 'At Joining',
    fileName: 'Employment_Contract_Executed_2089.pdf',
    fileSize: '3.2 MB',
    fileFormat: 'PDF',
    uploadedAt: '2022-08-11',
    status: 'Verified',
    verifiedBy: 'Corporate Legal & HR Office',
    verifiedAt: '2022-08-11',
    documentNumber: 'GIG-CTR-2022-884',
    notes: 'Governed under Ethiopian Labour Proclamation No. 1156/2019.'
  },
  {
    id: 'DOC-ITEM-03',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'BSc Degree in Computer Science & Official Transcript',
    category: 'Educational Degree',
    submissionTiming: 'At Joining',
    fileName: 'AAU_BSc_Computer_Science_Degree.pdf',
    fileSize: '2.8 MB',
    fileFormat: 'PDF',
    uploadedAt: '2022-08-11',
    status: 'Verified',
    verifiedBy: 'HR Verification Desk (Academic Validation)',
    verifiedAt: '2022-08-13',
    documentNumber: 'DEG-AAU-2018-0914',
    notes: 'Addis Ababa University Faculty of Informatics, GPA 3.78, First Class Honors.'
  },
  {
    id: 'DOC-ITEM-04',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'Professional Curriculum Vitae / Resume',
    category: 'CV / Resume',
    submissionTiming: 'At Joining',
    fileName: 'Amanuel_Demelash_Updated_CV.pdf',
    fileSize: '1.2 MB',
    fileFormat: 'PDF',
    uploadedAt: '2022-08-10',
    status: 'Verified',
    verifiedBy: 'Talent Acquisition Unit',
    verifiedAt: '2022-08-10',
    notes: 'Verified professional experience in full-stack ERP architecture and network security.'
  },
  {
    id: 'DOC-ITEM-05',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'Pre-Employment Comprehensive Medical Fitness Certificate',
    category: 'Medical Clearance',
    submissionTiming: 'At Joining',
    fileName: 'Pre_Employment_Medical_Certificate.pdf',
    fileSize: '890 KB',
    fileFormat: 'PDF',
    uploadedAt: '2022-08-09',
    status: 'Verified',
    verifiedBy: 'Occupational Health Clinic',
    verifiedAt: '2022-08-09',
    documentNumber: 'MED-CL-AA-2022-019',
    expiryDate: '2027-08-09',
    notes: 'Certified medically fit for permanent enterprise duty without physical restrictions.'
  },
  {
    id: 'DOC-ITEM-06',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'Federal Police Forensic Criminal Record Clearance',
    category: 'Police Clearance',
    submissionTiming: 'At Joining',
    fileName: 'Federal_Police_Clearance_2089.pdf',
    fileSize: '750 KB',
    fileFormat: 'PDF',
    uploadedAt: '2022-08-08',
    status: 'Verified',
    verifiedBy: 'Corporate Security & HR',
    verifiedAt: '2022-08-09',
    documentNumber: 'POL-FED-2022-9901',
    expiryDate: '2027-08-08',
    notes: 'Fingerprint verified clean record issued by Ethiopian Federal Police Forensic Bureau.'
  },
  {
    id: 'DOC-ITEM-07',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'Fidelity Guarantor Commitment Bond & Contractual Undertaking',
    category: 'Guarantor Form',
    submissionTiming: 'At Joining',
    fileName: 'Guarantor_Bond_Filed_Sealed.pdf',
    fileSize: '1.9 MB',
    fileFormat: 'PDF',
    uploadedAt: '2022-08-10',
    status: 'Verified',
    verifiedBy: 'Corporate Legal Department',
    verifiedAt: '2022-08-11',
    documentNumber: 'GUA-GIG-2022-441',
    notes: 'Certified property-backed guarantor bond signed before Addis Ababa Document Authentication Agency.'
  },

  // Submitted Later during employment
  {
    id: 'DOC-ITEM-08',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'Cisco Certified Network Associate (CCNA) Certificate',
    category: 'Certifications',
    submissionTiming: 'Submitted Later',
    fileName: 'Cisco_CCNA_Enterprise_Certificate.pdf',
    fileSize: '1.6 MB',
    fileFormat: 'PDF',
    uploadedAt: '2024-03-15',
    status: 'Verified',
    verifiedBy: 'Corporate IT & HR',
    verifiedAt: '2024-03-16',
    documentNumber: 'CSCO-CCNA-2024-819',
    expiryDate: '2027-03-15',
    notes: 'Enterprise routing, switching, and firewall security credentials.'
  },
  {
    id: 'DOC-ITEM-09',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'Q2 2026 Executive Performance Appraisal Dossier',
    category: 'Performance Appraisal',
    submissionTiming: 'Submitted Later',
    fileName: 'Q2_Performance_Appraisal_Amanuel.pdf',
    fileSize: '1.1 MB',
    fileFormat: 'PDF',
    uploadedAt: '2026-07-02',
    status: 'Verified',
    verifiedBy: 'Operations Management (Selamawit T.)',
    verifiedAt: '2026-07-03',
    documentNumber: 'APP-2026-Q2-2089',
    notes: 'Scored 94% with Grade A Outstanding. Qualified for quarterly performance incentive.'
  },
  {
    id: 'DOC-ITEM-10',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    title: 'Statutory Tax Identification Number (TIN) Registration',
    category: 'Tax & Pension Form',
    submissionTiming: 'Submitted Later',
    fileName: 'Ministry_Revenue_TIN_Certificate.pdf',
    fileSize: '620 KB',
    fileFormat: 'PDF',
    uploadedAt: '2023-01-14',
    status: 'Verified',
    verifiedBy: 'Corporate Finance & Payroll Desk',
    verifiedAt: '2023-01-15',
    documentNumber: 'TIN-ET-0049281729',
    notes: 'Registered with Ministry of Revenues Bole Branch for payroll tax withholding.'
  },
  {
    id: 'DOC-ITEM-11',
    employeeId: 'GIG-EMP-1044',
    employeeName: 'Selamawit Tadesse',
    department: 'Operations & Engineering Management',
    title: 'Executive Promotion Letter to Department Manager',
    category: 'Promotion Letter',
    submissionTiming: 'Submitted Later',
    fileName: 'Promotion_Letter_Operations_Manager.pdf',
    fileSize: '1.5 MB',
    fileFormat: 'PDF',
    uploadedAt: '2025-06-01',
    status: 'Verified',
    verifiedBy: 'Executive Secretariat (Getasew Ayalew)',
    verifiedAt: '2025-06-01',
    documentNumber: 'PRO-EXEC-2025-014',
    notes: 'Elevation to Grade IX Department Operations Manager approved by CEO.'
  },
  {
    id: 'DOC-ITEM-12',
    employeeId: 'GIG-HR-0021',
    employeeName: 'Dawit Bekele',
    department: 'Corporate Human Resources',
    title: 'Ethiopian Labour Proclamation 1156/2019 Master Trainer Certification',
    category: 'Training Certificate',
    submissionTiming: 'Submitted Later',
    fileName: 'Labour_Proclamation_Certified_Trainer.pdf',
    fileSize: '2.1 MB',
    fileFormat: 'PDF',
    uploadedAt: '2026-02-18',
    status: 'Verified',
    verifiedBy: 'Ministry of Labour & Skills Validation',
    verifiedAt: '2026-02-20',
    documentNumber: 'MOLS-LBR-2026-092',
    notes: 'Accredited trainer in dispute arbitration, statutory leave schedules, and employee rights.'
  }
];

// ==========================================
// DETAILED ATTENDANCE & ANTI-TIME THEFT LOGS
// ==========================================
export const INITIAL_DETAILED_ATTENDANCE: DetailedAttendanceLog[] = [
  {
    id: 'ATT-LOG-101',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    shift: 'Morning Shift (08:30 - 17:30)',
    date: '2026-10-19',
    dayOfWeek: 'Monday',
    checkIn: '08:18 AM',
    checkOut: '05:35 PM',
    workingHours: 8.5,
    status: 'Present',
    location: 'Bole Corporate Tower, Addis Ababa - Terminal 01',
    terminalIp: '192.168.10.45 (Corporate LAN)',
    lateMinutes: 0,
    downtimeMinutes: 0,
    overtimeHours: 0.5,
    timeTheftAlert: {
      flagged: false
    },
    supervisorNote: 'Punctual arrival. Full workday logged with zero idle downtime.'
  },
  {
    id: 'ATT-LOG-102',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    shift: 'Morning Shift (08:30 - 17:30)',
    date: '2026-10-16',
    dayOfWeek: 'Friday',
    checkIn: '08:24 AM',
    checkOut: '05:32 PM',
    workingHours: 8.5,
    status: 'Present',
    location: 'Bole Corporate Tower, Addis Ababa - Terminal 01',
    terminalIp: '192.168.10.45 (Corporate LAN)',
    lateMinutes: 0,
    downtimeMinutes: 0,
    overtimeHours: 0,
    timeTheftAlert: {
      flagged: false
    }
  },
  {
    id: 'ATT-LOG-103',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    shift: 'Morning Shift (08:30 - 17:30)',
    date: '2026-10-15',
    dayOfWeek: 'Thursday',
    checkIn: '08:28 AM',
    checkOut: '05:30 PM',
    workingHours: 8.5,
    status: 'Present',
    location: 'Bole Corporate Tower, Addis Ababa - Terminal 02',
    terminalIp: '192.168.10.46 (Corporate LAN)',
    lateMinutes: 0,
    downtimeMinutes: 0,
    overtimeHours: 0,
    timeTheftAlert: {
      flagged: false
    }
  },
  {
    id: 'ATT-LOG-104',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    shift: 'Morning Shift (08:30 - 17:30)',
    date: '2026-10-14',
    dayOfWeek: 'Wednesday',
    checkIn: '08:44 AM',
    checkOut: '05:30 PM',
    workingHours: 8.1,
    status: 'Late',
    location: 'Bole Corporate Tower, Addis Ababa - Terminal 01',
    terminalIp: '192.168.10.45 (Corporate LAN)',
    lateMinutes: 14,
    downtimeMinutes: 14,
    overtimeHours: 0,
    timeTheftAlert: {
      flagged: false,
      reason: 'Check-in from Outside Geofence'
    },
    supervisorNote: '14 minutes delay due to Bole road traffic construction. Covered during evening wrap-up.'
  },
  {
    id: 'ATT-LOG-105',
    employeeId: 'GIG-EMP-1044',
    employeeName: 'Selamawit Tadesse',
    department: 'Operations & Engineering Management',
    shift: 'Morning Shift (08:30 - 17:30)',
    date: '2026-10-19',
    dayOfWeek: 'Monday',
    checkIn: '08:10 AM',
    checkOut: '06:00 PM',
    workingHours: 9.0,
    status: 'Present',
    location: 'Bole Corporate Tower, Addis Ababa - Executive Gate',
    terminalIp: '192.168.10.12 (Executive VLAN)',
    lateMinutes: 0,
    downtimeMinutes: 0,
    overtimeHours: 1.0,
    timeTheftAlert: {
      flagged: false
    }
  },
  {
    id: 'ATT-LOG-106',
    employeeId: 'GIG-LOG-488',
    employeeName: 'Almaz Kebede',
    department: 'Logistics, Fleet & Import-Export',
    shift: 'Night Logistics Shift (20:00 - 05:00)',
    date: '2026-10-18',
    dayOfWeek: 'Sunday',
    checkIn: '20:48 PM',
    checkOut: '03:45 AM',
    workingHours: 6.9,
    status: 'Early Departure',
    location: 'Kality Plant Logistics Gate Reader',
    terminalIp: '192.168.40.88 (Kality Depot)',
    lateMinutes: 48,
    downtimeMinutes: 125,
    overtimeHours: 0,
    timeTheftAlert: {
      flagged: true,
      reason: 'Early Departure without Approval',
      severity: 'High'
    },
    supervisorNote: 'Time-Theft Alert triggered by Biometric Turnstile: Left 1 hr 15 mins prior to end of shift without signed supervisor exit slip.'
  },
  {
    id: 'ATT-LOG-107',
    employeeId: 'GIG-ENG-304',
    employeeName: 'Eng. Solomon Desta',
    department: 'Operations & Engineering Management',
    shift: 'Morning Shift (08:30 - 17:30)',
    date: '2026-10-19',
    dayOfWeek: 'Monday',
    checkIn: '08:15 AM',
    checkOut: '05:45 PM',
    workingHours: 8.7,
    status: 'Present',
    location: 'Kality Heavy Machinery Maintenance Yard',
    terminalIp: '192.168.30.22 (Engineering Yard)',
    lateMinutes: 0,
    downtimeMinutes: 0,
    overtimeHours: 0.5,
    timeTheftAlert: {
      flagged: false
    }
  },
  {
    id: 'ATT-LOG-108',
    employeeId: 'GIG-HR-0034',
    employeeName: 'Marta Asrat',
    department: 'Regional Human Resources',
    shift: 'Morning Shift (08:30 - 17:30)',
    date: '2026-10-19',
    dayOfWeek: 'Monday',
    checkIn: '08:25 AM',
    checkOut: '05:30 PM',
    workingHours: 8.5,
    status: 'Present',
    location: 'Hawassa Regional Office, Sidama - Terminal 01',
    terminalIp: '192.168.50.10 (Hawassa Regional)',
    lateMinutes: 0,
    downtimeMinutes: 0,
    overtimeHours: 0,
    timeTheftAlert: {
      flagged: false
    }
  }
];

// ==========================================
// SHIFT MANAGEMENT SYSTEM MOCK DATA
// ==========================================
export const INITIAL_SHIFTS: ShiftDefinition[] = [
  {
    id: 'SHF-MORN-01',
    name: 'Standard Morning Shift',
    code: 'MORN-A',
    startTime: '08:30',
    endTime: '17:30',
    breakDurationMinutes: 60,
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    gracePeriodMinutes: 15,
    department: 'All Departments',
    requiredHeadcount: 45,
    assignedCount: 42,
    description: 'Primary corporate business and operational shift across Addis Ababa HQ, Regional Hubs, and Offices.',
    color: 'blue'
  },
  {
    id: 'SHF-NIGHT-02',
    name: 'Night Logistics & Fleet Staging Shift',
    code: 'NGHT-LOG',
    startTime: '20:00',
    endTime: '05:00',
    breakDurationMinutes: 60,
    workingDays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    gracePeriodMinutes: 10,
    department: 'Logistics, Fleet & Import-Export',
    requiredHeadcount: 18,
    assignedCount: 16,
    description: 'Overnight heavy freight dispatch, customs convoy escort, and Modjo dry port cargo handling.',
    color: 'purple'
  },
  {
    id: 'SHF-PROD-03',
    name: 'Factory Production & Edible Oil Refining Shift',
    code: 'FAC-PROD',
    startTime: '07:00',
    endTime: '15:30',
    breakDurationMinutes: 45,
    workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    gracePeriodMinutes: 10,
    department: 'Manufacturing (Oil, Feed & Plastics)',
    requiredHeadcount: 30,
    assignedCount: 28,
    description: 'Continuous edible oil refining, animal feed pellet processing, and quality laboratory checks.',
    color: 'amber'
  },
  {
    id: 'SHF-WKND-04',
    name: 'Weekend Maintenance & Emergency Technic Shift',
    code: 'WKND-MNT',
    startTime: '08:00',
    endTime: '16:30',
    breakDurationMinutes: 60,
    workingDays: ['Saturday', 'Sunday'],
    gracePeriodMinutes: 15,
    department: 'Operations & Engineering Management',
    requiredHeadcount: 12,
    assignedCount: 11,
    description: 'Heavy machinery overhaul, server room preventative checkups, and plant electrical maintenance.',
    color: 'emerald'
  }
];

// ==========================================
// LOAN MANAGEMENT SYSTEM MOCK DATA
// ==========================================
export const INITIAL_LOAN_APPLICATIONS: LoanApplicationRecord[] = [
  {
    id: 'LOAN-2026-001',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    loanType: 'Emergency Staff Loan',
    amountETB: 35000,
    requestDate: '2026-05-10',
    redepositDatePlan: '2027-05-10', // 12-month redeposit schedule
    monthlyDeductionETB: 3500,
    repaymentTenureMonths: 12,
    purpose: 'Urgent home family medical treatment and residential water piping repairs.',
    guarantorName: 'Selamawit Tadesse (Operations Manager)',
    status: 'Active Disbursed',
    reviewedBy: 'Dawit Bekele (Corporate HR Officer)',
    reviewedDate: '2026-05-12',
    reviewComment: 'Approved as per Group Welfare Loan Article 7. Deductions active in payroll.',
    repaidAmountETB: 14000,
    remainingBalanceETB: 21000,
    repaymentHistory: [
      { date: '2026-06-28', amountETB: 3500, transactionRef: 'PAYROLL-DED-06' },
      { date: '2026-07-28', amountETB: 3500, transactionRef: 'PAYROLL-DED-07' },
      { date: '2026-08-28', amountETB: 3500, transactionRef: 'PAYROLL-DED-08' },
      { date: '2026-09-28', amountETB: 3500, transactionRef: 'PAYROLL-DED-09' }
    ]
  },
  {
    id: 'LOAN-2026-002',
    employeeId: 'GIG-LOG-209',
    employeeName: 'Henok Tefera',
    department: 'Logistics, Fleet & Import-Export',
    loanType: 'Salary Advance',
    amountETB: 15000,
    requestDate: '2026-09-02',
    redepositDatePlan: '2026-11-30', // 3-month redeposit plan
    monthlyDeductionETB: 5000,
    repaymentTenureMonths: 3,
    purpose: 'Inter-regional field transit relocation expense advance.',
    status: 'Active Disbursed',
    reviewedBy: 'Dawit Bekele (Corporate HR Officer)',
    reviewedDate: '2026-09-03',
    reviewComment: 'Standard 3-month salary advance approved with zero interest.',
    repaidAmountETB: 5000,
    remainingBalanceETB: 10000,
    repaymentHistory: [
      { date: '2026-09-28', amountETB: 5000, transactionRef: 'PAYROLL-DED-09' }
    ]
  },
  {
    id: 'LOAN-2026-003',
    employeeId: 'GIG-LOG-488',
    employeeName: 'Almaz Kebede',
    department: 'Logistics, Fleet & Import-Export',
    loanType: 'Housing Assistance',
    amountETB: 25000,
    requestDate: '2026-10-14',
    redepositDatePlan: '2027-04-14', // 6-month redeposit plan
    monthlyDeductionETB: 4166,
    repaymentTenureMonths: 6,
    purpose: 'Annual residential tenancy contract renewal deposit in Kality area.',
    guarantorName: 'Henok Tefera (Head of Logistics)',
    status: 'Pending Manager',
    repaidAmountETB: 0,
    remainingBalanceETB: 25000
  }
];

// ==========================================
// EMPLOYEE DIGITAL CERTIFICATES MOCK DATA
// ==========================================
export const INITIAL_EMPLOYEE_CERTIFICATES: EmployeeDigitalCertificate[] = [
  {
    id: 'CERT-2026-EOM-01',
    certificateNumber: 'GIG-EOM-2026-09-AA',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    position: 'Senior ERP & Full Stack Systems Specialist',
    type: 'Employee of the Month',
    title: 'Employee of the Month — September 2026',
    citation: 'For outstanding dedication, technological problem solving, and zero server downtime during the nationwide corporate ERP and biometric modernization rollout across all sister companies.',
    issueDate: '2026-09-30',
    authorizedSignatoryName: 'Getasew Ayalew',
    authorizedSignatoryTitle: 'Founder & Chief Executive Officer',
    digitalSealSerial: 'GIG-SEAL-GOLD-2026-991',
    verificationHash: '9f83ab2018c187bc94473e0427845f1e8432a188',
    badgeTheme: 'gold'
  },
  {
    id: 'CERT-2026-TRN-02',
    certificateNumber: 'GIG-TRN-2026-04-AA',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    position: 'Senior ERP & Full Stack Systems Specialist',
    type: 'Training Certificate',
    title: 'Certified Enterprise Cyber Defense & Critical Infrastructure Specialist',
    citation: 'Successfully completed 24 hours of advanced practical training in Enterprise Cyber Defense, Zero-Trust Architecture, and Critical Infrastructure Protection.',
    issueDate: '2026-04-20',
    authorizedSignatoryName: 'Dawit Bekele',
    authorizedSignatoryTitle: 'Corporate HR Officer & Management Representative',
    digitalSealSerial: 'GIG-SEAL-BLUE-2026-302',
    verificationHash: '7a12bc9044d019ec88471f0936174a2b9182d334',
    badgeTheme: 'blue'
  },
  {
    id: 'CERT-2025-ACH-03',
    certificateNumber: 'GIG-ACH-2025-11-GAIE',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    position: 'ERP Systems Specialist',
    type: 'Achievement',
    title: 'Excellence in Ethiopian Customs Single Window Automation',
    citation: 'In recognition of exceptional achievement in creating seamless digital synchronization between GAIE Export Cargo manifests and Ethiopian Customs authorities.',
    issueDate: '2025-11-15',
    authorizedSignatoryName: 'Selamawit Tadesse',
    authorizedSignatoryTitle: 'Department Operations Manager',
    digitalSealSerial: 'GIG-SEAL-EMERALD-2025-412',
    verificationHash: '4b39dc1234a980ff65108b9821437c8a0029e111',
    badgeTheme: 'emerald'
  },
  {
    id: 'CERT-2026-APP-04',
    certificateNumber: 'GIG-APP-2026-06-OPS',
    employeeId: 'GIG-EMP-1044',
    employeeName: 'Selamawit Tadesse',
    department: 'Operations & Engineering Management',
    position: 'Department Operations Manager',
    type: 'Appreciation',
    title: 'Certificate of Corporate Leadership Appreciation',
    citation: 'Awarded with deepest corporate appreciation for stellar leadership in managing agro-export oilseed manufacturing and machinery fleet logistics.',
    issueDate: '2026-06-30',
    authorizedSignatoryName: 'Getasew Ayalew',
    authorizedSignatoryTitle: 'Founder & Chief Executive Officer',
    digitalSealSerial: 'GIG-SEAL-PURPLE-2026-014',
    verificationHash: '1c88ef0912ab77cd45209a8712349e5d1120f889',
    badgeTheme: 'purple'
  },
  {
    id: 'CERT-2026-INT-05',
    certificateNumber: 'GIG-INT-2026-08-AAU',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    position: 'Systems Engineering Intern (Alumnus)',
    type: 'Internship Certificate',
    title: 'Graduate Internship Completion Certificate',
    citation: 'Successfully completed the 6-month intensive Software Engineering & Enterprise Network Systems internship program with distinction.',
    issueDate: '2022-08-10',
    authorizedSignatoryName: 'Dawit Bekele',
    authorizedSignatoryTitle: 'Corporate HR Officer',
    digitalSealSerial: 'GIG-SEAL-AMBER-2022-108',
    verificationHash: '5e44ba9081bc22ee78390c1289456f7a8811d222',
    badgeTheme: 'amber'
  }
];

// ==========================================
// REIMBURSEMENT CLAIMS MOCK DATA
// ==========================================
export const INITIAL_REIMBURSEMENT_CLAIMS: ReimbursementClaimItem[] = [
  {
    id: 'REIMB-2026-088',
    claimNumber: 'CLM-IT-2026-088',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    category: 'Tools & Consumables',
    amountETB: 4850,
    spentDate: '2026-10-10',
    submittedDate: '2026-10-12',
    receiptNumber: 'VAT-INV-AA-90812',
    receiptFileName: 'Server_Rack_Cooling_Fans_Receipt.pdf',
    purpose: 'Urgent replacement of server room secondary cooling blowers and thermal sensors during Sunday electrical fluctuation.',
    status: 'Submitted',
    bankAccountRef: 'Commercial Bank of Ethiopia (CBE) · 1000293847561'
  },
  {
    id: 'REIMB-2026-042',
    claimNumber: 'CLM-IT-2026-042',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    category: 'Field Transit Allowance',
    amountETB: 18500,
    spentDate: '2026-08-18',
    submittedDate: '2026-08-20',
    receiptNumber: 'VAT-HAW-2026-4410',
    receiptFileName: 'Hawassa_Field_Mission_Expenses.pdf',
    purpose: 'Field technical mission to Hawassa agro storage depot: Ethernet cabling, CCTV calibration, and 4G failover gateway installation.',
    status: 'Disbursed',
    reviewerName: 'Dawit Bekele (Corporate HR)',
    reviewerComment: 'Fully audited against regional daily per diem guidelines. Disbursed via CBE.',
    disbursedDate: '2026-08-24',
    bankAccountRef: 'Commercial Bank of Ethiopia (CBE) · 1000293847561'
  },
  {
    id: 'REIMB-2026-055',
    claimNumber: 'CLM-HR-2026-055',
    employeeId: 'GIG-HR-0034',
    employeeName: 'Marta Asrat',
    department: 'Regional Human Resources',
    category: 'Transportation & Travel',
    amountETB: 6200,
    spentDate: '2026-10-04',
    submittedDate: '2026-10-05',
    receiptNumber: 'FUEL-SID-2026-88',
    purpose: 'Field transit fuel and vehicle inspection allowance for visiting Yirgalem and Dilla sesame farming clusters.',
    status: 'Approved',
    reviewerName: 'Dawit Bekele (Corporate HR)',
    reviewerComment: 'Approved for disbursement in upcoming mid-month batch.',
    bankAccountRef: 'Dashen Bank · 5009182341'
  }
];

// ==========================================
// COMPANY NEWS & EMPLOYEE INFORMATION REPOSITORY
// Mandate: Insert about news is strictly by IT Manager.
// After published, news is visible to all employees.
// ==========================================
// Ethiopian Business News & Important Business Updates Related to Ethiopia
export const INITIAL_COMPANY_NEWS: CompanyNewsItem[] = [
  {
    id: 'NEWS-2026-ETH-01',
    title: 'National Bank of Ethiopia (NBE) Foreign Exchange & Export Retention Guidelines for 2026',
    headlineSummary: 'Key NBE FX market reforms and export proceeds retention rules shaping Ethiopian agro-processing, import-export, and commercial banking.',
    content: `Important business update for Getasew Investment Group commercial, export, and finance teams operating in Ethiopia:\n\n1. Market-Based FX & Exporter Retention: Under updated National Bank of Ethiopia (NBE) directives, exporters of oilseeds, pulses, and value-added agro-products can retain and utilize foreign currency earnings through authorized commercial banks to finance essential machinery spare parts and raw material imports.\n2. Bank Permit Reconciliation: Export proceeds from Modjo and Djibouti shipments must be reconciled with customs declarations within the 30-day banking window.\n3. Business Impact in Ethiopia: Improved FX liquidity helps Ethiopian manufacturing and trading firms plan capital imports more predictably while rewarding value-added local processing.`,
    newsScope: 'External News',
    category: 'External Industry & Trade News',
    priority: 'Critical Broadcast',
    publishedAt: '2026-10-18',
    authorName: 'Amanuel Demelash',
    authorTitle: 'IT Manager & System Administrator',
    authorRole: 'IT_MANAGER',
    publishedByITManagerOnly: true,
    targetAudience: 'All Employees',
    readCount: 412,
    featured: true,
    tags: ['EthiopiaBusiness', 'NBE', 'ForeignExchange', 'ExportTrade'],
    sourceReference: 'National Bank of Ethiopia (NBE) FX Directive 2026',
    attachments: [
      { name: 'NBE_FX_Export_Retention_Summary_2026.pdf', size: '1.8 MB' }
    ],
    acknowledgedByEmployeeIds: ['GIG-EMP-2089', 'GIG-HR-0082']
  },
  {
    id: 'NEWS-2026-ETH-02',
    title: 'Ethiopian Securities Exchange (ESX) & Private Capital Growth Opportunities in Ethiopia',
    headlineSummary: 'How Ethiopia’s new capital market is opening corporate bond, equity financing, and institutional governance standards for major local enterprises.',
    content: `Major milestone for Ethiopia’s business and financial landscape:\n\nThe Ethiopian Securities Exchange (ESX) and the Ethiopian Capital Market Authority (ECMA) have expanded market onboarding for large Ethiopian conglomerates, commercial banks, and agro-industrial firms.\n\nKey Takeaways for Ethiopian Businesses:\n1. Alternative Long-Term Capital: Growing enterprises can raise local expansion capital beyond short-term bank loans.\n2. Higher Financial Transparency: Audited IFRS reporting and strong corporate governance are now central competitive advantages in Ethiopia’s business sector.\n3. GIG Positioning: Getasew Investment Group continues aligning internal finance and reporting standards to remain investment-ready.`,
    newsScope: 'External News',
    category: 'External Industry & Trade News',
    priority: 'High Importance',
    publishedAt: '2026-10-16',
    authorName: 'Amanuel Demelash',
    authorTitle: 'IT Manager & System Administrator',
    authorRole: 'IT_MANAGER',
    publishedByITManagerOnly: true,
    targetAudience: 'All Employees',
    readCount: 289,
    tags: ['ESX', 'EthiopiaEconomy', 'CapitalMarkets', 'CorporateFinance'],
    sourceReference: 'Ethiopian Capital Market Authority & ESX Bulletin 2026'
  },
  {
    id: 'NEWS-2026-ETH-03',
    title: 'Ethiopian Customs Single Window & Addis–Modjo–Djibouti Logistics Corridor Digitalization',
    headlineSummary: 'Faster digital customs clearance and electronic cargo tracking cut transit delays along Ethiopia’s primary import-export trade route.',
    content: `Trade and logistics brief for Ethiopian importers, exporters, and freight operators:\n\nEthiopian Customs Commission and Modjo Dry Port authorities have expanded the Electronic Single Window (eSW) system, linking Ministry of Agriculture phytosanitary certificates, commercial invoices, and customs declarations into one digital approval flow.\n\nOperational Benefits in Ethiopia:\n• Faster border and dry-port release times for sesame, soybean, and industrial packaging cargo.\n• Reduced container demurrage fees at Djibouti port.\n• GIG Fleet & Export Desk teams are reminded to submit verified packing lists 48 hours before convoy dispatch.`,
    newsScope: 'External News',
    category: 'External Industry & Trade News',
    priority: 'High Importance',
    publishedAt: '2026-10-14',
    authorName: 'Amanuel Demelash',
    authorTitle: 'IT Manager & System Administrator',
    authorRole: 'IT_MANAGER',
    publishedByITManagerOnly: true,
    targetAudience: 'All Employees',
    readCount: 245,
    tags: ['ModjoDryPort', 'EthiopianCustoms', 'LogisticsCorridor', 'Trade'],
    sourceReference: 'Ethiopian Customs Commission · Trade Facilitation Desk',
    attachments: [
      { name: 'Modjo_Single_Window_Checklist_2026.pdf', size: '1.3 MB' }
    ]
  },
  {
    id: 'NEWS-2026-ETH-04',
    title: 'Ministry of Trade & Regional Integration: 2026/27 Ethiopian Oilseed, Pulse & Agro-Export Standards',
    headlineSummary: 'Updated ECX grading, moisture limits, and export contract registration rules for Humera/Wollega sesame, soybeans, and green mung beans.',
    content: `Business regulation update from Ethiopia’s Ministry of Trade & Regional Integration (MoTRI) and Ethiopia Commodity Exchange (ECX):\n\nFor the 2026/27 harvest season, Ethiopian agricultural exporters must meet updated moisture (<6.5%), purity (99%+), and digital contract registration rules before container sealing.\n\nAction for GIG Regional Sourcing (Bahir Dar, Hawassa & Kality): All procurement and quality assurance officers must attach laboratory moisture and grading certificates to every export batch in our system.`,
    newsScope: 'External News',
    category: 'External Industry & Trade News',
    priority: 'General Announcement',
    publishedAt: '2026-10-11',
    authorName: 'Amanuel Demelash',
    authorTitle: 'IT Manager & System Administrator',
    authorRole: 'IT_MANAGER',
    publishedByITManagerOnly: true,
    targetAudience: 'All Employees',
    readCount: 218,
    tags: ['MoTRI', 'ECX', 'SesameExport', 'AgroBusinessEthiopia'],
    sourceReference: 'Ministry of Trade & Regional Integration (MoTRI) Circular'
  },
  {
    id: 'NEWS-2026-ETH-05',
    title: 'Ethiopian Ministry of Revenues: Electronic Tax Invoicing & Commercial Compliance Update',
    headlineSummary: 'Mandatory digital tax receipt integration and monthly VAT/withholding filing schedule for medium and large Ethiopian enterprises.',
    content: `Important compliance news for businesses operating in Ethiopia:\n\nThe Ministry of Revenues has rolled out updated electronic invoicing verification rules for corporate procurement, vendor payments, and payroll withholding tax filings.\n\nKey Reminders for Staff & Finance:\n• Always collect official TIN-verified receipts and electronic cash register vouchers for field expenses and supplier purchases.\n• Verified electronic invoices ensure faster reimbursement processing and full compliance during annual Ethiopian tax audits.`,
    newsScope: 'External News',
    category: 'External Industry & Trade News',
    priority: 'General Announcement',
    publishedAt: '2026-10-07',
    authorName: 'Amanuel Demelash',
    authorTitle: 'IT Manager & System Administrator',
    authorRole: 'IT_MANAGER',
    publishedByITManagerOnly: true,
    targetAudience: 'All Employees',
    readCount: 194,
    tags: ['MinistryOfRevenues', 'TaxCompliance', 'EthiopiaFinance', 'BusinessRules'],
    sourceReference: 'Ethiopian Ministry of Revenues Notice 2026'
  },
  {
    id: 'NEWS-2026-BIZ-06',
    title: 'GIG Bahir Dar 40,000 M² Agro-Industrial & Export Processing Complex Completes Phase 2',
    headlineSummary: 'Major Ethiopian private investment milestone adding 60,000 MT grain silo capacity, automated seed cleaning, and regional commercial jobs.',
    content: `Getasew Investment Group is proud to announce the completion of Phase 2 civil works at our 40,000 M² regional agro-industrial hub in Bahir Dar, Amhara Region.\n\nBusiness & Economic Impact in Ethiopia:\n• Adds 60,000 metric tons of modern grain storage silos and high-capacity sesame/soybean cleaning lines.\n• Strengthens direct market linkages with Ethiopian smallholder cooperatives across the northern corridor.\n• Creates skilled engineering, logistics, and quality assurance roles supporting Ethiopia’s export earnings.`,
    newsScope: 'Internal News',
    category: 'Company Internal News',
    priority: 'High Importance',
    publishedAt: '2026-10-03',
    authorName: 'Amanuel Demelash',
    authorTitle: 'IT Manager & System Administrator',
    authorRole: 'IT_MANAGER',
    publishedByITManagerOnly: true,
    targetAudience: 'All Employees',
    readCount: 334,
    tags: ['GIGInvestment', 'BahirDar', 'EthiopianIndustry', 'ExportGrowth'],
    attachments: [
      { name: 'Bahir_Dar_Industrial_Hub_Phase2_Brief.pdf', size: '2.4 MB' }
    ]
  }
];

// ==========================================
// EMPLOYEE CLEARANCE & FAIR EXIT RECONCILIATION DATA
// ==========================================
export const INITIAL_EMPLOYEE_CLEARANCES: EmployeeClearanceCase[] = [
  {
    id: 'CLR-2026-014',
    employeeId: 'GIG-EMP-5012',
    employeeName: 'Kassahun Bekele',
    department: 'Logistics & Fleet Transport',
    position: 'Heavy Cargo Freight Truck Driver',
    branchLocation: 'Modjo Cargo Depot / Galafi Corridor',
    exitType: 'Contract End',
    lastWorkingDay: '2026-10-31',
    initiatedDate: '2026-10-16',
    initiatedBy: 'Dawit Bekele (Corporate HR)',
    status: 'Employee Reconciliation & Dispute Window',
    creditItems: [
      {
        id: 'CRD-1',
        creditType: 'Final Pay',
        description: 'Pro-rata October 2026 base salary & corridor transit allowance (31 days)',
        amountETB: 25500,
        verifiedBy: 'Alemayehu Kebede (Corporate Finance)'
      },
      {
        id: 'CRD-2',
        creditType: 'Accrued Leave Payout',
        description: '9 unused statutory annual leave days encashed per Labour Proclamation 1156/2019',
        amountETB: 7650,
        verifiedBy: 'Dawit Bekele (Corporate HR)'
      },
      {
        id: 'CRD-3',
        creditType: 'GIG Saving Balance',
        description: 'Accumulated employee cooperative savings + 9.5% accrued yield refund',
        amountETB: 18400,
        verifiedBy: 'GIG Staff Savings Cooperative'
      },
      {
        id: 'CRD-4',
        creditType: 'Bonus / Commission Owed',
        description: 'Q3 zero-accident Djibouti convoy safety incentive bonus',
        amountETB: 4000,
        verifiedBy: 'Henok Tefera (Head of Logistics)'
      }
    ],
    discrepancyItems: [
      {
        id: 'DISC-CLR-01',
        category: 'Company Property Damage/Loss',
        subItem: 'Vehicle & Fleet Tools',
        description: 'Missing hydraulic jack & cracked side mirror housing noted on Sinotruk HOWO A7 (Tag: GIG-TRK-771) during Modjo Yard check-in.',
        documentedEvidenceRef: 'INSP-MOD-2026-884 (Signed Yard Inspection + Photos)',
        evidenceNotes: 'Verified by Modjo Fleet Maintenance Supervisor with arrival photo timestamp and parts replacement quote.',
        hasClearDocumentedLoss: true,
        assessedAmountETB: 6200,
        isMonetaryChargeable: true,
        departmentAssessorName: 'Eng. Solomon Desta',
        departmentAssessorRole: 'Maintenance & Fleet Engineering',
        assessedAt: '2026-10-17 11:20 EAT',
        employeeResponseStatus: 'Agreed & Confirmed',
        employeeRebuttalNote: 'Side mirror was damaged at Galafi border checkpoint; I confirm the replacement quote of ETB 6,200 is fair.',
        employeeEvidenceRef: 'INC-GAL-2026-19'
      },
      {
        id: 'DISC-CLR-02',
        category: 'Financial Issues',
        subItem: 'Unreturned Petty Cash',
        description: 'Unreconciled Djibouti corridor road-toll petty cash advance issued on Oct 04, 2026.',
        documentedEvidenceRef: 'FIN-PCV-2026-419 (Signed Cash Voucher)',
        evidenceNotes: 'Original voucher ETB 3,500 issued; receipts submitted for ETB 2,100; remaining ETB 1,400 unreturned.',
        hasClearDocumentedLoss: true,
        assessedAmountETB: 1400,
        isMonetaryChargeable: true,
        departmentAssessorName: 'Alemayehu Kebede',
        departmentAssessorRole: 'Corporate Finance & Accounts',
        assessedAt: '2026-10-17 14:05 EAT',
        employeeResponseStatus: 'Pending Employee Review'
      },
      {
        id: 'DISC-CLR-03',
        category: 'IT & Security Issues',
        subItem: 'Unreturned Tokens/Keys & Access Reset',
        description: 'GPS Fleet Driver RFID Keyfob & Gate Access Card not returned at initial depot checkout; documented cost to deactivate & reissue fob.',
        documentedEvidenceRef: 'SEC-IT-LOG-2026-512 (RFID Deactivation & Reissue Receipt)',
        evidenceNotes: 'Hardware token serial RFID-MDJ-5012 remains unreturned; vendor replacement & security credential reset cost documented at ETB 850.',
        hasClearDocumentedLoss: true,
        assessedAmountETB: 850,
        isMonetaryChargeable: true,
        departmentAssessorName: 'Amanuel Demelash',
        departmentAssessorRole: 'IT Manager & Security Admin',
        assessedAt: '2026-10-18 09:15 EAT',
        employeeResponseStatus: 'Disputed (Under Fair Review)',
        employeeRebuttalNote: 'I handed the RFID keyfob to night shift dispatcher Kebede at Modjo Gate B on Oct 16. Requesting gate log re-verification before any charge.',
        employeeEvidenceRef: 'GATE-LOG-MDJ-1016'
      },
      {
        id: 'DISC-CLR-04',
        category: 'Operational Handover Issues',
        subItem: 'Unfinished Mandatory Handover (Non-Monetary)',
        description: 'Driver route logbook notes were briefly summarized instead of typed; however, zero client files or cargo inventory are missing.',
        documentedEvidenceRef: 'OPS-HND-2026-091 (Handover Checklist)',
        evidenceNotes: 'Fair Policy Check: No documented financial or inventory loss exists. Marked non-chargeable per policy ("Only charge money if there is a clear, documented loss — not just poor handover").',
        hasClearDocumentedLoss: false,
        assessedAmountETB: 0,
        isMonetaryChargeable: false,
        departmentAssessorName: 'Henok Tefera',
        departmentAssessorRole: 'Head of Logistics & Fleet',
        assessedAt: '2026-10-18 10:30 EAT',
        employeeResponseStatus: 'Resolved / Waived',
        resolutionDecisionNote: 'Route notes completed verbally with incoming driver. Zero monetary deduction permitted without documented inventory loss.'
      }
    ],
    departmentSignOffs: [
      { department: 'Property & Assets', officerName: 'Eng. Solomon Desta', status: 'Hold - Documented Issue', signedAt: '2026-10-17', notes: 'ETB 6,200 mirror & jack settlement agreed by employee.' },
      { department: 'Finance & Payroll', officerName: 'Alemayehu Kebede', status: 'Hold - Documented Issue', signedAt: '2026-10-17', notes: 'Awaiting employee confirmation or receipt for ETB 1,400 petty cash.' },
      { department: 'IT & Security', officerName: 'Amanuel Demelash', status: 'Hold - Documented Issue', signedAt: '2026-10-18', notes: 'Checking Modjo Gate B logbook per employee dispute.' },
      { department: 'Operations & Handover', officerName: 'Henok Tefera', status: 'Cleared', signedAt: '2026-10-18', notes: 'All cargo bills of lading & stock accounted for.' },
      { department: 'Corporate HR', officerName: 'Dawit Bekele', status: 'Pending', notes: 'Awaiting joint fair resolution of disputed RFID token & petty cash.' }
    ],
    employeeCounterSigned: false
  },
  {
    id: 'CLR-2026-009',
    employeeId: 'GIG-EMP-4028',
    employeeName: 'Betelehem Hailu',
    department: 'Capital Projects & Civil Works',
    position: 'Regional Civil Site Coordinator',
    branchLocation: 'Bahir Dar 40,000 M² Complex',
    exitType: 'Inter-Company Transfer',
    lastWorkingDay: '2026-10-15',
    initiatedDate: '2026-10-02',
    initiatedBy: 'Temesgen Worku (Regional HR Bahir Dar)',
    status: 'Cleared & Settled',
    creditItems: [
      {
        id: 'CRD-B1',
        creditType: 'Final Pay',
        description: 'October Phase-1 site coordination salary settlement (15 days)',
        amountETB: 21750,
        verifiedBy: 'Alemayehu Kebede (Corporate Finance)'
      },
      {
        id: 'CRD-B2',
        creditType: 'Bonus / Commission Owed',
        description: 'Phase-2 foundation handover milestone bonus',
        amountETB: 8500,
        verifiedBy: 'Getasew Ayalew (Executive Office)'
      }
    ],
    discrepancyItems: [
      {
        id: 'DISC-B1',
        category: 'Company Property Damage/Loss',
        subItem: 'Laptop & Surveying Laser Level',
        description: 'HP ProBook & Bosch Laser Distometer returned in good condition to Bahir Dar Site Store.',
        documentedEvidenceRef: 'AST-RET-BDR-2026-112',
        evidenceNotes: 'Zero damage confirmed; full custody release signed.',
        hasClearDocumentedLoss: false,
        assessedAmountETB: 0,
        isMonetaryChargeable: false,
        departmentAssessorName: 'Temesgen Worku',
        departmentAssessorRole: 'Regional HR & Site Admin',
        assessedAt: '2026-10-14 15:00 EAT',
        employeeResponseStatus: 'Agreed & Confirmed'
      }
    ],
    departmentSignOffs: [
      { department: 'Property & Assets', officerName: 'Temesgen Worku', status: 'Cleared', signedAt: '2026-10-14', notes: 'All site equipment returned intact.' },
      { department: 'Finance & Payroll', officerName: 'Alemayehu Kebede', status: 'Cleared', signedAt: '2026-10-14', notes: 'Zero outstanding advances or corporate card balances.' },
      { department: 'IT & Security', officerName: 'Amanuel Demelash', status: 'Cleared', signedAt: '2026-10-15', notes: 'VPN token transferred; zero security incidents.' },
      { department: 'Operations & Handover', officerName: 'Eng. Solomon Desta', status: 'Cleared', signedAt: '2026-10-15', notes: 'All CAD blueprints and contractor files handed over.' },
      { department: 'Corporate HR', officerName: 'Dawit Bekele', status: 'Cleared', signedAt: '2026-10-15', notes: 'Final clearance certificate issued.' }
    ],
    employeeCounterSigned: true,
    employeeCounterSignedAt: '2026-10-15 16:40 EAT',
    employeeFinalStatement: 'All items reviewed fairly and reconciled accurately. Thank you.',
    hrFinalApprovedBy: 'Dawit Bekele (Corporate HR Officer)',
    hrFinalApprovedAt: '2026-10-15 17:10 EAT'
  }
];

// ==========================================
// INTERNSHIP OPPORTUNITIES MOCK DATA
// ==========================================
export const INITIAL_INTERNSHIP_OPPORTUNITIES: InternshipOpportunity[] = [
  {
    id: 'INT-2026-01',
    title: 'Enterprise Software & ERP Systems Engineering Internship',
    department: 'Information Technology & Systems',
    sisterCompany: 'Getasew Investment Group Corporate',
    branchLocation: 'Corporate HQ Tower, Addis Ababa',
    durationMonths: 6,
    monthlyStipendETB: 6500,
    slotsAvailable: 3,
    applicantsCount: 42,
    targetUniversities: ['Addis Ababa University (AAU)', 'ASTU', 'AASTU'],
    mentorName: 'Amanuel Demelash (IT Manager)',
    deadline: '2026-11-20',
    status: 'Open for Applications',
    certificateEligible: true,
    description: 'Hands-on training in TypeScript enterprise portals, biometric turnstile telemetry integration, cybersecurity access governance, and ERP database reporting.'
  },
  {
    id: 'INT-2026-02',
    title: 'Agro-Commodity Quality Grading & Laboratory Testing Internship',
    department: 'Commodity Quality & Grading',
    sisterCompany: 'PGM Sustainable Harvest Marketing PLC',
    branchLocation: 'Hawassa Main Staging Yard & Kality Lab',
    durationMonths: 4,
    monthlyStipendETB: 5500,
    slotsAvailable: 4,
    applicantsCount: 29,
    targetUniversities: ['Hawassa University', 'Haramaya University', 'Jimma University'],
    mentorName: 'Marta Asrat & Lab QA Lead',
    deadline: '2026-11-15',
    status: 'Interviewing',
    certificateEligible: true,
    description: 'Practical training in sesame/soybean purity grading, moisture calibration, phytosanitary export documentation, and ISO 9001 quality laboratory protocols.'
  },
  {
    id: 'INT-2026-03',
    title: 'Industrial Civil Works & Agro-Complex Construction Internship',
    department: 'Capital Projects & Civil Works',
    sisterCompany: 'Getasew Ayalew Import and Export',
    branchLocation: 'Bahir Dar 40,000 M² Complex',
    durationMonths: 6,
    monthlyStipendETB: 7000,
    slotsAvailable: 2,
    applicantsCount: 18,
    targetUniversities: ['Bahir Dar University (EiTEX / BiT)', 'University of Gondar'],
    mentorName: 'Eng. Solomon Desta',
    deadline: '2026-11-30',
    status: 'Open for Applications',
    certificateEligible: true,
    description: 'On-site structural supervision, bulk grain silo civil planning, contractor scheduling, and occupational safety auditing.'
  }
];

// ==========================================
// TRAINING REQUEST MANAGEMENT MOCK DATA
// ==========================================
export const INITIAL_TRAINING_REQUESTS: TrainingRequestRecord[] = [
  {
    id: 'TRQ-2026-101',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    courseTitle: 'ISO/IEC 27001 Lead Implementer & Cloud Zero-Trust Security',
    provider: 'Ethiopian ICT & Cyber Security Institute / PECB',
    trainingType: 'External University / Certification',
    requestedHours: 32,
    estimatedCostETB: 28000,
    preferredStartDate: '2026-11-10',
    justification: 'Required to harden GIG biometric attendance gateways, EIMS role-based controls, and multi-branch VPN failover.',
    submittedDate: '2026-10-14',
    status: 'Approved & Scheduled',
    reviewedBy: 'Dawit Bekele (Corporate HR)',
    reviewNotes: 'Approved under IT Manager capacity-building & 100% certification sponsorship tier.'
  },
  {
    id: 'TRQ-2026-102',
    employeeId: 'GIG-EMP-3102',
    employeeName: 'Kalkidan Girma',
    department: 'Commodity Quality & Grading',
    courseTitle: 'Advanced Phytosanitary Export Certification & Moisture Telemetry',
    provider: 'Ethiopian Conformity Assessment Enterprise (ECAE)',
    trainingType: 'Technical Workshop',
    requestedHours: 16,
    estimatedCostETB: 12500,
    preferredStartDate: '2026-11-05',
    justification: 'Aligns Hawassa sesame grading lab with updated 2026 EU/Gulf buyer moisture thresholds.',
    submittedDate: '2026-10-17',
    status: 'Pending HR & IT Approval'
  },
  {
    id: 'TRQ-2026-103',
    employeeId: 'GIG-EMP-6033',
    employeeName: 'Bereket Tulu',
    department: 'Manufacturing & Packaging',
    courseTitle: 'Industrial Lockout/Tagout (LOTO) & Refinery Fire Safety',
    provider: 'GIG Internal Safety & Engineering Academy',
    trainingType: 'Safety & Compliance',
    requestedHours: 12,
    estimatedCostETB: 0,
    preferredStartDate: '2026-10-28',
    justification: 'Scheduled mandatory safety re-certification for Kality Edible Oil packaging operators.',
    submittedDate: '2026-10-18',
    status: 'Pending Supervisor'
  }
];

// ==========================================
// KEY BEHAVIORAL INDICATORS (KBI) FOR KPI + KBI REWARDS
// ==========================================
export const KBI_METRICS: KBIMetric[] = [
  {
    id: 'KBI-01',
    kbiCode: 'KBI-INT-01',
    coreValue: 'Integrity & Confidentiality',
    behavioralIndicator: 'Protects company trade secrets, financial records, and employee privacy with strict adherence to ethical & RBAC standards.',
    weightage: 25,
    selfRating: 4.9,
    managerRating: 4.9,
    evidenceExample: 'Zero unauthorized data exposures; enforced personal owner-only demographic privacy across EIMS.'
  },
  {
    id: 'KBI-02',
    kbiCode: 'KBI-SAF-02',
    coreValue: 'Safety & Operational Discipline',
    behavioralIndicator: 'Complies with PPE mandates, biometric attendance windows, and safety escalation procedures across HQ and plants.',
    weightage: 20,
    selfRating: 4.8,
    managerRating: 4.8,
    evidenceExample: '100% PPE compliance during Kality plant server inspections and zero safety incidents.'
  },
  {
    id: 'KBI-03',
    kbiCode: 'KBI-COL-03',
    coreValue: 'Cross-Company Collaboration',
    behavioralIndicator: 'Actively supports sister companies (GAIE, Weynut, PGM) and regional HR/operations teams to resolve bottlenecks.',
    weightage: 20,
    selfRating: 4.7,
    managerRating: 4.8,
    evidenceExample: 'Coordinated Bahir Dar & Hawassa regional HR digital contract rollouts ahead of schedule.'
  },
  {
    id: 'KBI-04',
    kbiCode: 'KBI-ACC-04',
    coreValue: 'Accountability & Ownership',
    behavioralIndicator: 'Delivers weekly/monthly reports on time, honors asset custody rules, and takes proactive ownership of escalations.',
    weightage: 20,
    selfRating: 4.8,
    managerRating: 4.7,
    evidenceExample: 'All weekly and Q3 reports submitted prior to Friday 5:30 PM cutoff.'
  },
  {
    id: 'KBI-05',
    kbiCode: 'KBI-INN-05',
    coreValue: 'Innovation & Continuous Improvement',
    behavioralIndicator: 'Adopts digital tools, streamlines manual workflows, and shares practical improvements with colleagues.',
    weightage: 15,
    selfRating: 4.9,
    managerRating: 4.9,
    evidenceExample: 'Automated digital certificate generation and exit clearance reconciliation ledger.'
  }
];

// ==========================================
// GIG SAVING COOPERATIVE ACCOUNTS
// ==========================================
export const INITIAL_GIG_SAVING_ACCOUNTS: GIGSavingAccount[] = [
  {
    id: 'SAV-2026-2089',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    monthlySalaryETB: 45000,
    contributionPercent: 12,
    monthlyContributionETB: 5400,
    employerMatchPercent: 3,
    annualInterestRate: 9.5,
    totalBalanceETB: 168450,
    totalEmployeeContributedETB: 124200,
    totalCorporateMatchETB: 31050,
    totalInterestEarnedETB: 13200,
    enrolledSince: '2022-09-01',
    status: 'Active',
    transactions: [
      { id: 'SAV-TX-01', date: '2026-09-28', type: 'Monthly Payroll Contribution', amountETB: 5400, reference: 'PAY-SAV-2026-09', notes: '12% salary contribution' },
      { id: 'SAV-TX-02', date: '2026-09-28', type: 'Corporate Matching Grant', amountETB: 1350, reference: 'GIG-MCH-2026-09', notes: '3% employer match' },
      { id: 'SAV-TX-03', date: '2026-09-30', type: '9.5% Annual Yield Dividend', amountETB: 1280, reference: 'YLD-Q3-2026', notes: 'Quarterly compounded cooperative return' },
      { id: 'SAV-TX-04', date: '2026-08-28', type: 'Monthly Payroll Contribution', amountETB: 5400, reference: 'PAY-SAV-2026-08', notes: '12% salary contribution' },
      { id: 'SAV-TX-05', date: '2026-08-28', type: 'Corporate Matching Grant', amountETB: 1350, reference: 'GIG-MCH-2026-08', notes: '3% employer match' }
    ]
  },
  {
    id: 'SAV-2026-1044',
    employeeId: 'GIG-EMP-1044',
    employeeName: 'Selamawit Tadesse',
    department: 'Operations & Engineering Management',
    monthlySalaryETB: 62000,
    contributionPercent: 15,
    monthlyContributionETB: 9300,
    employerMatchPercent: 3,
    annualInterestRate: 9.5,
    totalBalanceETB: 312800,
    totalEmployeeContributedETB: 235000,
    totalCorporateMatchETB: 47000,
    totalInterestEarnedETB: 30800,
    enrolledSince: '2020-01-15',
    status: 'Active',
    transactions: [
      { id: 'SAV-TX-S1', date: '2026-09-28', type: 'Monthly Payroll Contribution', amountETB: 9300, reference: 'PAY-SAV-2026-09' },
      { id: 'SAV-TX-S2', date: '2026-09-28', type: 'Corporate Matching Grant', amountETB: 1860, reference: 'GIG-MCH-2026-09' }
    ]
  }
];

// ==========================================
// EMPLOYEE SURVEYS & ENGAGEMENT POLLS
// ==========================================
export const INITIAL_EMPLOYEE_SURVEYS: EmployeeSurvey[] = [
  {
    id: 'SRV-2026-01',
    title: 'Q4 2026 Employee Workplace Satisfaction & Welfare Pulse Survey',
    category: 'Benefits & Welfare',
    description: 'Anonymous group-wide pulse survey evaluating medical coverage, commuter shuttle routes, staff loan turnaround, and workplace environment across HQ and regional hubs.',
    publishedAt: '2026-10-10',
    closesAt: '2026-10-31',
    targetAudience: 'All Permanent & Contract Staff',
    anonymous: true,
    status: 'Active',
    totalResponses: 184,
    respondedEmployeeIds: [],
    questions: [
      {
        id: 'Q1',
        prompt: 'How satisfied are you with the expanded GIG Medical Insurance & Emergency Loan facilities?',
        options: [
          { id: 'O1', label: 'Very Satisfied', votes: 98 },
          { id: 'O2', label: 'Satisfied', votes: 61 },
          { id: 'O3', label: 'Neutral — Needs Faster Reimbursement', votes: 19 },
          { id: 'O4', label: 'Dissatisfied', votes: 6 }
        ]
      },
      {
        id: 'Q2',
        prompt: 'Which employee welfare improvement should Corporate HR prioritize for 2027?',
        options: [
          { id: 'O5', label: 'Additional Commuter Shuttle Corridors (CMC / Ayat)', votes: 72 },
          { id: 'O6', label: 'Increased Housing Allowance & Hardship Tiers', votes: 64 },
          { id: 'O7', label: 'Expanded University Tuition Sponsorship Slots', votes: 35 },
          { id: 'O8', label: 'On-site Canteen & Meal Subsidies', votes: 13 }
        ]
      }
    ]
  },
  {
    id: 'SRV-2026-02',
    title: 'EIMS Portal Usability & Digital Training Experience Survey',
    category: 'EIMS & IT Systems',
    description: 'Help the IT Management Directorate evaluate the new self-service portal, biometric attendance transparency, and interactive training academy.',
    publishedAt: '2026-10-14',
    closesAt: '2026-11-10',
    targetAudience: 'All EIMS Users',
    anonymous: false,
    status: 'Active',
    totalResponses: 142,
    respondedEmployeeIds: [],
    questions: [
      {
        id: 'Q3',
        prompt: 'Which EIMS module saves you the most time in your weekly operations?',
        options: [
          { id: 'O9', label: 'Multi-Tier Leave & Digital Contract Signing', votes: 58 },
          { id: 'O10', label: 'Online Training & Instant Digital Certificates', votes: 41 },
          { id: 'O11', label: 'Assigned Assets & Personal Dossier Self-Service', votes: 29 },
          { id: 'O12', label: 'Daily / Weekly Report Submission & Notifications', votes: 14 }
        ]
      }
    ]
  }
];

// ==========================================
// GIG SAVINGS COOPERATIVE APPLICATIONS
// ==========================================
export const INITIAL_GIG_SAVING_APPLICATIONS: GIGSavingApplication[] = [
  {
    id: 'SAV-APP-2026-01',
    employeeId: 'GIG-EMP-2089',
    employeeName: 'Amanuel Demelash',
    department: 'Information Technology & Systems',
    planName: 'Growth Savings Plan (11%-15%)',
    contributionPercent: 14,
    estimatedMonthlyAmountETB: 6300,
    targetGoalETB: 300000,
    beneficiaryName: 'Bethlehem Demelash',
    startMonth: '2026-11',
    submittedDate: '2026-10-18',
    notes: 'Increasing monthly saving rate from 12% to 14% to build a housing down-payment reserve.',
    status: 'Pending HR Approval'
  },
  {
    id: 'SAV-APP-2026-02',
    employeeId: 'GIG-EMP-3102',
    employeeName: 'Kalkidan Girma',
    department: 'Commodity Quality & Grading',
    planName: 'Standard Savings Plan (5%-10%)',
    contributionPercent: 10,
    estimatedMonthlyAmountETB: 3800,
    targetGoalETB: 150000,
    beneficiaryName: 'Yonas Girma',
    startMonth: '2026-11',
    submittedDate: '2026-10-16',
    notes: 'New cooperative enrollment for automatic monthly payroll deduction.',
    status: 'Pending HR Approval'
  },
  {
    id: 'SAV-APP-2026-03',
    employeeId: 'GIG-EMP-1044',
    employeeName: 'Selamawit Tadesse',
    department: 'Operations & Engineering Management',
    planName: 'Future & Housing Goal Plan (16%-20%)',
    contributionPercent: 16,
    estimatedMonthlyAmountETB: 9920,
    targetGoalETB: 400000,
    beneficiaryName: 'Tadesse Alemu',
    startMonth: '2026-10',
    submittedDate: '2026-09-25',
    notes: 'Long-term family housing and education reserve plan.',
    status: 'Approved & Active',
    reviewedBy: 'Dawit Bekele',
    reviewedDate: '2026-09-27'
  }
];



