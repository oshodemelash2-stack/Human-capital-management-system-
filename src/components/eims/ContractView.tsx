import React, { useState } from 'react';
import { CONTRACT_DOCUMENT, INITIAL_EMPLOYMENT_CONTRACTS } from '../../data/mockData';
import { UserProfile, EmploymentContractRecord, SignatureAuditRecord } from '../../types';
import { ContractAuditTrailModal } from './ContractAuditTrailModal';
import {
  FileText,
  Printer,
  Download,
  ShieldCheck,
  CheckCircle2,
  Building2,
  User,
  PenTool,
  Stamp,
  Fingerprint,
  RotateCcw,
  Check,
  Lock,
  Sparkles
} from 'lucide-react';

interface ContractViewProps {
  currentUser: UserProfile;
  contracts?: EmploymentContractRecord[];
  onUpdateContracts?: (contracts: EmploymentContractRecord[]) => void;
}

export const ContractView: React.FC<ContractViewProps> = ({
  currentUser,
  contracts = INITIAL_EMPLOYMENT_CONTRACTS,
  onUpdateContracts,
}) => {
  // Find employee's contract
  const userContract =
    contracts.find((c) => c.employeeId === currentUser.id) ||
    contracts.find((c) => c.id === 'CNTR-2026-088') ||
    contracts[0];

  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [employeeSigningOpen, setEmployeeSigningOpen] = useState(false);
  const [signatureMode, setSignatureMode] = useState<'DRAWN' | 'TYPED'>('DRAWN');
  const [typedName, setTypedName] = useState(currentUser.fullName);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [employeeSignedSuccess, setEmployeeSignedSuccess] = useState(
    !!userContract?.digitalSignatures?.employee
  );

  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleConfirmEmployeeSign = () => {
    if (!userContract) return;

    const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Africa/Addis_Ababa' }) + ' EAT';
    const auditRec: SignatureAuditRecord = {
      id: `AUD-EMP-${Math.floor(1000 + Math.random() * 9000)}`,
      contractId: userContract.id,
      action: 'EMPLOYEE_ACKNOWLEDGED',
      actionLabel: 'Employee Digital Review & Counter-Signature Completed',
      actorName: currentUser.fullName,
      actorTitle: `Staff Member (${currentUser.position})`,
      actorRole: 'EMPLOYEE',
      branchLocation: userContract.branchLocation,
      timestamp,
      ipAddress: '196.189.44.55 (Employee Station)',
      deviceFingerprint: `DEV-EMP-${currentUser.id}`,
      signatureMethod: signatureMode === 'DRAWN' ? 'DRAWN_CANVAS' : 'TYPED_FORMAL',
      certificateHash: `SHA256:emp_${Math.random().toString(16).substring(2)}${Math.random().toString(16).substring(2)}`,
      verificationCode: `GIG-EMP-${userContract.id}`,
      notes: 'Employee completed biometric/digital counter-signature.',
    };

    const updated: EmploymentContractRecord = {
      ...userContract,
      digitalSignatures: {
        ...userContract.digitalSignatures,
        employee: {
          signatureType: signatureMode,
          typedSignatureText: typedName,
          signerName: currentUser.fullName,
          signerTitle: currentUser.position,
          signingScope: 'CORPORATE',
          branchLocation: userContract.branchLocation,
          signedAt: timestamp,
          certificateHash: auditRec.certificateHash,
          securityPinUsed: '1109',
        },
      },
      auditTrail: [auditRec, ...userContract.auditTrail],
    };

    if (onUpdateContracts) {
      onUpdateContracts(contracts.map((c) => (c.id === userContract.id ? updated : c)));
    }

    setEmployeeSignedSuccess(true);
    setEmployeeSigningOpen(false);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Banner & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Legal Employment Agreement
            </span>
            <span className="text-xs font-mono text-slate-500">Ref: {userContract.documentRef}</span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{userContract.signingStatus}</span>
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-1">
            CONTRACT OF EMPLOYMENT
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Complete formal structure pursuant to Ethiopian Labour Proclamation No. 1156/2019
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setAuditModalOpen(true)}
            className="px-3 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Fingerprint className="w-3.5 h-3.5 text-slate-500" />
            <span>Audit Trail ({userContract.auditTrail.length})</span>
          </button>

          {!employeeSignedSuccess ? (
            <button
              onClick={() => setEmployeeSigningOpen(true)}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Digitally Counter-Sign</span>
            </button>
          ) : (
            <span className="px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Counter-Signed & Valid</span>
            </span>
          )}

          <button
            onClick={() => window.print()}
            className="px-3 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Contract</span>
          </button>
        </div>
      </div>

      {/* Contract Document Shell */}
      <div className="bg-white border border-slate-300 rounded-2xl p-6 sm:p-12 shadow-sm space-y-8 text-xs text-slate-700 leading-relaxed">
        {/* Document Header */}
        <div className="text-center space-y-2 border-b-2 border-slate-900 pb-6">
          <div className="font-display text-xl font-black text-slate-900 uppercase tracking-wide">
            GETASEW INVESTMENT GROUP (GIG)
          </div>
          <div className="text-xs font-semibold text-slate-600">
            HEADQUARTERS: PO. BOX 1111, ADDIS ABABA, ETHIOPIA
          </div>
          <div className="text-sm font-bold text-blue-900 underline underline-offset-4 pt-1">
            {CONTRACT_DOCUMENT.contractTitle}
          </div>
          <div className="text-[11px] text-slate-500 font-mono">
            REF: {userContract.documentRef} · GOVERNED BY LABOUR PROCLAMATION NO. 1156/2019
          </div>
        </div>

        {/* Preamble / Parties */}
        <div className="space-y-3">
          <p>
            This Contract of Employment is executed between the undersigned parties:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <div>
              <span className="font-bold text-slate-900 block text-xs">THE EMPLOYER:</span>
              <p className="mt-1 font-semibold text-blue-900">{userContract.sisterCompany}</p>
              <p className="text-[11px] text-slate-600">Represented by Corporate HR & Executive Management</p>
              <p className="text-[11px] text-slate-500">Corporate Tower, Bole Sub-City, Addis Ababa, Ethiopia</p>
            </div>
            <div>
              <span className="font-bold text-slate-900 block text-xs">THE EMPLOYEE:</span>
              <p className="mt-1 font-semibold text-blue-900">{currentUser.fullName}</p>
              <p className="text-[11px] text-slate-600">Employee ID: {currentUser.id}</p>
              <p className="text-[11px] text-slate-500">Department: {currentUser.department}</p>
            </div>
          </div>
        </div>

        {/* Article 1: Position and Scope */}
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-sm uppercase">Article 1: Position & Primary Responsibilities</h3>
          <p>
            The Employee is engaged in the position of <strong>{currentUser.position}</strong>. The Employee shall diligently execute all duties associated with this role, including system security, ERP operations across the sister companies, and technical guidance for regional branches.
          </p>
        </div>

        {/* Article 2: Contract Duration & Probation */}
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-sm uppercase">Article 2: Duration & Employment Nature</h3>
          <p>
            This agreement constitutes a <strong>{userContract.contractType} Employment Agreement</strong>. The statutory 60-day probation period is registered as: <strong className="text-blue-900">{userContract.probationStatus}</strong>.
          </p>
        </div>

        {/* Article 3: Compensation & Allowances */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-900 text-sm uppercase">Article 3: Compensation & Allowances</h3>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex justify-between border-b border-slate-200 pb-1.5 font-medium">
              <span>Basic Monthly Salary:</span>
              <span className="font-bold text-slate-900 font-mono">{userContract.baseSalaryETB.toLocaleString()} ETB</span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-1.5 font-medium">
              <span>Transport Allowance:</span>
              <span className="font-bold text-slate-900 font-mono">{userContract.transportAllowanceETB.toLocaleString()} ETB</span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-1.5 font-medium">
              <span>Housing / Responsibility Allowance:</span>
              <span className="font-bold text-slate-900 font-mono">{userContract.housingAllowanceETB.toLocaleString()} ETB</span>
            </div>
            {userContract.regionalHardshipETB > 0 && (
              <div className="flex justify-between border-b border-slate-200 pb-1.5 font-medium">
                <span>Regional Hardship / Field Allowance:</span>
                <span className="font-bold text-slate-900 font-mono">{userContract.regionalHardshipETB.toLocaleString()} ETB</span>
              </div>
            )}
            <div className="flex justify-between border-b border-slate-300 pb-1.5 font-bold text-blue-900 bg-blue-50/50 p-1.5 rounded">
              <span>Gross Monthly Remuneration:</span>
              <span className="font-mono text-sm">{userContract.grossSalaryETB.toLocaleString()} ETB</span>
            </div>
          </div>
        </div>

        {/* Article 4: Leave Entitlements */}
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-sm uppercase">Article 4: Leave Entitlements</h3>
          <ul className="space-y-1 list-disc pl-5">
            <li><strong>Annual Leave:</strong> {CONTRACT_DOCUMENT.leaveEntitlements.annualLeave}.</li>
            <li><strong>Sick Leave:</strong> {CONTRACT_DOCUMENT.leaveEntitlements.sickLeave}.</li>
            <li><strong>Maternity / Paternity:</strong> {CONTRACT_DOCUMENT.leaveEntitlements.maternityPaternity}.</li>
            <li><strong>Mourning / Special Leave:</strong> {CONTRACT_DOCUMENT.leaveEntitlements.mourningLeave}.</li>
          </ul>
        </div>

        {/* Article 5: Rules & Termination */}
        <div className="space-y-2">
          <h3 className="font-bold text-slate-900 text-sm uppercase">Article 5: Rules, Regulations & Termination</h3>
          <p>
            The Employee agrees to comply strictly with the Group Rules & Regulations and Disciplinary Code pursuant to Ethiopian Labour Proclamation No. 1156/2019.
          </p>
        </div>

        {/* Signature & Seal Block */}
        <div className="pt-8 border-t-2 border-slate-300 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Employer / HR Signature */}
          <div className="space-y-4">
            <div className="font-semibold text-slate-900">FOR GETASEW INVESTMENT GROUP:</div>
            {userContract.digitalSignatures.corporateHR ? (
              <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200 space-y-1">
                <span className="font-serif italic text-lg text-blue-950 font-bold block">
                  {userContract.digitalSignatures.corporateHR.typedSignatureText || userContract.digitalSignatures.corporateHR.signerName}
                </span>
                <span className="text-[10px] text-slate-600 block">
                  {userContract.digitalSignatures.corporateHR.signerName} · {userContract.digitalSignatures.corporateHR.signerTitle}
                </span>
                <span className="text-[9px] font-mono text-slate-400 block">
                  Digest: {userContract.digitalSignatures.corporateHR.certificateHash.substring(0, 24)}...
                </span>
                <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Digitally Sealed & Ratified</span>
                </span>
              </div>
            ) : (
              <div className="h-14 flex items-end">
                <span className="font-serif text-lg text-blue-900 italic">Corporate HR Directorate</span>
              </div>
            )}
            <div className="border-t border-slate-400 pt-1 text-slate-600 text-[11px]">
              Authorized Corporate Seal & Executive HR Signature<br />
              Chief Executive Officer / Group HR Directorate
            </div>
          </div>

          {/* Employee Signature */}
          <div className="space-y-4">
            <div className="font-semibold text-slate-900">THE EMPLOYEE:</div>
            {employeeSignedSuccess && userContract.digitalSignatures.employee ? (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="font-serif italic text-lg text-slate-900 font-bold block">
                  {userContract.digitalSignatures.employee.typedSignatureText || currentUser.fullName}
                </span>
                <span className="text-[10px] text-slate-600 block">
                  {currentUser.fullName} (National ID: ET-AA-99201-B)
                </span>
                <span className="text-[9px] font-mono text-slate-400 block">
                  Signed: {userContract.digitalSignatures.employee.signedAt}
                </span>
                <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Employee Counter-Signature Validated</span>
                </span>
              </div>
            ) : (
              <div className="h-14 flex items-end">
                <button
                  onClick={() => setEmployeeSigningOpen(true)}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs flex items-center gap-1 cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>Click to Digitally Counter-Sign</span>
                </button>
              </div>
            )}
            <div className="border-t border-slate-400 pt-1 text-slate-600 text-[11px]">
              Employee Signature & Date<br />
              National ID: ET-AA-99201-B
            </div>
          </div>
        </div>
      </div>

      {/* Employee Digital Counter-Sign Drawer / Modal */}
      {employeeSigningOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <PenTool className="w-5 h-5 text-blue-900" />
                <h3 className="font-bold text-slate-900 text-sm">
                  Employee Digital Counter-Signature
                </h3>
              </div>
              <button
                onClick={() => setEmployeeSigningOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600">
              I, <strong>{currentUser.fullName}</strong>, acknowledge receipt of this employment agreement and accept all terms pursuant to Ethiopian Labour Proclamation No. 1156/2019.
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSignatureMode('DRAWN')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg border cursor-pointer ${
                  signatureMode === 'DRAWN' ? 'bg-blue-50 border-blue-400 text-blue-900' : 'border-slate-200'
                }`}
              >
                Draw Signature
              </button>
              <button
                onClick={() => setSignatureMode('TYPED')}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg border cursor-pointer ${
                  signatureMode === 'TYPED' ? 'bg-blue-50 border-blue-400 text-blue-900' : 'border-slate-200'
                }`}
              >
                Type Name
              </button>
            </div>

            {signatureMode === 'DRAWN' ? (
              <div className="border border-slate-300 rounded-xl bg-slate-50 relative">
                <canvas
                  ref={canvasRef}
                  width={460}
                  height={110}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full h-28 cursor-crosshair touch-none"
                />
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="absolute bottom-1 right-1 text-[10px] text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200 cursor-pointer"
                >
                  Clear
                </button>
              </div>
            ) : (
              <input
                type="text"
                value={typedName}
                onChange={(e) => setTypedName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-serif italic text-lg text-blue-950"
              />
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setEmployeeSigningOpen(false)}
                className="px-3 py-1.5 text-xs border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmEmployeeSign}
                className="px-4 py-2 text-xs bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl cursor-pointer shadow-xs"
              >
                Confirm & Counter-Sign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Audit Trail Modal */}
      {auditModalOpen && (
        <ContractAuditTrailModal
          contract={userContract}
          isOpen={auditModalOpen}
          onClose={() => setAuditModalOpen(false)}
        />
      )}
    </div>
  );
};
