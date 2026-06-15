import { Resend } from 'resend'

function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  return new Resend(apiKey)
}

interface EmailPayload {
  from: string
  to: string | string[]
  subject: string
  html: string
  replyTo?: string
}

export async function sendEmail(payload: EmailPayload) {
  try {
    const resend = getResend()
    if (!resend) {
      console.warn('Resend API key not configured. Email not sent.')
      return { success: false, error: 'Email service not configured' }
    }
    const result = await resend.emails.send(payload)
    if (result.error) {
      console.error('Resend error:', result.error)
      return { success: false, error: result.error.message }
    }
    return { success: true, data: result.data }
  } catch (error) {
    console.error('Email send error:', error)
    return { success: false, error: 'Failed to send email' }
  }
}

export function createLeadEmailHtml(data: Record<string, string | undefined>) {
  const rows = [
    ['Name', data.name],
    ['Email', data.email],
    ['Company', data.company],
    ['Industry', data.industry],
    ['Service', data.service],
    ['Budget', data.budget],
    ['Timeline', data.timeline],
    ['Requirements', data.requirements],
    ['Notes', data.notes],
  ].filter(([_, v]) => v)

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family:sans-serif;max-width:600px;margin:0 auto">
  <div style="background:linear-gradient(135deg,#0a0a0a,#1a1a2e);padding:32px;border-radius:12px 12px 0 0">
    <h1 style="color:#fff;margin:0;font-size:24px">New Lead: ${data.name}</h1>
    <p style="color:#94a3b8;margin:8px 0 0">Source: ${data.source}</p>
  </div>
  <div style="background:#fff;padding:32px;border:1px solid #e2e8f0;border-radius:0 0 12px 12px">
    <table style="width:100%;border-collapse:collapse">
      ${rows.map(([label, value]) => `<tr>
        <td style="padding:8px 16px;border-bottom:1px solid #e2e8f0;color:#64748b;font-weight:600;width:140px">${label}</td>
        <td style="padding:8px 16px;border-bottom:1px solid #e2e8f0;color:#0f172a">${value}</td>
      </tr>`).join('')}
    </table>
  </div>
</body>
</html>`
}
