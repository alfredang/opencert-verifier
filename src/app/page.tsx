"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import NetworkSelector from "@/components/NetworkSelector";
import VerificationResult from "@/components/VerificationResult";
import CertificatePreview from "@/components/CertificatePreview";
import { extractCertificateData, type VerificationResult as VerificationResultType } from "@/lib/verify";
import type {
  Network,
  OpenCertsDocument,
  CertificateData,
} from "@/types/opencerts";

export default function Home() {
  const [network, setNetwork] = useState<Network>("mainnet");
  const [document, setDocument] = useState<OpenCertsDocument | null>(null);
  const [certificateData, setCertificateData] = useState<CertificateData | null>(
    null
  );
  const [verificationResult, setVerificationResult] =
    useState<VerificationResultType | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (doc: OpenCertsDocument) => {
    setDocument(doc);
    setVerificationResult(null);
    setError(null);

    // Extract certificate data for preview
    const data = extractCertificateData(doc);
    setCertificateData(data);

    // Start verification
    setIsVerifying(true);

    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ document: doc, network }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Verification failed");
      }

      const result = await response.json();
      setVerificationResult(result);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An error occurred during verification"
      );
    } finally {
      setIsVerifying(false);
    }
  };

  const handleNetworkChange = async (newNetwork: Network) => {
    setNetwork(newNetwork);

    // Re-verify if we have a document
    if (document) {
      setIsVerifying(true);
      setVerificationResult(null);
      setError(null);

      try {
        const response = await fetch("/api/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ document, network: newNetwork }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Verification failed");
        }

        const result = await response.json();
        setVerificationResult(result);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "An error occurred during verification"
        );
      } finally {
        setIsVerifying(false);
      }
    }
  };

  const handleReset = () => {
    setDocument(null);
    setCertificateData(null);
    setVerificationResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            OpenCerts Verifier
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Verify the authenticity of OpenCerts documents
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Network Selector */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <NetworkSelector
              network={network}
              onChange={handleNetworkChange}
              disabled={isVerifying}
            />
          </div>

          {/* File Upload */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Upload Certificate
            </h2>
            <FileUpload onFileUpload={handleFileUpload} disabled={isVerifying} />
            {document && (
              <button
                onClick={handleReset}
                className="mt-4 text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Upload a different file
              </button>
            )}
          </div>

          {/* Loading State */}
          {isVerifying && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8 text-center">
              <div className="inline-flex items-center gap-3">
                <svg
                  className="animate-spin h-5 w-5 text-blue-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <span className="text-gray-600 dark:text-gray-300">
                  Verifying certificate on {network}...
                </span>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !isVerifying && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                    Verification Error
                  </h3>
                  <p className="mt-1 text-sm text-red-600 dark:text-red-300">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Certificate Preview */}
          {certificateData && !isVerifying && (
            <CertificatePreview data={certificateData} />
          )}

          {/* Verification Result */}
          {verificationResult && !isVerifying && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
              <VerificationResult result={verificationResult} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-4 py-8 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>
          This verifier uses the official{" "}
          <a
            href="https://www.opencerts.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            OpenCerts
          </a>{" "}
          verification library to check certificate authenticity against the
          Ethereum blockchain.
        </p>
      </footer>
    </div>
  );
}
