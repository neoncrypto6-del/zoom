import React from 'react'

type Props = Partial<typeof args> & {
  onJoinApp?: () => void
  onJoinBrowser?: () => void
  onDownload?: () => void
}

export default function Landing(props: Props) {
  const { state, meetingId, passcode, onJoinApp, onJoinBrowser, onDownload } = { ...args, ...props }
  const loading = state === 'loading'
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <header className="flex h-16 items-center justify-between border-b border-line px-5 sm:px-8">
        <div className="text-xl font-extrabold tracking-tight text-brand">zoom</div>
        <div className="flex items-center gap-6 text-base text-brand">
          <a href="#" className="hover:underline">Support</a>
          <button className="flex items-center gap-1 hover:underline">
            English
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
          </button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center px-5 pb-10 pt-12 sm:pt-20">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Join meeting</h1>

        <div className="mt-6 flex h-7 items-center gap-3 text-lg text-muted" role="status">
          {loading ? (
            <>
              <span className="h-5 w-5 rounded-full border-2 border-brand border-t-transparent" style={{ animation: 'spin-ring 0.8s linear infinite' }} />
              Launching Zoom Workplace…
            </>
          ) : (
            <>Zoom Workplace didn’t open?</>
          )}
        </div>

        <div className="mt-6 w-full max-w-md rounded-xl border border-line bg-surface px-5 py-4">
          <p className="font-semibold">Meeting ID: {meetingId}</p>
          <p className="mt-1 break-all text-sm text-muted">Passcode: {passcode}</p>
        </div>

        <div className="mt-10 flex w-full flex-col gap-4">
          <button onClick={onJoinApp} className="h-14 rounded-lg bg-brand text-lg font-semibold text-white transition-colors duration-150 hover:bg-brand-dark">
            Join from Zoom Workplace app
          </button>
          <button onClick={onJoinBrowser} className="h-14 rounded-lg border border-line bg-white text-lg font-medium transition-colors duration-150 hover:bg-surface">
            Join from browser
          </button>
        </div>

        <p className="mt-10 text-center text-base text-muted">
          Don't have the Zoom Workplace app installed?{' '}
          <button onClick={onDownload} className="text-brand hover:underline">Download Now</button>
        </p>
        <p className="mt-6 text-center text-base text-muted">
          By joining a meeting, you agree to our <a href="#" className="text-brand hover:underline">Terms of Service</a> and <a href="#" className="text-brand hover:underline">Privacy Statement</a>
        </p>
      </main>

      <footer className="px-5 pb-8 text-center text-sm text-muted">
        <p>© 2026 Zoom Communications, Inc. All rights reserved.</p>
        <nav className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {['Trust Center', 'Acceptable Use Guidelines', 'Legal & Compliance', 'Do Not Sell My Personal Information', 'Cookie Preferences'].map((l) => (
            <a key={l} href="#" className="hover:text-ink">{l}</a>
          ))}
        </nav>
      </footer>
    </div>
  )
}

export const args = {
  state: 'loading',
  meetingId: '845 9615 8568',
  passcode: 'sWbNuGzflMrZTEtH47bOV7FbkwtXlc',
}

export const argTypes = {
  state: { control: 'radio', options: ['loading', 'idle'] },
  meetingId: { control: 'text' },
  passcode: { control: 'text' },
}
