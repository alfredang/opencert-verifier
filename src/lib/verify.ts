import { verify, isValid } from "@govtechsg/opencerts-verify";
import { getData } from "@govtechsg/open-attestation";
import type { VerificationFragment } from "@govtechsg/oa-verify";
import type {
  Network,
  CertificateData,
  OpenCertsDocument,
} from "@/types/opencerts";

export interface VerificationResult {
  isValid: boolean;
  documentIntegrity: boolean;
  documentStatus: boolean;
  issuerIdentity: boolean;
  fragments: VerificationFragment[];
}

export async function verifyDocument(
  document: OpenCertsDocument,
  network: Network
): Promise<VerificationResult> {
  // verify is a curried function: verify(options)(document)
  const verifier = verify({ network });
  const fragments = await verifier(
    document as unknown as Parameters<typeof verifier>[0]
  );

  return {
    isValid: isValid(fragments),
    documentIntegrity: isValid(fragments, ["DOCUMENT_INTEGRITY"]),
    documentStatus: isValid(fragments, ["DOCUMENT_STATUS"]),
    issuerIdentity: isValid(fragments, ["ISSUER_IDENTITY"]),
    fragments,
  };
}

export function extractCertificateData(
  document: OpenCertsDocument
): CertificateData | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rawData = getData(document as any);
    const data = rawData as unknown as Record<string, unknown>;
    return {
      id: data.id as string | undefined,
      name: data.name as string | undefined,
      description: data.description as string | undefined,
      issuedOn: data.issuedOn as string | undefined,
      issuers: (data.issuers as CertificateData["issuers"]) || [],
      recipient: data.recipient as CertificateData["recipient"],
    };
  } catch {
    // If getData fails, try to extract from document.data directly
    if (document.data) {
      return {
        id: document.data.id as string | undefined,
        name: document.data.name as string | undefined,
        description: document.data.description as string | undefined,
        issuedOn: document.data.issuedOn as string | undefined,
        issuers: (document.data.issuers as CertificateData["issuers"]) || [],
        recipient: document.data.recipient as CertificateData["recipient"],
      };
    }
    return null;
  }
}

export function isValidOpenCertsDocument(document: unknown): boolean {
  if (!document || typeof document !== "object") {
    return false;
  }

  const doc = document as Record<string, unknown>;

  // Check for required fields
  if (!doc.data || typeof doc.data !== "object") {
    return false;
  }

  // Check for signature (wrapped document)
  if (doc.signature && typeof doc.signature === "object") {
    const sig = doc.signature as Record<string, unknown>;
    if (!sig.merkleRoot || !sig.targetHash) {
      return false;
    }
  }

  return true;
}
