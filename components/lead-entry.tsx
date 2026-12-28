"use client"
import { useEffect } from 'react'
import { entry } from '@/lib/lead-source'

import { sendGTMEvent } from '@next/third-parties/google'

type ContactEvent = 'phone_click' | 'whatsapp_click' | 'calculator_pdf_sent' | 'quote_confirmed'

declare global {
  interface Window {
    trackCompanyContact?: (event: ContactEvent, service?: string) => void
  }
}

export function trackContact(event: ContactEvent, service?: string) {
  try {
    window.trackCompanyContact?.(event, service)
  } catch {
    // GTM can still receive the event if the direct GA4 tag fails.
  }
  try {
    sendGTMEvent({ event, service: service ?? null })
  } catch {
    // Tracking must never block contact or change the form result.
  }
}

function onContactClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return
  const link = event.target.closest('a[href]')
  const href = link?.getAttribute('href')?.trim()
  if (!href) return
  if (/^tel:/i.test(href)) trackContact('phone_click')
  else if (/^(?:whatsapp:|https?:\/\/(?:wa\.me|(?:api\.|web\.)?whatsapp\.com)(?:\/|$))/i.test(href)) {
    trackContact('whatsapp_click')
  }
}

export function LeadEntry() {
  useEffect(() => {
    document.addEventListener('click', onContactClick, true)
    return () => document.removeEventListener('click', onContactClick, true)
  }, [])
  useEffect(() => { entry() }, [])
  return null
}
