import React from 'react';
import { EmploymentContractRecord } from '../../types';
import {
  Printer,
  Download,
  X,
  ShieldCheck,
  Building2,
  Stamp,
  QrCode,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface ContractCertifiedPrintModalProps {
  contract: EmploymentContractRecord;
  isOpen: boolean;
  onClose: () => void;
}

export const ContractCertifiedPrintModal: React.FC<ContractCertifiedPrintModalProps> = ({
  contract,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[95vh]">
        {/* Modal Controls Toolbar */}
        <div className="bg-slate-900 text-white px-6 py-3.5 flex items-center justify-between border-b border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
              CERTIFIED DIGITAL CONTRACT
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-xs text-slate-300 font-mono">{contract.documentRef}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Contract Document */}
        <div className="p-8 sm:p-14 overflow-y-auto space-y-8 text-xs text-slate-800 leading-relaxed font-sans bg-white print:p-0">
          {/* Header */}
          <div className="text-center space-y-1.5 border-b-2 border-slate-900 pb-6">
            <div className="font-display text-xl sm:text-2xl font-black text-slate-950 tracking-wide uppercase">
              GETASEW INVESTMENT GROUP (GIG)
            </div>
            <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              {contract.sisterCompany} · HEADQUARTERS: ADDIS ABABA, ETHIOPIA
            </div>
            <h1 className="text-base sm:text-lg font-bold text-blue-950 underline underline-offset-4 pt-1 font-serif">
              FORMAL CONTRACT OF EMPLOYMENT
            </h1>
            <div className="text-[10px] font-mono text-slate-500">
              DOCUMENT REF: {contract.documentRef} · GOVERNED BY LABOUR PROCLAMATION NO. 1156/2019
            </div>
          </div>

          {/* Legal Preamble */}
          <div className="space-y-3">
            <p className="text-slate-700">
              This Employment Contract is executed pursuant to Ethiopian Labour Proclamation No. 1156/2019, by and between:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <span className="font-bold text-slate-950 uppercase text-[11px] block">THE EMPLOYER:</span>
                <strong className="text-blue-950 block mt-1">{contract.sisterCompany}</strong>
                <p className="text-[11px] text-slate-600">Getasew Investment Group Corporate Tower, Addis Ababa</p>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">Commercial Registration No: AA/99102-19</p>
              </div>

              <div>
                <span className="font-bold text-slate-950 uppercase text-[11px] block">THE EMPLOYEE:</span>
                <strong className="text-blue-950 block mt-1">{contract.employeeName}</strong>
                <p className="text-[11px] text-slate-600">
                  Staff ID: <strong>{contract.employeeId}</strong> · Branch: {contract.branchLocation}
                </p>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">Region: {contract.region}, Ethiopia</p>
              </div>
            </div>
          </div>

          {/* Article 1: Position & Responsibilities */}
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-950 uppercase text-xs">
              Article 1: Position & Scope of Responsibilities
            </h3>
            <p>
              The Employee is engaged to serve in the position of <strong>{contract.employeePosition}</strong> within the <strong>{contract.department}</strong> department. The Employee shall perform all operational, technical, and reporting responsibilities diligent to group standards.
            </p>
          </div>

          {/* Article 2: Nature of Tenure & Statutory Probation */}
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-950 uppercase text-xs">
              Article 2: Employment Duration & Statutory Probation
            </h3>
            <p>
              This agreement is established as a <strong>{contract.contractType} Employment Agreement</strong> effective from <strong>{contract.startDate}</strong> {contract.expiryDate ? `until ${contract.expiryDate}` : 'for an indefinite period'}.
              In accordance with Article 11 of Labour Proclamation No. 1156/2019, statutory probation is subject to a maximum of 60 consecutive days, recorded status: <strong className="text-blue-900">{contract.probationStatus}</strong>.
            </p>
          </div>

          {/* Article 3: Compensation & Allowances */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-950 uppercase text-xs">
              Article 3: Remuneration, Grades & Regional Allowances
            </h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-2.5">Salary Component</th>
                    <th className="p-2.5">Classification / Terms</th>
                    <th className="p-2.5 text-right">Amount (ETB)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-2.5 font-medium">Basic Monthly Salary</td>
                    <td className="p-2.5 text-slate-500">GIG Salary Structure ({contract.salaryGrade})</td>
                    <td className="p-2.5 text-right font-mono font-bold">{contract.baseSalaryETB.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium">Transport Allowance</td>
                    <td className="p-2.5 text-slate-500">Commuter Transport & Logistics Support</td>
                    <td className="p-2.5 text-right font-mono font-bold">{contract.transportAllowanceETB.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium">Regional Hardship / Field Allowance</td>
                    <td className="p-2.5 text-slate-500">Designated {contract.region} Operational Cluster</td>
                    <td className="p-2.5 text-right font-mono font-bold">{contract.regionalHardshipETB.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-medium">Housing & Responsibility Allowance</td>
                    <td className="p-2.5 text-slate-500">Station Allocation</td>
                    <td className="p-2.5 text-right font-mono font-bold">{contract.housingAllowanceETB.toLocaleString()}</td>
                  </tr>
                  <tr className="bg-blue-50/70 font-bold text-blue-950">
                    <td className="p-2.5">Gross Monthly Remuneration</td>
                    <td className="p-2.5 text-blue-900">Total Before Statutory Tax & Pension</td>
                    <td className="p-2.5 text-right font-mono text-sm">{contract.grossSalaryETB.toLocaleString()} ETB</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Article 4: Leave & Benefits */}
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-950 uppercase text-xs">
              Article 4: Statutory Leave Entitlements
            </h3>
            <p>
              Pursuant to Labour Proclamation No. 1156/2019 (Articles 76–86), the Employee is entitled to 16 working days of paid annual leave for the first year, with an additional working day for every two years of additional service, alongside statutory sick leave, maternity/paternity leave, and emergency family leave.
            </p>
          </div>

          {/* Article 5: Special Covenants & Trade Confidentiality */}
          {contract.specialCovenants && (
            <div className="space-y-1.5">
              <h3 className="font-bold text-slate-950 uppercase text-xs">
                Article 5: Confidentiality, Trade Secrets & Non-Disclosure
              </h3>
              <p className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px]">
                {contract.specialCovenants}
              </p>
            </div>
          )}

          {/* Digital Signatures & Seal Block */}
          <div className="pt-6 border-t-2 border-slate-900 space-y-6">
            <div className="text-center font-bold uppercase tracking-wider text-xs text-slate-900">
              CRYPTOGRAPHICALLY VALIDATED DIGITAL SIGNATURES & OFFICIAL CORPORATE SEAL
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Regional HR Signature */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                <div className="text-[10px] font-bold uppercase text-slate-500">
                  REGIONAL HR ENDORSEMENT:
                </div>
                {contract.digitalSignatures.regionalHR ? (
                  <div className="space-y-1.5">
                    <div className="font-serif italic text-base text-blue-950 font-bold">
                      {contract.digitalSignatures.regionalHR.typedSignatureText || contract.digitalSignatures.regionalHR.signerName}
                    </div>
                    <div className="text-[10px] text-slate-600">
                      <strong>{contract.digitalSignatures.regionalHR.signerName}</strong><br />
                      {contract.digitalSignatures.regionalHR.signerTitle}
                    </div>
                    <div className="text-[9px] font-mono text-slate-400">
                      Signed: {contract.digitalSignatures.regionalHR.signedAt}<br />
                      Digest: {contract.digitalSignatures.regionalHR.certificateHash.substring(0, 18)}...
                    </div>
                    <div className="text-[9px] text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Verified Digital Endorsement</span>
                    </div>
                  </div>
                ) : (
                  <div className="py-4 text-center text-slate-400 italic text-[11px]">
                    Pending Regional HR Endorsement
                  </div>
                )}
              </div>

              {/* Corporate HR Executive Signature & Seal */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3 relative overflow-hidden">
                <div className="text-[10px] font-bold uppercase text-slate-500">
                  CORPORATE HR EXECUTIVE APPROVAL:
                </div>
                {contract.digitalSignatures.corporateHR ? (
                  <div className="space-y-1.5">
                    <div className="font-serif italic text-base text-blue-950 font-bold">
                      {contract.digitalSignatures.corporateHR.typedSignatureText || contract.digitalSignatures.corporateHR.signerName}
                    </div>
                    <div className="text-[10px] text-slate-600">
                      <strong>{contract.digitalSignatures.corporateHR.signerName}</strong><br />
                      {contract.digitalSignatures.corporateHR.signerTitle}
                    </div>
                    <div className="text-[9px] font-mono text-slate-400">
                      Signed: {contract.digitalSignatures.corporateHR.signedAt}<br />
                      Digest: {contract.digitalSignatures.corporateHR.certificateHash.substring(0, 18)}...
                    </div>
                    <div className="text-[9px] text-emerald-700 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Corporate HR Sealed & Ratified</span>
                    </div>
                  </div>
                ) : (
                  <div className="py-4 text-center text-slate-400 italic text-[11px]">
                    Pending Corporate HR Signature
                  </div>
                )}

                {contract.officialSealApplied && (
                  <div className="absolute right-2 bottom-2 opacity-15 pointer-events-none">
                    <Stamp className="w-20 h-20 text-blue-900" />
                  </div>
                )}
              </div>

              {/* Employee Signature */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                <div className="text-[10px] font-bold uppercase text-slate-500">
                  EMPLOYEE COUNTER-SIGNATURE:
                </div>
                {contract.digitalSignatures.employee ? (
                  <div className="space-y-1.5">
                    <div className="font-serif italic text-base text-slate-900 font-bold">
                      {contract.digitalSignatures.employee.typedSignatureText || contract.employeeName}
                    </div>
                    <div className="text-[10px] text-slate-600">
                      <strong>{contract.employeeName}</strong><br />
                      Staff ID: {contract.employeeId}
                    </div>
                    <div className="text-[9px] font-mono text-slate-400">
                      Signed: {contract.digitalSignatures.employee.signedAt}<br />
                      Digest: {contract.digitalSignatures.employee.certificateHash.substring(0, 18)}...
                    </div>
                    <div className="text-[9px] text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Employee Acknowledged</span>
                    </div>
                  </div>
                ) : (
                  <div className="py-4 text-center text-slate-400 italic text-[11px]">
                    Pending Employee Counter-Sign
                  </div>
                )}
              </div>
            </div>

            {/* Official Seal Certificate Footer */}
            <div className="p-3 rounded-xl bg-slate-950 text-slate-300 flex items-center justify-between text-[10px] font-mono">
              <div className="flex items-center gap-2">
                <Stamp className="w-4 h-4 text-amber-400" />
                <span>
                  OFFICIAL SEAL SERIAL: <strong>{contract.officialSealSerial || 'GIG-PROVISIONAL-SEAL'}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">CRYPTOGRAPHIC AUDIT SECURED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
