import { NextRequest, NextResponse } from "next/server";

function buildMinimalPdf(title: string): Buffer {
  const safeTitle = title.replace(/[()\\]/g, "");
  const streamContent = `BT
/F1 16 Tf
50 740 Td
(Dr. Bhimrao Ambedkar University, Agra) Tj
0 -28 Td
/F1 12 Tf
(Department of Education - 4-Year Integrated Teacher Education Programme \\(ITEP\\)) Tj
0 -32 Td
/F1 11 Tf
(Document: ${safeTitle}) Tj
0 -24 Td
(Campus: Paliwal Park & Khandari Campus, Agra - 282004, Uttar Pradesh) Tj
0 -24 Td
(Official Portal Reference Document | NCTE Recognized & NEP 2020 Aligned) Tj
ET`;

  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${Buffer.byteLength(streamContent, "utf8")} >> stream\n${streamContent}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj + "\n";
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return Buffer.from(pdf, "utf8");
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  const cleanName = filename.replace(/[^a-zA-Z0-9._-]/g, "");
  const title = cleanName.replace(/\.pdf$/i, "").replace(/-/g, " ").toUpperCase();
  const pdfBuffer = buildMinimalPdf(title);

  return new NextResponse(new Uint8Array(pdfBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${cleanName}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
