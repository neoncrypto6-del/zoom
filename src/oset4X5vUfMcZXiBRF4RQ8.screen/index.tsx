import React from 'react'
import { Download, CircleAlert, ShieldCheck, Settings, CircleCheck, ArrowLeft } from 'lucide-react'

type Props = Partial<typeof args> & { onBack?: () => void }

const STEPS = [
  { icon: Download, title: 'Locate the downloaded file', body: 'Open your Downloads folder and find Zoom-Update.exe.' },
  { icon: CircleAlert, title: 'Run the installer', body: 'Double-click the file. If Windows Defender SmartScreen shows a warning, click "More info" then "Run anyway".' },
  { icon: ShieldCheck, title: 'Automatic install', body: 'Zoom-Update installs automatically for your user account. No User Account Control prompt is required.' },
  { icon: Settings, title: 'Follow installation wizard', body: 'Accept the license terms, choose installation options, and click Install.' },
  { icon: CircleCheck, title: 'Complete setup', body: 'After installation finishes, click Finish and launch Zoom.' },
]

export default function UpdateInstructions(props: Props) {
  const { fileName, onBack } = { ...args, ...props }
  return (
    <div className="min-h-screen bg-white text-ink">
      <header className="flex h-16 items-center justify-between border-b border-line px-5 sm:px-8">
        <div className="text-xl font-extrabold tracking-tight text-brand">zoom</div>
        <a href="#" className="text-base text-brand hover:underline">Support</a>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
        <button onClick={onBack} className="mb-6 flex items-center gap-2 text-sm text-brand hover:underline">
          <ArrowLeft size={16} /> Back to Join meeting
        </button>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Update instructions</h1>
        <p className="mt-3 text-lg text-muted">Follow these five steps to install the latest Zoom Workplace.</p>
        <ol className="mt-8 flex flex-col gap-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-xl border border-line bg-surface p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-brand">
                <s.icon size={20} />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-brand px-3 py-0.5 text-sm font-semibold text-white">Step {i + 1}</span>
                  <h2 className="text-lg font-semibold">{s.title}</h2>
                </div>
                <p className="mt-2 text-base leading-relaxed text-muted">
                  {i === 0 ? `Open your Downloads folder and find ${fileName}.` : s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </main>
    </div>
  )
}

export const args = {
  fileName: 'Zoom-Update.exe',
}

export const argTypes = {
  fileName: { control: 'text' },
}
