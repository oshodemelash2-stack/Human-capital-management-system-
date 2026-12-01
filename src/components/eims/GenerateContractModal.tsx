import React, { useState } from 'react';
import {
  RegionalStaffRecord,
  HRManagerProfile,
  EmploymentContractRecord,
  SignatureAuditRecord
} from '../../types';
import {
  FilePlus,
  X,
  User,
  Building2,
  Calendar,
  CreditCard,
  Shield,
  Sparkles,
  Info
} from 'lucide-react';

interface GenerateContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  staffDatabase: RegionalStaffRecord[];
  currentHRManager: HRManagerProfile;
  onCreateContract: (newContract: EmploymentContractRecord) => void;
}

export const GenerateContractModal: React.FC<GenerateContractModalProps> = ({
  isOpen,
  onClose,
  staffDatabase,
  currentHRManager,
  onCreateContract,
}) => {
  const [selectedStaffId, setSelectedStaffId] = useState<string>(staffDatabase[0]?.id || '');
  const [contractType, setContractType] = useState<'Permanent' | 'Contract'>('Contract');
  const [durationMonths, setDurationMonths] = useState<number>(24);
  const [salaryGrade, setSalaryGrade] = useState<string>('Grade VI');
  const [baseSalary, setBaseSalary] = useState<number>(30000);
  const [transportAllowance, setTransportAllowance] = useState<number>(3000);
  const [housingAllowance, setHousingAllowance] = useState<number>(4000);
  const [specialCovenants, setSpecialCovenants] = useState<string>(
    'Commercial non-disclosure covenant and adherence to Ethiopian Labour Proclamation No. 1156/2019.'
  );

  if (!isOpen) return null;

  const selectedStaff = staffDatabase.find((s) => s.id === selectedStaffId) || staffDatabase[0];

  const handleSelectStaff = (id: string) => {
    setSelectedStaffId(id);
    const staff = staffDatabase.find((s) => s.id === id);
    if (staff) {
      setBaseSalary(staff.baseSalaryETB);
      setSalaryGrade(staff.salaryGrade);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStaff) return;

    const newId = `CNTR-2026-${Math.floor(200 + Math.random() * 800)}`;
    const docRef = `GIG/${selectedStaff.sisterCompany.substring(0, 3).toUpperCase()}/EMP-CNTR/2026/${newId.split('-')[2]}`;
    const today = new Date().toISOString().split('T')[0];

    const expiryDate =
      contractType === 'Contract'
        ? new Date(Date.now() + durationMonths * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        : undefined;

    const initialAudit: SignatureAuditRecord = {
      id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
      contractId: newId,
      action: 'CONTRACT_CREATED',
      actionLabel: `Employment Contract (${contractType}) Formulated`,
      actorName: currentHRManager.fullName,
      actorTitle: currentHRManager.position,
      actorRole: currentHRManager.deskScope,
      branchLocation: currentHRManager.deskScope === 'CORPORATE' ? 'Corporate HQ Addis Ababa' : currentHRManager.regionAssigned,
      timestamp: new Date().toLocaleString('en-US', { timeZone: 'Africa/Addis_Ababa' }) + ' EAT',
      ipAddress: '196.189.44.12 (Internal HR Gateway)',
      deviceFingerprint: `DEV-DESK-${currentHRManager.id}`,
      signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
      certificateHash: `SHA256:${Math.random().toString(16).substring(2)}${Math.random().toString(16).substring(2)}`,
      verificationCode: `GIG-INIT-${newId}`,
      notes: `Contract drafted under ${salaryGrade} standard.`,
    };

    const newContract: EmploymentContractRecord = {
      id: newId,
      employeeId: selectedStaff.id,
      employeeName: selectedStaff.fullName,
      employeePosition: selectedStaff.position,
      department: selectedStaff.department,
      sisterCompany: selectedStaff.sisterCompany,
      branchLocation: selectedStaff.branchLocation,
      region: selectedStaff.region,
      avatarUrl: selectedStaff.avatarUrl,
      contractType,
      durationMonths: contractType === 'Contract' ? durationMonths : undefined,
      startDate: today,
      expiryDate,
      probationPeriodDays: 60,
      probationStatus: 'Under 60-Day Review',
      salaryGrade,
      baseSalaryETB: baseSalary,
      transportAllowanceETB: transportAllowance,
      regionalHardshipETB: selectedStaff.regionalHardshipAllowanceETB,
      housingAllowanceETB: housingAllowance,
      grossSalaryETB: baseSalary + transportAllowance + selectedStaff.regionalHardshipAllowanceETB + housingAllowance,
      governingLaw: 'Ethiopian Labour Proclamation No. 1156/2019',
      signingStatus: currentHRManager.deskScope === 'CORPORATE' ? 'Pending Corporate HR Signature' : 'Pending Regional Endorsement',
      documentRef: docRef,
      specialCovenants,
      digitalSignatures: {},
      officialSealApplied: false,
      auditTrail: [initialAudit],
      lastModified: new Date().toLocaleString('en-US', { timeZone: 'Africa/Addis_Ababa' }) + ' EAT',
    };

    onCreateContract(newContract);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden flex flex-col max-h-[92vh]">
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <FilePlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Draft New Employment Agreement</h2>
              <p className="text-[11px] text-slate-400">Generate legal contract under Labour Proclamation No. 1156/2019</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
          {/* Employee Selector */}
          <div>
            <label className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block mb-1">
              Select Staff Member:
            </label>
            <select
              value={selectedStaffId}
              onChange={(e) => handleSelectStaff(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {staffDatabase.map((staff) => (
                <option key={staff.id} value={staff.id}>
                  {staff.fullName} · {staff.position} ({staff.branchLocation})
                </option>
              ))}
            </select>
          </div>

          {/* Contract Type & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block mb-1">
                Tenure Classification:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setContractType('Contract')}
                  className={`py-2 px-3 rounded-xl border font-bold text-center cursor-pointer ${
                    contractType === 'Contract'
                      ? 'bg-blue-50 border-blue-500 text-blue-900'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Fixed-Term Contract
                </button>
                <button
                  type="button"
                  onClick={() => setContractType('Permanent')}
                  className={`py-2 px-3 rounded-xl border font-bold text-center cursor-pointer ${
                    contractType === 'Permanent'
                      ? 'bg-blue-50 border-blue-500 text-blue-900'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Permanent Indefinite
                </button>
              </div>
            </div>

            {contractType === 'Contract' && (
              <div>
                <label className="font-bold text-slate-800 uppercase tracking-wider text-[11px] block mb-1">
                  Contract Duration (Months):
                </label>
                <select
                  value={durationMonths}
                  onChange={(e) => setDurationMonths(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-800"
                >
                  <option value={6}>6 Months (Fixed Project)</option>
                  <option value={12}>12 Months (1 Year)</option>
                  <option value={24}>24 Months (2 Years - Standard)</option>
                  <option value={36}>36 Months (3 Years)</option>
                </select>
              </div>
            )}
          </div>

          {/* Salary & Allowances */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Salary Grade:</label>
              <input
                type="text"
                value={salaryGrade}
                onChange={(e) => setSalaryGrade(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Base Salary (ETB):</label>
              <input
                type="number"
                value={baseSalary}
                onChange={(e) => setBaseSalary(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Transport Support (ETB):</label>
              <input
                type="number"
                value={transportAllowance}
                onChange={(e) => setTransportAllowance(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl font-mono"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Special Undertakings & Covenants:</label>
            <textarea
              rows={2}
              value={specialCovenants}
              onChange={(e) => setSpecialCovenants(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              Once generated, this contract will be queued in the <strong>Digital Signing Workflow</strong> for Regional HR Endorsement and Corporate HR Director Seal.
            </span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 font-semibold hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <FilePlus className="w-4 h-4" />
              <span>Generate Contract for Signing</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
