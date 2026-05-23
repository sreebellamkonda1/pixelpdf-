export default function Toolbar({
  onUpload,
  onEdit,
  onAddText,
  onRotateLeft,
  onRotateRight,
  onExport
}) {
  return (
    <div className="flex flex-wrap gap-3 p-4 bg-slate-900 border-b border-slate-800">
      <input type="file" accept="application/pdf" onChange={onUpload} />

      <button onClick={onEdit} className="px-4 py-2 bg-cyan-500 rounded">
        Edit Text
      </button>

      <button onClick={onAddText} className="px-4 py-2 bg-green-500 rounded">
        Add Text
      </button>

      <button onClick={onRotateLeft} className="px-4 py-2 bg-purple-500 rounded">
        Rotate Left
      </button>

      <button onClick={onRotateRight} className="px-4 py-2 bg-indigo-500 rounded">
        Rotate Right
      </button>

      <button onClick={onExport} className="px-4 py-2 bg-orange-500 rounded">
        Export
      </button>
    </div>
  )
}
