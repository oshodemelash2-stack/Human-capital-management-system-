import React, { useState, useRef, useEffect } from 'react';
import {
  EmploymentContractRecord,
  HRManagerProfile,
  SignatureAuditRecord,
  DigitalSignaturePayload
} from '../../types';
import {
  PenTool,
  ShieldCheck,
  CheckCircle2,
  X,
  FileText,
  Lock,
  Stamp,
  RotateCcw,
  Sparkles,
  Info,
  Calendar,
  Building2,
  User,
  Shield,
  Fingerprint,
  KeyRound,
  Check,
  ExternalLink
} from 'lucide-react';

interface DigitalSigningStudioModalProps {
  contract: EmploymentContractRecord;
  currentHRManager: HRManagerProfile;
  isOpen: boolean;
  onClose: () => void;
  onCompleteSigning: (updatedContract: EmploymentContractRecord, auditRecord: SignatureAuditRecord) => void;
}

export const DigitalSigningStudioModal: React.FC<DigitalSigningStudioModalProps> = ({
  contract,
  currentHRManager,
  isOpen,
  onClose,
  onCompleteSigning,
}) => {
  const [signatureMode, setSignatureMode] = useState<'DRAWN' | 'TYPED' | 'STAMP'>('DRAWN');
  const [typedName, setTypedName] = useState(currentHRManager.fullName);
  const [fontFamily, setFontFamily] = useState<'font-serif' | 'font-sans' | 'font-mono'>('font-serif');
  const [penColor, setPenColor] = useState('#1e3a8a'); // Navy Blue
  const [securityPin, setSecurityPin] = useState('2026');
  const [notes, setNotes] = useState('');
  const [legalConsent, setLegalConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeStep, setActiveStep] = useState<'REVIEW' | 'SIGN' | 'CONFIRM'>('SIGN');

  // Canvas Drawing State
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  // Live timestamp in East Africa Time
  const [currentTimestamp, setCurrentTimestamp] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTimestamp(
        now.toLocaleString('en-US', {
          timeZone: 'Africa/Addis_Ababa',
          dateStyle: 'medium',
          timeStyle: 'medium',
        }) + ' EAT'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Initialize Canvas
  useEffect(() => {
    if (signatureMode === 'DRAWN' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = penColor;
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, [signatureMode, penColor]);

  if (!isOpen) return null;

  // Determine which signing action this corresponds to
  const isCorporateDesk = currentHRManager.deskScope === 'CORPORATE';
  const signingActionTitle = isCorporateDesk
    ? 'Corporate HR Executive Digital Approval & Seal'
    : 'Regional HR Statutory Endorsement & Signature';

  // Generate SHA-256 simulation digest hash
  const pseudoSha256 = () => {
    const raw = `${contract.id}-${currentHRManager.id}-${Date.now()}-${securityPin}`;
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      hash = (hash << 5) - hash + raw.charCodeAt(i);
      hash |= 0;
    }
    const hex = Math.abs(hash).toString(16).padStart(8, '0');
    return `SHA256:${hex}e7a89b4f2c0199da284f1837c76319b84a921d706483`;
  };

  // Drawing Canvas Handlers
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

  const handleExecuteSigning = () => {
    if (!legalConsent) return;
    if (securityPin !== '2026' && securityPin.length < 4) return;
    if (signatureMode === 'DRAWN' && !hasDrawn) return;
    if (signatureMode === 'TYPED' && !typedName.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const generatedHash = pseudoSha256();
      const uniqueAuditId = `AUD-${Math.floor(1000 + Math.random() * 9000)}`;
      const verificationSerial = `GIG-${isCorporateDesk ? 'CORP' : 'REG'}-${Math.floor(10000 + Math.random() * 90000)}`;

      let signatureDataUrl: string | undefined = undefined;
      if (signatureMode === 'DRAWN' && canvasRef.current) {
        signatureDataUrl = canvasRef.current.toDataURL('image/png');
      }

      const sigPayload: DigitalSignaturePayload = {
        signatureType: signatureMode,
        signatureDataUrl,
        typedSignatureText: signatureMode === 'TYPED' ? typedName : currentHRManager.fullName,
        fontFamily: signatureMode === 'TYPED' ? fontFamily : undefined,
        signerName: currentHRManager.fullName,
        signerTitle: currentHRManager.position,
        signingScope: currentHRManager.deskScope,
        branchLocation: currentHRManager.deskScope === 'CORPORATE' ? 'Corporate HQ Addis Ababa' : currentHRManager.regionAssigned,
        signedAt: currentTimestamp,
        certificateHash: generatedHash,
        securityPinUsed: securityPin,
      };

      // Determine new signing status
      let newSigningStatus = contract.signingStatus;
      if (isCorporateDesk) {
        newSigningStatus = 'Fully Executed & Sealed';
      } else {
        newSigningStatus = 'Pending Corporate HR Signature';
      }

      // Build Audit Record
      const newAuditRecord: SignatureAuditRecord = {
        id: uniqueAuditId,
        contractId: contract.id,
        action: isCorporateDesk ? 'CORPORATE_HR_DIGITALLY_SIGNED' : 'REGIONAL_HR_ENDORSED',
        actionLabel: isCorporateDesk
          ? 'Corporate HR Executive Digital Approval & Official Seal Affixed'
          : 'Regional HR Statutory Endorsement & Compliance Review Completed',
        actorName: currentHRManager.fullName,
        actorTitle: currentHRManager.position,
        actorRole: currentHRManager.deskScope,
        branchLocation: currentHRManager.deskScope === 'CORPORATE' ? 'Corporate HQ Addis Ababa' : currentHRManager.regionAssigned,
        timestamp: currentTimestamp,
        ipAddress: isCorporateDesk
          ? '196.189.44.12 (Ethio Telecom HQ Dedicated Fiber)'
          : '197.156.92.14 (Regional Hub Gateway)',
        deviceFingerprint: `GIG-HRMS-TERMINAL-${currentHRManager.id.replace('GIG-HR-', '')}`,
        signatureMethod: signatureMode === 'DRAWN' ? 'DRAWN_CANVAS' : signatureMode === 'TYPED' ? 'TYPED_FORMAL' : 'CORPORATE_HR_STAMP',
        certificateHash: generatedHash,
        verificationCode: verificationSerial,
        notes: notes.trim() || (isCorporateDesk ? 'All statutory clauses ratified.' : 'Regional branch verification passed.'),
        signatureImagePreview: signatureDataUrl,
      };

      const updatedSignatures = {
        ...contract.digitalSignatures,
        ...(isCorporateDesk ? { corporateHR: sigPayload } : { regionalHR: sigPayload }),
      };

      const updatedContract: EmploymentContractRecord = {
        ...contract,
        signingStatus: newSigningStatus,
        officialSealApplied: isCorporateDesk ? true : contract.officialSealApplied,
        officialSealSerial: isCorporateDesk ? `GIG-SEAL-${new Date().getFullYear()}-${contract.id}` : contract.officialSealSerial,
        digitalSignatures: updatedSignatures,
        auditTrail: [newAuditRecord, ...contract.auditTrail],
        lastModified: currentTimestamp,
      };

      setIsSubmitting(false);
      onCompleteSigning(updatedContract, newAuditRecord);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-5xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Header Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 font-mono">
                  GIG DIGITAL SIGNATURE STUDIO
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-[10px] font-mono text-emerald-400">
                  Ref: {contract.documentRef}
                </span>
              </div>
              <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                {signingActionTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-[10px] text-slate-400">Authenticating Officer:</span>
              <span className="text-xs font-semibold text-slate-200">{currentHRManager.fullName}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Studio Content Grid */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50/50">
          {/* Left Column: Contract Terms & Scope Summary (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-start gap-3 pb-3 border-b border-slate-100">
                <img
                  src={contract.avatarUrl}
                  alt={contract.employeeName}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{contract.employeeName}</h3>
                  <p className="text-xs text-slate-500">{contract.employeePosition}</p>
                  <span className="text-[10px] font-mono font-semibold text-blue-700">
                    ID: {contract.employeeId} · {contract.department}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Company & Branch</span>
                  <strong className="text-slate-800 text-[11px] block mt-0.5">{contract.sisterCompany}</strong>
                  <span className="text-slate-500 text-[10px]">{contract.branchLocation}</span>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Tenure & Grade</span>
                  <strong className="text-slate-800 text-[11px] block mt-0.5">{contract.contractType}</strong>
                  <span className="text-slate-500 text-[10px]">{contract.salaryGrade}</span>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Monthly Base Remuneration</span>
                  <strong className="text-slate-900 text-[11px] font-mono block mt-0.5">
                    {contract.baseSalaryETB.toLocaleString()} ETB
                  </strong>
                  <span className="text-slate-500 text-[10px]">Gross: {contract.grossSalaryETB.toLocaleString()} ETB</span>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">Statutory Status</span>
                  <strong className="text-blue-700 text-[11px] block mt-0.5">{contract.probationStatus}</strong>
                  <span className="text-slate-500 text-[10px]">Proc. No. 1156/2019</span>
                </div>
              </div>

              {contract.specialCovenants && (
                <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-200/60 text-xs">
                  <span className="text-[10px] font-bold text-amber-900 uppercase flex items-center gap-1 mb-1">
                    <Info className="w-3.5 h-3.5 text-amber-700" />
                    Special Covenants & Undertakings
                  </span>
                  <p className="text-[11px] text-amber-950 leading-relaxed">
                    {contract.specialCovenants}
                  </p>
                </div>
              )}

              {/* Multi-Tier Signing Stepper Preview */}
              <div className="border-t border-slate-100 pt-3 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Multi-Tier Signing Chain
                </span>
                <div className="space-y-2 text-xs">
                  {/* Regional HR */}
                  <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        contract.digitalSignatures.regionalHR
                          ? 'bg-emerald-500 text-white'
                          : !isCorporateDesk
                          ? 'bg-blue-600 text-white animate-pulse'
                          : 'bg-slate-200 text-slate-600'
                      }`}>
                        {contract.digitalSignatures.regionalHR ? '✓' : '1'}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 text-[11px]">Regional HR Endorsement</div>
                        <div className="text-[10px] text-slate-500">
                          {contract.digitalSignatures.regionalHR
                            ? `Signed by ${contract.digitalSignatures.regionalHR.signerName}`
                            : !isCorporateDesk
                            ? `You will sign this step`
                            : 'Pending'}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      contract.digitalSignatures.regionalHR
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {contract.digitalSignatures.regionalHR ? 'Endorsed' : 'Awaiting'}
                    </span>
                  </div>

                  {/* Corporate HR */}
                  <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        contract.digitalSignatures.corporateHR
                          ? 'bg-emerald-500 text-white'
                          : isCorporateDesk
                          ? 'bg-blue-600 text-white animate-pulse'
                          : 'bg-slate-200 text-slate-600'
                      }`}>
                        {contract.digitalSignatures.corporateHR ? '✓' : '2'}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 text-[11px]">Corporate HR Director Approval & Seal</div>
                        <div className="text-[10px] text-slate-500">
                          {contract.digitalSignatures.corporateHR
                            ? `Signed by ${contract.digitalSignatures.corporateHR.signerName}`
                            : isCorporateDesk
                            ? `You will sign this step`
                            : 'Requires Corporate Desk'}
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      contract.digitalSignatures.corporateHR
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-200 text-slate-700'
                    }`}>
                      {contract.digitalSignatures.corporateHR ? 'Ratified & Sealed' : 'Pending'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Signing Pad & Cryptographic Controls (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-5">
              {/* Method Selector Tabs */}
              <div>
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">
                  Choose Digital Signature Method
                </label>
                <div className="grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-2xl border border-slate-200 text-xs">
                  <button
                    type="button"
                    onClick={() => setSignatureMode('DRAWN')}
                    className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      signatureMode === 'DRAWN'
                        ? 'bg-white text-blue-900 shadow-2xs border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Draw Signature</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSignatureMode('TYPED')}
                    className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      signatureMode === 'TYPED'
                        ? 'bg-white text-blue-900 shadow-2xs border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Type Formal Sign</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSignatureMode('STAMP')}
                    className={`py-2 px-3 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      signatureMode === 'STAMP'
                        ? 'bg-white text-blue-900 shadow-2xs border border-slate-200'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Stamp className="w-3.5 h-3.5" />
                    <span>Official HR Seal</span>
                  </button>
                </div>
              </div>

              {/* Interactive Canvas for Drawing */}
              {signatureMode === 'DRAWN' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-medium">Draw your official signature in the box below:</span>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                        <button
                          type="button"
                          onClick={() => setPenColor('#1e3a8a')}
                          className={`w-4 h-4 rounded-full bg-blue-900 cursor-pointer ${
                            penColor === '#1e3a8a' ? 'ring-2 ring-blue-500' : ''
                          }`}
                          title="Navy Blue"
                        />
                        <button
                          type="button"
                          onClick={() => setPenColor('#0f172a')}
                          className={`w-4 h-4 rounded-full bg-slate-900 cursor-pointer ${
                            penColor === '#0f172a' ? 'ring-2 ring-slate-500' : ''
                          }`}
                          title="Deep Black"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={clearCanvas}
                        className="px-2.5 py-1 text-[11px] text-slate-600 hover:text-red-700 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Clear</span>
                      </button>
                    </div>
                  </div>

                  <div className="relative border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50/70 overflow-hidden hover:border-blue-400 transition-colors">
                    <canvas
                      ref={canvasRef}
                      width={520}
                      height={140}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full h-36 cursor-crosshair touch-none"
                    />
                    {!hasDrawn && (
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-slate-400 text-xs italic">
                        Click / tap and drag to draw your digital signature here
                      </div>
                    )}
                    <div className="absolute bottom-2 right-2 text-[9px] font-mono text-slate-400 pointer-events-none">
                      X: SIGNATURE LINE • ETHIOPIAN LABOUR LAW COMPLIANT
                    </div>
                  </div>
                </div>
              )}

              {/* Typed Formal Signature */}
              {signatureMode === 'TYPED' && (
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-600 font-medium block mb-1">
                      Signer Formal Legal Name:
                    </label>
                    <input
                      type="text"
                      value={typedName}
                      onChange={(e) => setTypedName(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Calligraphic Style:</span>
                    <button
                      type="button"
                      onClick={() => setFontFamily('font-serif')}
                      className={`px-3 py-1 text-xs rounded-lg border cursor-pointer ${
                        fontFamily === 'font-serif'
                          ? 'bg-blue-50 border-blue-300 text-blue-900 font-bold'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Executive Serif
                    </button>
                    <button
                      type="button"
                      onClick={() => setFontFamily('font-sans')}
                      className={`px-3 py-1 text-xs rounded-lg border cursor-pointer ${
                        fontFamily === 'font-sans'
                          ? 'bg-blue-50 border-blue-300 text-blue-900 font-bold'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      Modern Corporate
                    </button>
                  </div>

                  {/* Rendered Preview Box */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center min-h-24 flex flex-col items-center justify-center">
                    <span className={`text-2xl text-blue-950 italic ${fontFamily}`}>
                      {typedName || 'Type your name above'}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono mt-1">
                      {currentHRManager.position} · {currentHRManager.deskScope === 'CORPORATE' ? 'Corporate HQ' : currentHRManager.regionAssigned}
                    </span>
                  </div>
                </div>
              )}

              {/* Official HR Seal */}
              {signatureMode === 'STAMP' && (
                <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80 flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full border-4 border-double border-blue-900 p-1 flex items-center justify-center shrink-0 bg-white shadow-2xs">
                    <div className="w-full h-full rounded-full border border-blue-900 flex flex-col items-center justify-center text-center p-1 text-blue-900">
                      <span className="text-[8px] font-black uppercase tracking-tighter">GETASEW GROUP</span>
                      <Stamp className="w-4 h-4 my-0.5 text-blue-900" />
                      <span className="text-[7px] font-bold uppercase">HR SEAL</span>
                    </div>
                  </div>

                  <div className="text-xs space-y-1">
                    <h4 className="font-bold text-slate-900">Official Group HR Digital Stamp</h4>
                    <p className="text-slate-600 text-[11px]">
                      Applies the cryptographically bound Getasew Investment Group corporate seal with serial verification watermark.
                    </p>
                    <span className="text-[10px] font-mono text-blue-700 font-semibold block">
                      Serial: GIG-SEAL-CERT-2026-HQ
                    </span>
                  </div>
                </div>
              )}

              {/* Security, PIN & Audit Ledger Authentication */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    Cryptographic Audit Ledger Verification
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Active Session Verified
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                  <div>
                    <span className="text-slate-500 block">Signer Identity:</span>
                    <strong className="text-slate-800">{currentHRManager.fullName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Desk Scope & Authority:</span>
                    <strong className="text-slate-800">
                      {currentHRManager.deskScope === 'CORPORATE' ? 'Corporate HQ Executive' : `Regional Lead (${currentHRManager.regionAssigned})`}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Timestamp:</span>
                    <span className="font-mono text-slate-700">{currentTimestamp}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Network Gateway IP:</span>
                    <span className="font-mono text-slate-700">196.189.44.12 (Addis / Telecom)</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-4 h-4 text-slate-500" />
                    <label className="font-semibold text-slate-700 text-xs">
                      Security Authorization PIN:
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="password"
                      maxLength={6}
                      value={securityPin}
                      onChange={(e) => setSecurityPin(e.target.value)}
                      placeholder="Enter 4-digit PIN"
                      className="w-28 px-3 py-1.5 bg-white border border-slate-300 rounded-xl font-mono text-center text-xs tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-[10px] text-slate-400 font-mono">(Demo PIN: 2026)</span>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-600 font-medium block mb-1">
                    Approval / Audit Notes (Optional):
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Reviewed against Q3 salary review; statutory probationary targets validated."
                    className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none"
                  />
                </div>
              </div>

              {/* Statutory Legal Consent Checkbox */}
              <label className="flex items-start gap-3 p-3 rounded-2xl bg-blue-50/50 border border-blue-200/60 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={legalConsent}
                  onChange={(e) => setLegalConsent(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-blue-900 focus:ring-blue-500 cursor-pointer"
                />
                <div className="text-[11px] text-slate-700 leading-relaxed">
                  <strong className="text-blue-900">Legal Authorization Affirmation:</strong> I hereby certify that I have verified the terms of this agreement pursuant to Ethiopian Labour Proclamation No. 1156/2019 and GIG Group HR governance rules. I authorize my cryptographic signature to be permanently recorded in the immutable audit ledger.
                </div>
              </label>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!legalConsent || isSubmitting || (signatureMode === 'DRAWN' && !hasDrawn)}
                  onClick={handleExecuteSigning}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md transition-all ${
                    legalConsent && !isSubmitting && (signatureMode !== 'DRAWN' || hasDrawn)
                      ? 'bg-blue-900 hover:bg-blue-800 text-white shadow-blue-900/20'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Hashing & Sealing to Audit Ledger...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Authorize & Seal Digital Signature</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
