'use client'

import { Analytics as VercelAnalytics } from '@vercel/analytics/next'

export function Analytics() {
  return (
    <VercelAnalytics
      beforeSend={(event) => {
        try {
          const url = new URL(event.url)
          url.search = ''
          url.hash = ''
          return { ...event, url: url.toString() }
        } catch {
          return null
        }
      }}
    />
  )
}
