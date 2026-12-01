import React, { useState } from 'react';
import { INITIAL_PAYSLIPS } from '../../data/mockData';
import { PayslipRecord, UserProfile } from '../../types';
import {
  CreditCard,
  Download,
  Printer,
  ShieldCheck,
  Building2,
  Calendar,
  DollarSign,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface PayslipsViewProps {
  currentUser: UserProfile;
}

export const PayslipsView: React.FC<PayslipsViewProps> = ({ currentUser }) => {
  const [payslips] = useState<PayslipRecord[]>(INITIAL_PAYSLIPS);
  const [selectedSlip, setSelectedSlip] = useState<PayslipRecord>(payslips[0]);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const handleDownloadSlip = () => {
    setDownloadNotice(`Official encrypted PDF generated for ${selectedSlip.month}.`);
    setTimeout(() => setDownloadNotice(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Payroll & Remuneration</span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            Salary Statements & Digital Payslips
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Verified monthly remuneration, tax withholdings, and pension contributions (Commercial Bank of Ethiopia)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Statement</span>
          </button>
          <button
            onClick={handleDownloadSlip}
            className="px-4 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {downloadNotice && (
        <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs flex items-center gap-2 border border-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{downloadNotice}</span>
        </div>
      )}

      {/* Selector pills */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        <span className="text-xs font-semibold text-slate-500 mr-2">Select Cycle:</span>
        {payslips.map((slip) => (
          <button
            key={slip.id}
            onClick={() => setSelectedSlip(slip)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
              selectedSlip.id === slip.id
                ? 'bg-blue-900 text-white font-semibold shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {slip.month}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Payslip Document */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6 text-xs text-slate-700">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-slate-900 pb-4">
            <div>
              <div className="font-display font-black text-slate-900 text-lg uppercase tracking-wide">
                GETASEW INVESTMENT GROUP
              </div>
              <div className="text-[11px] text-slate-500">
                P.O. Box 1111, Addis Ababa, Ethiopia · Tax Payer ID: 001928471
              </div>
              <div className="text-sm font-bold text-blue-900 mt-1">
                EMPLOYEE PAYSLIP — {selectedSlip.month.toUpperCase()}
              </div>
            </div>

            <div className="text-right font-mono text-[11px] text-slate-500">
              <div>Ref: {selectedSlip.id}</div>
              <div>Disbursed: {selectedSlip.disbursedDate}</div>
              <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                Processed & Disbursed
              </span>
            </div>
          </div>

          {/* Employee & Bank Info */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 block text-[11px] uppercase tracking-wider font-semibold">Employee</span>
              <span className="font-bold text-slate-900 text-sm mt-0.5 block">{currentUser.fullName}</span>
              <span className="text-slate-600 block">{currentUser.position}</span>
              <span className="text-blue-800 font-mono text-[11px]">{currentUser.id}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[11px] uppercase tracking-wider font-semibold">Bank Destination</span>
              <span className="font-bold text-slate-900 mt-0.5 block">{selectedSlip.bankName}</span>
              <span className="font-mono text-slate-600 block">{selectedSlip.accountNumber}</span>
              <span className="text-slate-500 text-[11px]">Direct EFT Transfer</span>
            </div>
          </div>

          {/* Earnings & Deductions Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Earnings */}
            <div className="space-y-2">
              <div className="font-bold text-slate-900 text-xs uppercase tracking-wider pb-1 border-b border-slate-200 flex justify-between">
                <span>Earnings Description</span>
                <span>Amount (ETB)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span>Basic Salary</span>
                <span className="font-mono-tabular font-medium">{selectedSlip.baseSalaryETB.toLocaleString()} ETB</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span>Transport Allowance</span>
                <span className="font-mono-tabular font-medium">{selectedSlip.transportAllowanceETB.toLocaleString()} ETB</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span>Housing Allowance</span>
                <span className="font-mono-tabular font-medium">{selectedSlip.housingAllowanceETB.toLocaleString()} ETB</span>
              </div>
              {selectedSlip.performanceBonusETB > 0 && (
                <div className="flex justify-between py-1 border-b border-slate-100 text-emerald-800 font-semibold">
                  <span>KPI Performance Bonus</span>
                  <span className="font-mono-tabular">+{selectedSlip.performanceBonusETB.toLocaleString()} ETB</span>
                </div>
              )}
              <div className="flex justify-between pt-2 font-bold text-slate-900 bg-slate-50 p-2 rounded-xl">
                <span>Total Gross Remuneration</span>
                <span className="font-mono-tabular">{selectedSlip.grossPayETB.toLocaleString()} ETB</span>
              </div>
            </div>

            {/* Deductions */}
            <div className="space-y-2">
              <div className="font-bold text-slate-900 text-xs uppercase tracking-wider pb-1 border-b border-slate-200 flex justify-between">
                <span>Statutory Deductions</span>
                <span>Amount (ETB)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span>Employment Income Tax</span>
                <span className="font-mono-tabular text-red-700">-{selectedSlip.incomeTaxETB.toLocaleString()} ETB</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span>Employee Pension (7%)</span>
                <span className="font-mono-tabular text-red-700">-{selectedSlip.employeePensionETB.toLocaleString()} ETB</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 text-slate-500">
                <span>Employer Pension (11% Co.)</span>
                <span className="font-mono-tabular">{selectedSlip.employerPensionETB.toLocaleString()} ETB</span>
              </div>
              <div className="flex justify-between pt-2 font-bold text-slate-900 bg-slate-50 p-2 rounded-xl">
                <span>Total Withholdings</span>
                <span className="font-mono-tabular text-red-700">
                  -{(selectedSlip.incomeTaxETB + selectedSlip.employeePensionETB).toLocaleString()} ETB
                </span>
              </div>
            </div>
          </div>

          {/* NET PAY HIGHLIGHT */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-5 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-blue-200">
                Net Take-Home Remuneration
              </span>
              <div className="text-3xl font-extrabold font-display text-amber-300 font-mono-tabular mt-0.5">
                {selectedSlip.netPayETB.toLocaleString()} ETB
              </div>
            </div>
            <div className="text-right text-[11px] text-blue-200">
              <div>Transferred to CBE Account</div>
              <div className="font-mono text-white font-bold">{selectedSlip.disbursedDate}</div>
            </div>
          </div>
        </div>

        {/* Sidebar Summary & FAQ */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-2xs space-y-3 text-xs">
            <h3 className="font-bold text-slate-900 font-display text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Pension & Tax Compliance</span>
            </h3>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Deductions are calculated in strict compliance with the Ethiopian Ministry of Revenue schedule and Ethiopian Social Security Agency directives:
            </p>
            <ul className="space-y-1.5 text-slate-600 text-[11px]">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                <span>Employee contribution: <strong>7%</strong></span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                <span>Company contribution: <strong>11%</strong> (Total 18%)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                <span>Income tax based on progressive tax brackets</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 text-xs text-slate-600 space-y-2">
            <span className="font-semibold text-slate-800">Payroll Helpdesk:</span>
            <p className="text-[11px]">
              For discrepancies regarding allowances, hardship supplements, or bank account changes, contact Corporate Finance & Accounts at <span className="font-mono text-blue-700">finance@getasewinvestment.com</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
