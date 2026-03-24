/**
 * useDropoffTracker — tiny hook that fires events to the Django analytics server.
 *
 * Usage:
 *   const { trackEnter, trackComplete, trackDrop, trackSkip } = useDropoffTracker(step)
 *
 * Call:
 *   trackEnter()    — when a slide becomes visible
 *   trackComplete() — when the user successfully finishes the step
 *   trackDrop()     — when the user closes / exits mid-step
 *   trackSkip()     — when the user taps "Skip"
 */

import { useRef, useCallback, useEffect } from 'react'

const ANALYTICS_URL = 'http://localhost:8000/api/track/'

// Stable session ID persisted for the browser session
function getSessionId() {
  let id = sessionStorage.getItem('hushh_sid')
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36)
    sessionStorage.setItem('hushh_sid', id)
  }
  return id
}

async function sendEvent(step, event_type, metadata = {}) {
  try {
    await fetch(ANALYTICS_URL, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({
        session_id: getSessionId(),
        step,
        event_type,
        metadata,
      }),
      // Fire-and-forget — don't block UI
      keepalive: true,
    })
  } catch (_) {
    // Analytics should never break the app
  }
}

export function useDropoffTracker(step) {
  const enteredAt  = useRef(null)
  const hasFired   = useRef({ enter: false, exit: false })

  const trackEnter = useCallback(() => {
    if (hasFired.current.enter) return
    hasFired.current.enter = true
    enteredAt.current = Date.now()
    sendEvent(step, 'enter')
  }, [step])

  const trackComplete = useCallback((meta = {}) => {
    if (hasFired.current.exit) return
    hasFired.current.exit = true
    const timeSpent = enteredAt.current ? Math.round((Date.now() - enteredAt.current) / 1000) : null
    sendEvent(step, 'complete', { ...meta, time_spent_s: timeSpent })
  }, [step])

  const trackDrop = useCallback((meta = {}) => {
    if (hasFired.current.exit) return
    hasFired.current.exit = true
    const timeSpent = enteredAt.current ? Math.round((Date.now() - enteredAt.current) / 1000) : null
    sendEvent(step, 'drop', { ...meta, time_spent_s: timeSpent })
  }, [step])

  const trackSkip = useCallback((meta = {}) => {
    if (hasFired.current.exit) return
    hasFired.current.exit = true
    sendEvent(step, 'skip', meta)
  }, [step])

  return { trackEnter, trackComplete, trackDrop, trackSkip }
}
