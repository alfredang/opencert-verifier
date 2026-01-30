"use client";

import type { VerificationResult as VerificationResultType } from "@/lib/verify";

interface VerificationResultProps {
  result: VerificationResultType;
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

interface VerificationItemProps {
  title: string;
  description: string;
  isValid: boolean;
}

function VerificationItem({ title, description, isValid }: VerificationItemProps) {
  return (
    <div
      className={`
        flex items-start gap-3 p-4 rounded-lg border
        ${
          isValid
            ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
            : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
        }
      `}
    >
      <div
        className={`
          flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center
          ${isValid ? "bg-green-500" : "bg-red-500"}
        `}
      >
        {isValid ? (
          <CheckIcon className="w-4 h-4 text-white" />
        ) : (
          <XIcon className="w-4 h-4 text-white" />
        )}
      </div>
      <div>
        <h4
          className={`font-medium ${
            isValid
              ? "text-green-800 dark:text-green-200"
              : "text-red-800 dark:text-red-200"
          }`}
        >
          {title}
        </h4>
        <p
          className={`text-sm ${
            isValid
              ? "text-green-600 dark:text-green-300"
              : "text-red-600 dark:text-red-300"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

export default function VerificationResult({ result }: VerificationResultProps) {
  return (
    <div className="space-y-4">
      {/* Overall Status */}
      <div
        className={`
          p-6 rounded-xl text-center
          ${
            result.isValid
              ? "bg-green-100 dark:bg-green-900/30"
              : "bg-red-100 dark:bg-red-900/30"
          }
        `}
      >
        <div
          className={`
            inline-flex items-center justify-center w-16 h-16 rounded-full mb-4
            ${result.isValid ? "bg-green-500" : "bg-red-500"}
          `}
        >
          {result.isValid ? (
            <CheckIcon className="w-10 h-10 text-white" />
          ) : (
            <XIcon className="w-10 h-10 text-white" />
          )}
        </div>
        <h3
          className={`text-2xl font-bold ${
            result.isValid
              ? "text-green-800 dark:text-green-200"
              : "text-red-800 dark:text-red-200"
          }`}
        >
          {result.isValid ? "Certificate Verified" : "Verification Failed"}
        </h3>
        <p
          className={`mt-1 ${
            result.isValid
              ? "text-green-600 dark:text-green-300"
              : "text-red-600 dark:text-red-300"
          }`}
        >
          {result.isValid
            ? "This certificate is authentic and has not been tampered with."
            : "This certificate could not be verified. See details below."}
        </p>
      </div>

      {/* Individual Checks */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-900 dark:text-white">
          Verification Details
        </h4>

        <VerificationItem
          title="Document Integrity"
          description={
            result.documentIntegrity
              ? "The document has not been tampered with."
              : "The document may have been modified after issuance."
          }
          isValid={result.documentIntegrity}
        />

        <VerificationItem
          title="Issuance Status"
          description={
            result.documentStatus
              ? "The document has been issued on the blockchain and is not revoked."
              : "The document has not been issued or has been revoked."
          }
          isValid={result.documentStatus}
        />

        <VerificationItem
          title="Issuer Identity"
          description={
            result.issuerIdentity
              ? "The issuer's identity has been verified."
              : "The issuer's identity could not be verified."
          }
          isValid={result.issuerIdentity}
        />
      </div>
    </div>
  );
}
