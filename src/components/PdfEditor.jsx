import { useRef, useState } from 'react'
import Toolbar from './Toolbar'
import * as pdfjsLib from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc =
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'

export default function PdfEditor() {
  const canvasRef = useRef(null)
  const textLayerRef = useRef(null)

  const [pdfDoc, setPdfDoc] = useState(null)
  const [pdfFile, setPdfFile] = useState(null)
  const [rotation, setRotation] = useState(0)

  async function renderPDF(file, rotate = rotation) {
    const reader = new FileReader()

    reader.onload = async function () {
      const typedArray = new Uint8Array(this.result)

      const pdf = await pdfjsLib.getDocument(typedArray).promise
      setPdfDoc(pdf)

      const page = await pdf.getPage(1)

      const viewport = page.getViewport({
        scale: 1.5,
        rotation: rotate
      })

      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')

      canvas.width = viewport.width
      canvas.height = viewport.height

      await page.render({
        canvasContext: ctx,
        viewport
      }).promise
    }

    reader.readAsArrayBuffer(file)
  }

  async function handleUpload(e) {
    const file = e.target.files[0]
    if (!file) return

    setPdfFile(file)
    await renderPDF(file)
  }

  async function handleEdit() {
    if (!pdfDoc) return

    textLayerRef.current.innerHTML = ''

    const page = await pdfDoc.getPage(1)
    const textContent = await page.getTextContent()

    textContent.items.forEach((item) => {
      if (!item.str.trim()) return

      const div = document.createElement('div')

      div.contentEditable = true
      div.innerText = item.str

      div.className = 'absolute bg-white text-black border border-cyan-500 rounded px-1'

      div.style.left = `${item.transform[4]}px`
      div.style.top = `${canvasRef.current.height - item.transform[5] - 10}px`
      div.style.zIndex = '20'

      textLayerRef.current.appendChild(div)
    })
  }

  function handleAddText() {
    const div = document.createElement('div')

    div.contentEditable = true
    div.innerText = 'New Text'

    div.className = 'absolute bg-white text-black border-2 border-red-500 rounded px-2 py-1'

    div.style.left = '120px'
    div.style.top = '120px'
    div.style.zIndex = '20'

    textLayerRef.current.appendChild(div)
  }

  async function rotateLeft() {
    if (!pdfFile) return
    const value = rotation - 90 < 0 ? 270 : rotation - 90
    setRotation(value)
    await renderPDF(pdfFile, value)
  }

  async function rotateRight() {
    if (!pdfFile) return
    const value = rotation + 90 >= 360 ? 0 : rotation + 90
    setRotation(value)
    await renderPDF(pdfFile, value)
  }

  function exportPDF() {
    const link = document.createElement('a')
    link.href = canvasRef.current.toDataURL('image/png')
    link.download = 'pixelpdf-export.png'
    link.click()
  }

  return (
    <div>
      <Toolbar
        onUpload={handleUpload}
        onEdit={handleEdit}
        onAddText={handleAddText}
        onRotateLeft={rotateLeft}
        onRotateRight={rotateRight}
        onExport={exportPDF}
      />

      <div className="flex justify-center p-6">
        <div className="relative">
          <canvas ref={canvasRef} className="border border-slate-700" />

          <div
            ref={textLayerRef}
            className="absolute top-0 left-0"
          />
        </div>
      </div>
    </div>
  )
}
