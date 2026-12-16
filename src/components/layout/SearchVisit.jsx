'use client'

import { useEffect } from 'react'
import { rememberSearchVisit } from '@/lib/search-visit'

export default function SearchVisit() {
  useEffect(() => { rememberSearchVisit() }, [])
  return null
}
