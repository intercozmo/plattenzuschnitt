// src/components/PiecesTable.tsx
import InlineTable, { type Row } from './InlineTable'
import { useStore } from '../store'
import type { CutPiece } from '../types'
import { itemColumns, grainExport, csvImportConfig, text, positive } from './itemColumns'

const COLUMNS = itemColumns({ grain: true })

export default function PiecesTable() {
  const cutPieces = useStore(s => s.cutPieces)
  const addCutPiece = useStore(s => s.addCutPiece)
  const updateCutPiece = useStore(s => s.updateCutPiece)
  const removeCutPiece = useStore(s => s.removeCutPiece)
  const replaceCutPieces = useStore(s => s.replaceCutPieces)
  const appendCutPieces = useStore(s => s.appendCutPieces)

  const rows: Row[] = cutPieces.map(p => ({
    id: p.id,
    pos: p.pos ?? '',
    name: p.name,
    material: p.material ?? '',
    quantity: p.quantity,
    width: p.width,
    thickness: p.thickness,
    length: p.height,
    grain: p.grain,
  }))

  function handleAdd() {
    // New pieces default to the material and thickness of the first plate
    const plate = useStore.getState().stockPlates[0]
    addCutPiece({ pos: '', name: '', material: plate?.material ?? '', quantity: 1, width: 400, thickness: plate?.thickness ?? 18, height: 300, grain: 'any' })
  }

  function handleSave(id: string, values: Record<string, unknown>) {
    updateCutPiece(id, {
      pos: text(values['pos']),
      name: text(values['name']) || 'Teil',
      material: text(values['material']),
      quantity: positive(values['quantity'], 1),
      width: positive(values['width'], 0),
      thickness: positive(values['thickness'], 0),
      height: positive(values['length'], 0),
      grain: (values['grain'] as CutPiece['grain']) || 'any',
    })
  }

  function handleGrainToggle(id: string, current: string) {
    const next = current === 'any' ? 'horizontal' : current === 'horizontal' ? 'vertical' : 'any'
    updateCutPiece(id, { grain: next as CutPiece['grain'] })
  }

  const csvExport = { filename: 'stückliste.csv', grainExport }

  const csvImport = csvImportConfig<Omit<CutPiece, 'id'>>(
    r => ({
      pos: r.pos, name: r.name, material: r.material, quantity: r.quantity,
      width: r.width, thickness: r.thickness || 18, height: r.length, grain: r.grain,
    }),
    replaceCutPieces,
    appendCutPieces,
    { requireWidth: true },
  )

  return (
    <InlineTable
      columns={COLUMNS}
      rows={rows}
      onAdd={handleAdd}
      onSave={handleSave}
      onDelete={removeCutPiece}
      addLabel="+ Stück hinzufügen"
      onGrainToggle={handleGrainToggle}
      csvExport={csvExport}
      csvImport={csvImport}
    />
  )
}
