import { NextResponse } from "next/server";
import { getSignedDocument } from "@/lib/services/lender-service";

export async function GET(request: Request, { params }: { params: Promise<{ documentId: string }> }) {
  const { documentId } = await params;
  const token = new URL(request.url).searchParams.get("token");
  const document = getSignedDocument(documentId, token);

  if (!document) {
    return new NextResponse("Document unavailable or token expired.", { status: 404 });
  }

  return new NextResponse(
    `<!DOCTYPE html><html><head><title>${document.title}</title><style>body{font-family:Arial,sans-serif;background:#f8fafc;color:#0f172a;margin:0;padding:40px}article{max-width:720px;margin:0 auto;background:white;padding:40px;border-radius:24px;box-shadow:0 24px 60px rgba(15,23,42,.08)}h1{margin-top:0}p{line-height:1.7}</style></head><body><article><p style="text-transform:uppercase;letter-spacing:.18em;font-size:12px;color:#0369a1">Signed document view</p><h1>${document.title}</h1><p><strong>Category:</strong> ${document.category}</p><p><strong>Access:</strong> ${document.accessLevel}</p><p>${document.body}</p></article></body></html>`,
    {
      headers: {
        "content-type": "text/html; charset=utf-8",
      },
    },
  );
}
