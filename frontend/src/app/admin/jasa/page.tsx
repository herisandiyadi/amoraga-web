'use client'
import { useEffect, useState } from 'react'
import { adminFetch, adminUpload } from '@/lib/api'
import { jasaDefaults, mergeJasaContent, JASA_CONTENT_KEY, type JasaContent } from '@/lib/jasa-defaults'

export default function AdminJasaPage() {
  const [data, setData] = useState<JasaContent>(jasaDefaults)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState('')

  useEffect(() => {
    adminFetch(`/api/content/${JASA_CONTENT_KEY}`)
      .then((res) => setData(mergeJasaContent(res?.value)))
      .catch(() => setData(jasaDefaults))
      .finally(() => setLoading(false))
  }, [])

  const set = (patch: Partial<JasaContent>) => {
    setData((prev) => ({ ...prev, ...patch }))
    setSaved(false)
  }

  const setSection = (idx: number, patch: Partial<JasaContent['sections'][number]>) => {
    setData((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }))
    setSaved(false)
  }

  const setCell = (sIdx: number, rIdx: number, cIdx: number, value: string) => {
    setData((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) =>
        i !== sIdx
          ? s
          : { ...s, rows: s.rows.map((r, ri) => (ri !== rIdx ? r : r.map((c, ci) => (ci === cIdx ? value : c)))) },
      ),
    }))
    setSaved(false)
  }

  const addRow = (sIdx: number) => {
    setData((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) =>
        i !== sIdx ? s : { ...s, rows: [...s.rows, s.columns.map(() => '')] },
      ),
    }))
    setSaved(false)
  }

  const removeRow = (sIdx: number, rIdx: number) => {
    setData((prev) => ({
      ...prev,
      sections: prev.sections.map((s, i) =>
        i !== sIdx ? s : { ...s, rows: s.rows.filter((_, ri) => ri !== rIdx) },
      ),
    }))
    setSaved(false)
  }

  const uploadKatalog = async (field: 'katalogPdf' | 'katalogA3', file: File | null) => {
    if (!file) return
    setUploading(field)
    setError('')
    try {
      const res = await adminUpload(file)
      if (res?.url) {
        set({ [field]: res.url } as Partial<JasaContent>)
      } else {
        setError(res?.error || 'Upload gagal. Pastikan file PDF maksimal 10MB.')
      }
    } catch {
      setError('Upload gagal. Coba lagi.')
    } finally {
      setUploading('')
    }
  }

  const save = async () => {
    setSaving(true)
    setError('')
    try {
      const res = await adminFetch(`/api/admin/content/${JASA_CONTENT_KEY}`, {
        method: 'PUT',
        body: JSON.stringify({ value: data }),
      })
      if (res?.key === JASA_CONTENT_KEY) {
        setSaved(true)
      } else {
        setError(res?.error || 'Simpan gagal.')
      }
    } catch {
      setError('Simpan gagal. Coba lagi.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-warm-gray">Memuat daftar harga...</div>

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-display text-3xl">Daftar Harga Jasa CNC &amp; Laser</h1>
        <button onClick={save} disabled={saving} className="btn-primary">
          {saving ? 'Menyimpan...' : saved ? 'Tersimpan ✓' : 'Simpan Perubahan'}
        </button>
      </div>
      <p className="text-warm-gray text-sm mb-6">
        Mengedit halaman publik{' '}
        <a href="/jasa-cnc-laser" target="_blank" rel="noopener noreferrer" className="text-olive underline">
          amoraga.co.id/jasa-cnc-laser
        </a>
        . Perubahan tampil di situs maksimal ±1 menit setelah disimpan.
      </p>
      {error && <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>}

      <div className="card mb-6 space-y-4">
        <h2 className="font-display text-lg">Teks &amp; Kontak</h2>
        <div>
          <label className="label">Teks pembuka</label>
          <textarea className="input w-full" rows={3} value={data.intro} onChange={(e) => set({ intro: e.target.value })} />
        </div>
        <div>
          <label className="label">Jawaban singkat (setelah kata “Jawaban singkat:”)</label>
          <textarea className="input w-full" rows={3} value={data.jawabanSingkat} onChange={(e) => set({ jawabanSingkat: e.target.value })} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">WA Admin Laser / CS 1</label>
            <input className="input w-full" value={data.waAdmin} onChange={(e) => set({ waAdmin: e.target.value })} />
          </div>
          <div>
            <label className="label">WA CS 2</label>
            <input className="input w-full" value={data.waCs} onChange={(e) => set({ waCs: e.target.value })} />
          </div>
          <div>
            <label className="label">Email</label>
            <input className="input w-full" value={data.email} onChange={(e) => set({ email: e.target.value })} />
          </div>
          <div>
            <label className="label">Jam operasional</label>
            <input className="input w-full" value={data.jamOperasional} onChange={(e) => set({ jamOperasional: e.target.value })} />
          </div>
        </div>
      </div>

      <div className="card mb-6 space-y-4">
        <h2 className="font-display text-lg">File Katalog (PDF, maks 10MB)</h2>
        {(
          [
            ['katalogPdf', 'Katalog PDF (versi web)'],
            ['katalogA3', 'Katalog versi Print A3'],
          ] as const
        ).map(([field, label]) => (
          <div key={field}>
            <label className="label">{label}</label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => uploadKatalog(field, e.target.files?.[0] || null)}
                className="text-sm"
              />
              {uploading === field && <span className="text-sm text-warm-gray">Mengunggah...</span>}
              <a href={data[field]} target="_blank" rel="noopener noreferrer" className="text-sm text-olive underline break-all">
                {data[field]}
              </a>
            </div>
          </div>
        ))}
        <p className="text-warm-gray text-sm">Setelah upload, klik “Simpan Perubahan” agar file baru dipakai di halaman publik.</p>
      </div>

      {data.sections.map((section, sIdx) => (
        <div key={section.id || sIdx} className="card mb-6">
          <div className="flex items-center justify-between mb-3">
            <input
              className="input font-display text-lg w-full max-w-md"
              value={section.title}
              onChange={(e) => setSection(sIdx, { title: e.target.value })}
            />
            <button onClick={() => addRow(sIdx)} className="btn-primary text-sm whitespace-nowrap ml-3">
              + Tambah Baris
            </button>
          </div>
          <div className="mb-3">
            <label className="label">Catatan di bawah judul</label>
            <textarea
              className="input w-full"
              rows={2}
              value={section.note}
              onChange={(e) => setSection(sIdx, { note: e.target.value })}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-warm-gray">
                  {section.columns.map((col) => (
                    <th key={col} className="px-2 py-2 font-medium">{col}</th>
                  ))}
                  <th className="px-2 py-2" />
                </tr>
              </thead>
              <tbody>
                {section.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-1 py-1">
                        <input
                          className="input w-full min-w-[110px]"
                          value={cell}
                          onChange={(e) => setCell(sIdx, rIdx, cIdx, e.target.value)}
                        />
                      </td>
                    ))}
                    <td className="px-1 py-1">
                      <button
                        onClick={() => removeRow(sIdx, rIdx)}
                        className="text-red-600 text-sm px-2 py-1 hover:underline"
                        title="Hapus baris"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <label className="label">Catatan kaki tabel</label>
            <textarea
              className="input w-full"
              rows={2}
              value={section.footnote}
              onChange={(e) => setSection(sIdx, { footnote: e.target.value })}
            />
          </div>
        </div>
      ))}

      <div className="card mb-6 space-y-4">
        <h2 className="font-display text-lg">Ketentuan (satu poin per baris)</h2>
        <div>
          <label className="label">Ketentuan laser cutting</label>
          <textarea
            className="input w-full"
            rows={6}
            value={data.ketentuanLaser.join('\n')}
            onChange={(e) => set({ ketentuanLaser: e.target.value.split('\n') })}
          />
        </div>
        <div>
          <label className="label">Ketentuan marking metal</label>
          <textarea
            className="input w-full"
            rows={7}
            value={data.ketentuanMarking.join('\n')}
            onChange={(e) => set({ ketentuanMarking: e.target.value.split('\n') })}
          />
        </div>
      </div>

      <button onClick={save} disabled={saving} className="btn-primary">
        {saving ? 'Menyimpan...' : saved ? 'Tersimpan ✓' : 'Simpan Perubahan'}
      </button>
    </div>
  )
}
