"use client";

import type { CertificateData } from "@/types/opencerts";

interface CertificatePreviewProps {
  data: CertificateData;
}

export default function CertificatePreview({ data }: CertificatePreviewProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Certificate Details
      </h3>

      <div className="space-y-4">
        {data.name && (
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Certificate Name
            </dt>
            <dd className="mt-1 text-gray-900 dark:text-white">{data.name}</dd>
          </div>
        )}

        {data.description && (
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Description
            </dt>
            <dd className="mt-1 text-gray-900 dark:text-white">
              {data.description}
            </dd>
          </div>
        )}

        {data.recipient && (
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Recipient
            </dt>
            <dd className="mt-1 text-gray-900 dark:text-white">
              {data.recipient.name}
              {data.recipient.email && (
                <span className="text-gray-500 dark:text-gray-400">
                  {" "}
                  ({data.recipient.email})
                </span>
              )}
            </dd>
          </div>
        )}

        {data.issuedOn && (
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Issued On
            </dt>
            <dd className="mt-1 text-gray-900 dark:text-white">
              {formatDate(data.issuedOn)}
            </dd>
          </div>
        )}

        {data.issuers && data.issuers.length > 0 && (
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Issuer{data.issuers.length > 1 ? "s" : ""}
            </dt>
            <dd className="mt-1 space-y-2">
              {data.issuers.map((issuer, index) => (
                <div
                  key={index}
                  className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-md"
                >
                  <div className="font-medium text-gray-900 dark:text-white">
                    {issuer.name}
                  </div>
                  {issuer.documentStore && (
                    <div className="text-xs text-gray-500 dark:text-gray-400 font-mono mt-1 break-all">
                      {issuer.documentStore}
                    </div>
                  )}
                  {issuer.identityProof?.location && (
                    <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                      Identity: {issuer.identityProof.location}
                    </div>
                  )}
                </div>
              ))}
            </dd>
          </div>
        )}

        {data.id && (
          <div>
            <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Certificate ID
            </dt>
            <dd className="mt-1 text-gray-900 dark:text-white font-mono text-sm break-all">
              {data.id}
            </dd>
          </div>
        )}
      </div>
    </div>
  );
}
