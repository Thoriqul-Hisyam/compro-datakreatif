export async function POST(request: Request) {
  const webhookUrl = process.env.SHEETS_WEBHOOK_URL;

  if (!webhookUrl) {
    return Response.json(
      { ok: false, error: "SHEETS_WEBHOOK_URL belum diset di environment." },
      { status: 500 }
    );
  }

  const body = await request.json();

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  })
    .formatToParts(new Date())
    .reduce((acc, part) => ({ ...acc, [part.type]: part.value }), {} as Record<string, string>);

  const timestamp = `${parts.day}/${parts.month}/${parts.year} ${parts.hour}:${parts.minute}:${parts.second} WIB`;

  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timestamp,
        nama: body.nama ?? "",
        faskes: body.faskes ?? "",
        whatsapp: body.whatsapp ?? "",
        email: body.email ?? "",
        kebutuhan: body.kebutuhan ?? "",
        source: body.source ?? "",
      }),
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { ok: false, error: "Gagal mengirim data ke Google Sheets." },
      { status: 502 }
    );
  }
}
