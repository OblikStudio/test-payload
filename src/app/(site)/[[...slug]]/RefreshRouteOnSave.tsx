'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

// Re-fetches the server component whenever the admin panel saves a document
// (including autosave / draft changes), which is what drives live preview.
export function RefreshRouteOnSave() {
  const router = useRouter()

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return
      if (event.data?.type === 'payload-document-event') router.refresh()
    }

    window.addEventListener('message', onMessage)
    // Tell the admin panel the preview iframe is ready to receive events.
    window.parent?.postMessage({ type: 'payload-live-preview', ready: true }, '*')

    return () => window.removeEventListener('message', onMessage)
  }, [router])

  return null
}
