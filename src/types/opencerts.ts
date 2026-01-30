export type Network = "mainnet" | "sepolia";

export interface Issuer {
  name: string;
  documentStore?: string;
  identityProof?: {
    type: string;
    location?: string;
  };
}

export interface Recipient {
  name: string;
  email?: string;
}

export interface OpenCertsDocument {
  data: {
    id?: string;
    name?: string;
    description?: string;
    issuedOn?: string;
    issuers?: Issuer[];
    recipient?: Recipient;
    [key: string]: unknown;
  };
  signature?: {
    type: string;
    targetHash: string;
    proof: string[];
    merkleRoot: string;
  };
  [key: string]: unknown;
}

export interface CertificateData {
  id?: string;
  name?: string;
  description?: string;
  issuedOn?: string;
  issuers: Issuer[];
  recipient?: Recipient;
}
