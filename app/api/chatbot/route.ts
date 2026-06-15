import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { createClient } from '@sanity/client'

function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  return new Resend(apiKey)
}

function getSanityClient() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || !process.env.NEXT_PUBLIC_SANITY_DATASET) return null
  return createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
    apiVersion: '2024-03-01',
    token: process.env.SANITY_API_TOKEN,
    useCdn: false,
  })
}

export async function POST(req: Request) {
  try {
    const data = await req.json()
    const { name, email, company, industry, service, budget, timeline, requirements } = data

    if (!name || !email) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 })
    }

    // Save to Sanity
    const sanityClient = getSanityClient()
    if (sanityClient) {
      try {
        await sanityClient.create({
          _type: 'lead',
          name,
          email,
          company: company || '',
          industry: industry || '',
          service: service || '',
          budget: budget || '',
          timeline: timeline || '',
          requirements: requirements || '',
          source: 'chatbot',
          status: 'new',
          createdAt: new Date().toISOString(),
        })
      } catch (e) {
        console.error('Failed to save lead to Sanity:', e)
      }
    }

    // Send email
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
