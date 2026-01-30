import { NextRequest, NextResponse } from "next/server";
import { verifyDocument, isValidOpenCertsDocument } from "@/lib/verify";
import type { Network, OpenCertsDocument } from "@/types/opencerts";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { document, network } = body as {
      document: OpenCertsDocument;
      network: Network;
    };

    if (!document) {
      return NextResponse.json(
        { error: "Document is required" },
        { status: 400 }
      );
    }

    if (!isValidOpenCertsDocument(document)) {
      return NextResponse.json(
        { error: "Invalid OpenCerts document format" },
        { status: 400 }
      );
    }

    if (network !== "mainnet" && network !== "sepolia") {
      return NextResponse.json(
        { error: "Invalid network. Must be 'mainnet' or 'sepolia'" },
        { status: 400 }
      );
    }

    const result = await verifyDocument(document, network);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Verification error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "An error occurred during verification",
      },
      { status: 500 }
    );
  }
}
