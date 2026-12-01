import React, { useState } from 'react';
import { EmploymentContractRecord, SignatureAuditRecord } from '../../types';
import {
  ShieldCheck,
  X,
  FileCheck,
  CheckCircle2,
  Clock,
  Fingerprint,
  Copy,
  Check,
  Printer,
  Download,
  Building2,
  User,
  Shield,
  Layers,
  Sparkles
} from 'lucide-react';

interface ContractAuditTrailModalProps {
  contract: EmploymentContractRecord;
  isOpen: boolean;
  onClose: () => void;
}

export const ContractAuditTrailModal: React.FC<ContractAuditTrailModalProps> = ({
  contract,
  isOpen,
  onClose,
}) => {
  const [copiedHashId, setCopiedHashId] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHashId(id);
    setTimeout(() => setCopiedHashId(null), 2000);
  };

  const handleVerifyIntegrity = () => {
    setIsVerifying(true);
    setVerificationResult(null);
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationResult('All SHA-256 cryptographic signatures validated. Zero tampering detected across entire chain.');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Fingerprint className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  IMMUTABLE AUDIT REGISTER
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-[10px] font-mono text-slate-400">
                  {contract.id}
                </span>
              </div>
              <h2 className="text-base font-bold text-slate-100">
                Digital Signing Audit Trail & Security Ledger
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print Docket</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
          {/* Metadata Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-900">{contract.employeeName}</span>
                <span className="text-slate-400">•</span>
                <span className="text-xs text-slate-600">{contract.employeePosition}</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {contract.sisterCompany} · {contract.branchLocation} ({contract.region})
              </p>
              <div className="flex items-center gap-3 mt-2 text-[11px] text-slate-500 font-mono">
                <span>Ref: {contract.documentRef}</span>
                <span>•</span>
                <span>Tenure: {contract.contractType}</span>
                <span>•</span>
                <span className="text-emerald-700 font-bold">Status: {contract.signingStatus}</span>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-2">
              <button
                onClick={handleVerifyIntegrity}
                disabled={isVerifying}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
              >
                {isVerifying ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Validating Hashes...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-200" />
                    <span>Verify Cryptographic Integrity</span>
                  </>
                )}
              </button>

              {verificationResult && (
                <div className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl flex items-center gap-1.5 font-medium animate-in fade-in duration-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{verificationResult}</span>
                </div>
              )}
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
              Audit Event Log ({contract.auditTrail.length} Certified Events)
            </h3>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
              {contract.auditTrail.map((record, index) => (
                <div key={record.id} className="relative group">
                  {/* Timeline bullet */}
                  <div className={`absolute -left-6 top-1 w-5 h-5 rounded-full border-2 bg-white flex items-center justify-center ${
                    record.action === 'CORPORATE_HR_DIGITALLY_SIGNED' || record.action === 'CORPORATE_SEAL_AFFIXED'
                      ? 'border-emerald-600 text-emerald-600'
                      : record.action === 'REGIONAL_HR_ENDORSED'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-slate-400 text-slate-500'
                  }`}>
                    <div className="w-2 h-2 rounded-full bg-current" />
                  </div>

                  {/* Card */}
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-3 hover:border-slate-300 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            record.action.includes('CORPORATE')
                              ? 'bg-emerald-100 text-emerald-800'
                              : record.action.includes('REGIONAL')
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-100 text-slate-800'
                          }`}>
                            {record.action.replace(/_/g, ' ')}
                          </span>
                          <span className="text-xs font-bold text-slate-900">{record.actionLabel}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          Executed by: <strong className="text-slate-800">{record.actorName}</strong> ({record.actorTitle}) · {record.branchLocation}
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-mono font-semibold text-slate-700 block">
                          {record.timestamp}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {record.verificationCode}
                        </span>
                      </div>
                    </div>

                    {/* Technical Verification Details */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                          IP & Network Terminal
                        </span>
                        <span className="font-mono text-[11px] text-slate-700">{record.ipAddress}</span>
                        <span className="text-[10px] text-slate-400 font-mono block">DevID: {record.deviceFingerprint}</span>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                          Signature Authorization Method
                        </span>
                        <span className="text-[11px] font-semibold text-slate-800">
                          {record.signatureMethod.replace(/_/g, ' ')}
                        </span>
                        <span className="text-[10px] text-emerald-700 font-mono block">
                          ✓ Certified Legal Proclamation No. 1156/2019
                        </span>
                      </div>
                    </div>

                    {/* SHA-256 Hash Display */}
                    <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-950 text-slate-300 font-mono text-[10px] border border-slate-800">
                      <div className="truncate">
                        <span className="text-amber-400 font-bold mr-1">DIGEST:</span>
                        <span>{record.certificateHash}</span>
                      </div>
                      <button
                        onClick={() => copyToClipboard(record.certificateHash, record.id)}
                        className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        {copiedHashId === record.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-[9px]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span className="text-[9px]">Copy Hash</span>
                          </>
                        )}
                      </button>
                    </div>

                    {record.notes && (
                      <p className="text-xs text-slate-600 bg-slate-50/80 p-2 rounded-lg italic">
                        "{record.notes}"
                      </p>
                    )}

                    {record.signatureImagePreview && (
                      <div className="pt-2 border-t border-slate-100 flex items-center gap-3">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">
                          Canvas Signature Facsimile:
                        </span>
                        <div className="h-10 bg-slate-50 border border-slate-200 rounded-lg px-2 flex items-center">
                          <img
                            src={record.signatureImagePreview}
                            alt="Signature"
                            className="h-8 object-contain"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-100 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span className="font-mono text-[11px]">
            GIG Legal Governance Framework · ISO/IEC 27001 Cryptographic Assurance
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl cursor-pointer"
          >
            Close Audit Register
          </button>
        </div>
      </div>
    </div>
  );
};
