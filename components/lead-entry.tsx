"use client"
import { useEffect } from 'react'
import { entry } from '@/lib/lead-source'

export function LeadEntry() {
  useEffect(() => { entry() }, [])
  return null
}
