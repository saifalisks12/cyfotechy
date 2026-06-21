import { NextResponse } from 'next/server'
import { Resend } from 'resend'

function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  return new Resend(apiKey)
}

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const { name, email, company, industry, service, budget, timeline, requirements } = data

    if (!name || !email) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 })
    }

    const resend = getResend()
    if (resend) {
      const rows = [
        ['Name', name], ['Email', email], ['Company', company],
        ['Industry', industry], ['Service', service],
        ['Budget', budget], ['Timeline', timeline],
        ['Requirements', requirements],
      ].filter(([_, v]) => v)

      const html = `<h2>New Chatbot Lead</h2><table>${rows.map(([l, v]) => `<tr><td><strong>${l}:</strong></td><td>${v}</td></tr>`).join('')}</table>`

      await resend.emails.send({
        from: 'Cyfotechy <onboarding@resend.dev>',
        to: process.env.CONTACT_EMAIL || 'hello@cyfotechy.com',
        replyTo: email,
        subject: `New Lead: ${name} - ${service || 'Chatbot Inquiry'}`,
        html,
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Chatbot API error:', error)
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}
