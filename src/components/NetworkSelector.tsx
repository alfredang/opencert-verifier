"use client";

import type { Network } from "@/types/opencerts";

interface NetworkSelectorProps {
  network: Network;
  onChange: (network: Network) => void;
  disabled?: boolean;
}

export default function NetworkSelector({
  network,
  onChange,
  disabled,
}: NetworkSelectorProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
        Network:
      </span>
      <div className="flex rounded-lg bg-gray-100 dark:bg-gray-800 p-1">
        <button
          type="button"
          onClick={() => onChange("mainnet")}
          disabled={disabled}
          className={`
            px-4 py-2 text-sm font-medium rounded-md transition-colors
            ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
            ${
              network === "mainnet"
                ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            }
          `}
        >
          Mainnet
        </button>
        <button
          type="button"
          onClick={() => onChange("sepolia")}
          disabled={disabled}
          className={`
            px-4 py-2 text-sm font-medium rounded-md transition-colors
            ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
            ${
              network === "sepolia"
                ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            }
          `}
        >
          Sepolia
        </button>
      </div>
    </div>
  );
}
