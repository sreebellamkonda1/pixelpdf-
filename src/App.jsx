import { Analytics } from '@vercel/analytics/react'
import PdfEditor from './components/PdfEditor'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="p-4 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-cyan-400">PixelPDF</h1>
        <p className="text-slate-400">pixelpdf Editor</p>
      </header>

      <PdfEditor />
      <Analytics />
    </div>
  )
}
