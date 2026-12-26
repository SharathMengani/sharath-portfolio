import nodemailer from "nodemailer";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// Kept in memory, so the limit is per server instance and resets on restart.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  for (const [key, times] of hits) {
    if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(key);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const clean = (value: unknown, max: number) =>
  typeof value === "string" && value.length <= max ? value.trim() : "";

export async function POST(req: Request) {
  try {
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error("Missing Gmail credentials in environment variables.");
      return Response.json(
        { error: "Email service is not configured" },
        { status: 500 }
      );
    }
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (isRateLimited(ip)) {
      return Response.json(
        { error: "Too many messages. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const name = clean(body.name, 100).replace(/[\r\n]+/g, " ");
    const email = clean(body.email, 254);
    const message = clean(body.message, 5000);
    const type = clean(body.type, 20);
    const mobile = clean(body.mobile, 20);

    if (!name || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(email) || !message || !type) {
      return Response.json(
        { error: "Missing or invalid fields" },
        { status: 400 }
      );
    }
    const options: Record<string, string> = { "freelance": "Freelance", "full-time": "Full Time", "contract": "Contract" };

    const getSubject = (name: string, type: string) => {
      switch (type) {
        case "freelance":
          return `Freelance Opportunity from ${name}`;
        case "full-time":
          return `Full-Time Hiring Inquiry from ${name}`;
        case "contract":
          return `Contract Opportunity from ${name}`;
        default:
          return `New Message from ${name}`;
      }
    };
    const showMobile = type === "freelance" && mobile?.trim();
    const htmlContent = `
<div style="font-family: Arial, sans-serif; background:#05060a; padding:40px; color:#ffffff;">
  
  <div style="max-width:600px; margin:auto; background:#0b0d14; border:1px solid rgba(255,255,255,0.08); border-radius:16px; overflow:hidden;">

    <!-- HEADER -->
    <div style="padding:24px; background: linear-gradient(135deg,#22d3ee33,#3b82f633); text-align:center;">
      <h1 style="margin:0; font-size:22px; letter-spacing:1px;">
        ${escapeHtml(getSubject(name, type))}
      </h1>
     
    </div>

    <!-- BODY -->
    <div style="padding:30px;">

      <div style="margin-bottom:20px;">
        <p style="margin:0; font-size:13px; opacity:0.6;">Name</p>
        <p style="margin:4px 0 0; font-size:16px; font-weight:600;">${escapeHtml(name)}</p>
      </div>

      <div style="margin-bottom:20px;">
        <p style="margin:0; font-size:13px; opacity:0.6;">Email</p>
        <p style="margin:4px 0 0; font-size:16px; font-weight:600;">${escapeHtml(email)}</p>
      </div>
       ${showMobile
        ? `
      <div style="margin-bottom:20px;">
        <p style="margin:0; font-size:13px; opacity:0.6;">Phone No</p>
        <p style="margin:4px 0 0; font-size:16px; font-weight:600;">${escapeHtml(mobile)}</p>
      </div>
      `
        : ""
      }
      <div style="margin-bottom:20px;">
        <p style="margin:0; font-size:13px; opacity:0.6;">Type</p>
        <p style="margin:4px 0 0; font-size:16px; font-weight:600;">${options[type as string] || "Not specified"}</p>
      </div>

      <div style="margin-bottom:20px;">
        <p style="margin:0; font-size:13px; opacity:0.6;">Message</p>
        <div style="
          margin-top:8px;
          padding:16px;
          background:rgba(255,255,255,0.05);
          border:1px solid rgba(255,255,255,0.08);
          border-radius:12px;
          line-height:1.6;
          font-size:14px;
          white-space:pre-wrap;
        ">
          ${escapeHtml(message)}
        </div>
      </div>

      <!-- CTA -->
      <div style="text-align:center; margin-top:30px;">
        <a href="mailto:${escapeHtml(email)}" 
          style="
            display:inline-block;
            padding:12px 20px;
            border-radius:999px;
            background:linear-gradient(90deg,#22d3ee,#3b82f6);
            color:#000;
            font-weight:600;
            text-decoration:none;
            font-size:14px;
          ">
          Reply to Sender
        </a>
      </div>

    </div>

    <!-- FOOTER -->
    <div style="
      padding:16px;
      text-align:center;
      font-size:12px;
      opacity:0.5;
      border-top:1px solid rgba(255,255,255,0.08);
    ">
      Sent from your Portfolio Contact Form • ${new Date().getFullYear()}
    </div>

  </div>
</div>
`




    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: getSubject(name, type),
      html: htmlContent,
    });

    return Response.json({ success: true });
  } catch {
    return Response.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}


