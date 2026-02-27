import { useState } from "react";
import IconButton from "../buttons/IconButton";
import ContainerReveal from "../animations/ContainerReveal";

interface IBankDetails {
  bankName: string;
  accountNumber: string;
  accountName: string;
  logoUrl?: string;
  description?: string;
}

const BankDetailsCard = ({
  bankName,
  accountNumber,
  accountName,
  logoUrl,
  description,
}: IBankDetails) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <ContainerReveal className="flex flex-col gap-6 p-6 border border-gray-200 rounded-3xl bg-white shadow-md shadow-gray-100/50">
      {/* Header with Logo and Bank Name */}
      <div className="flex items-center gap-4">
        {logoUrl ? (
          <img
            src={logoUrl}
            alt={`${bankName} Logo`}
            className="h-10 w-auto object-contain"
          />
        ) : (
          <div className="size-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
            <i className="mgc_bank_line text-main-orange text-xl" />
          </div>
        )}
        <div className="flex items-start justify-between w-full">
          <div className="flex flex-col">
            <h6 className="text-sm font-semibold text-gray-800 line-clamp-1">
              {bankName}
            </h6>
            {description && (
              <p className="text-xs text-gray-500 font-medium tracking-wide mt-1 uppercase text-main-orange">
                {description}
              </p>
            )}
          </div>
          <IconButton
            iconName={
              copiedField === "bank" ? "check_circle_fill" : "copy_2_line"
            }
            className={`mt-[-4px] ${copiedField === "bank" ? "text-green-600 bg-green-50!" : "text-gray-500 hover:text-gray-800 hover:bg-gray-100!"}`}
            onClick={() => handleCopy(bankName, "bank")}
            small
          />
        </div>
      </div>

      {/* Account Number */}
      <div className="flex flex-col gap-1">
        <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
          Account Number
        </span>
        <div className="flex items-center justify-between">
          <p className="text-3xl font-extrabold tracking-widest text-gray-900">
            {accountNumber}
          </p>
          <IconButton
            iconName={copiedField === "number" ? "checks" : "copy_2"}
            className={`shrink-0 ${copiedField === "number" ? "text-green-600 bg-green-50!" : "bg-orange-50! text-main-orange hover:bg-main-orange! hover:text-white"}`}
            onClick={() => handleCopy(accountNumber, "number")}
          />
        </div>
      </div>

      {/* Account Name */}
      <div className="flex flex-col gap-1 mt-2 p-4 bg-gray-50 rounded-2xl border border-gray-100">
        <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
          Account Name
        </span>
        <p className="text-sm font-bold text-gray-800">{accountName}</p>
      </div>
    </ContainerReveal>
  );
};

export default BankDetailsCard;
