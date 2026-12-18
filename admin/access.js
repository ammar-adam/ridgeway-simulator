// Only the owner sign-in and an empty frame are public. The private web
// app checks the Google identity on every request. No data is messaged.
'use strict'
;(() => {
  const byId = id => document.getElementById(id)
  const gate = byId('gate'), status = byId('status'), retry = byId('retry')
  const target = 'https://script.google.com/macros/s/AKfycbzqxXsuQomv09x4Lav6jvPmUQUEb9B42-QEyZgrVuapkLqYSX-JqU4RKE4YYu9sjIwD/exec'
  if (window !== window.top || location.origin !== 'https://ridgewaysimulator.xyz') {
    status.textContent = 'Open the admin page directly at ridgewaysimulator.xyz/admin.'
    return
  }
  byId('login').href = target
  byId('actions').hidden = false
  let frame, nonce, peer, timer

  function reset(message) {
    clearTimeout(timer)
    peer = null
    nonce = ''
    frame?.remove()
    frame = null
    gate.hidden = false
    retry.disabled = false
    retry.textContent = 'Try again here'
    document.title = 'Owner sign-in · Ridgeway Simulator'
    status.textContent = message
  }
  function connect() {
    reset('Checking your Google sign-in for this dashboard…')
    retry.textContent = 'Checking…'
    retry.disabled = true
    nonce = Array.from(crypto.getRandomValues(new Uint8Array(20)), n => n.toString(16).padStart(2, '0')).join('')
    frame = document.createElement('iframe')
    frame.title = 'Ridgeway Simulator owner analytics'
    frame.referrerPolicy = 'no-referrer'
    frame.tabIndex = -1
    frame.src = target + '?frame=' + nonce
    document.body.append(frame)
    timer = setTimeout(() => reset('Open the private dashboard in a new tab with the owner account, or retry here if you’re already signed in.'), 11000)
  }
  window.addEventListener('message', event => {
    if (!frame || !nonce || !event.source || event.source === window || event.data?.nonce !== nonce) return
    if (!/^https:\/\/(?:[a-z0-9-]+[.-])?script\.googleusercontent\.com$/.test(event.origin)) return
    // Google wraps our HTML in an inner frame. Accept just descendants
    // of this specific iframe, even if another app runs on Google's host.
    let source = event.source
    let depth = 0
    try {
      while (source !== frame.contentWindow && source !== window && depth++ < 6) source = source.parent
      if (source !== frame.contentWindow) return
    } catch { return }
    if (event.data.type === 'ridgeway:ready' && (!peer || event.source === peer)) {
      peer = event.source
      peer.postMessage({type:'ridgeway:grant', nonce}, event.origin)
    } else if (event.data.type === 'ridgeway:open' && event.source === peer) {
      clearTimeout(timer)
      frame.removeAttribute('tabindex')
      frame.className = 'ready'
      gate.hidden = true
      document.title = 'Analytics · Ridgeway Simulator'
    } else if (event.data.type === 'ridgeway:lock' && event.source === peer) {
      reset('Dashboard closed. Your Google account is still signed in on this browser.')
      retry.textContent = 'Reopen here'
      retry.focus()
    }
  })
  retry.addEventListener('click', connect)
  window.addEventListener('pagehide', () => reset('Reopen the dashboard with your Google account.'))
  connect()
})()
