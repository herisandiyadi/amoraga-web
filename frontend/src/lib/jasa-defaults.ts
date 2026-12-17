// Data bawaan halaman /jasa-cnc-laser.
// Nilai di database (Content key "jasa_cnc_laser", diedit lewat /admin/jasa)
// menimpa data ini. Jika database kosong, halaman memakai data bawaan ini.

export interface JasaSection {
  id: string
  title: string
  note: string
  columns: string[]
  rows: string[][]
  footnote: string
}

export interface JasaContent {
  intro: string
  jawabanSingkat: string
  waAdmin: string
  waCs: string
  email: string
  jamOperasional: string
  katalogPdf: string
  katalogA3: string
  sections: JasaSection[]
  ketentuanLaser: string[]
  ketentuanMarking: string[]
}

export const JASA_CONTENT_KEY = 'jasa_cnc_laser'

export const jasaDefaults: JasaContent = {
  intro:
    'Selain cermin custom, Amoraga Creative melayani jasa CNC router, ukir kayu dan batu alam, laser cutting non-metal, serta laser marking metal di Tulungagung. Harga jasa transparan berdasarkan material, ketebalan, dan tingkat kerumitan motif — material bisa bawa sendiri atau dari Amoraga.',
  jawabanSingkat:
    'jasa CNC router mulai Rp22.000 (HPL 1 mm motif renggang), laser cutting mulai Rp5.000/menit, ukir kayu mulai Rp75.000/m², dan laser marking metal mulai Rp25.000/pcs. Minimum order jasa laser Rp50.000. Kirim file desain ke admin untuk pengecekan kategori motif dan penawaran final.',
  waAdmin: '0831-3026-9888',
  waCs: '0812-3448-0282',
  email: 'cs@amoraga.co.id',
  jamOperasional: 'Senin–Sabtu 08.00–17.00 WIB',
  katalogPdf: '/katalog/daftar-harga-cnc-ukir-laser-marking-metal.pdf',
  katalogA3: '/katalog/daftar-harga-cnc-ukir-laser-marking-metal-print-a3.pdf',
  sections: [
    {
      id: 'cnc-router',
      title: 'Daftar Harga Jasa CNC Router',
      note: 'Harga jasa cutting berdasarkan jenis material, ketebalan, dan tingkat kerumitan motif: Renggang (motif sederhana, jarak antar garis lebar), Sedang (detail motif menengah), Rapat (detail halus dan padat). Kategori ditentukan dari file desain setelah dicek admin.',
      columns: ['Material', 'Tebal', 'Renggang', 'Sedang', 'Rapat'],
      rows: [
        ['ACP', '3 mm', 'Rp100.000', 'Rp120.000', 'Rp140.000'],
        ['ACP', '4 mm', 'Rp110.000', 'Rp130.000', 'Rp150.000'],
        ['HMR', '3 mm', 'Rp30.000', 'Rp40.000', 'Rp50.000'],
        ['HMR', '4 mm', 'Rp50.000', 'Rp55.000', 'Rp65.000'],
        ['HMR', '6 mm', 'Rp65.000', 'Rp70.000', 'Rp80.000'],
        ['HMR', '9 mm', 'Rp70.000', 'Rp85.000', 'Rp95.000'],
        ['HMR', '12 mm', 'Rp95.000', 'Rp105.000', 'Rp120.000'],
        ['HMR', '18 mm', 'Rp150.000', 'Rp165.000', 'Rp175.000'],
        ['PVC', '3 mm', 'Rp60.000', 'Rp90.000', 'Rp115.000'],
        ['PVC', '4 mm', 'Rp125.000', 'Rp155.000', 'Rp175.000'],
        ['PVC', '6 mm', 'Rp175.000', 'Rp190.000', 'Rp210.000'],
        ['PVC', '9 mm', 'Rp200.000', 'Rp210.000', 'Rp230.000'],
        ['PVC', '12 mm', 'Rp210.000', 'Rp230.000', 'Rp245.000'],
        ['PVC', '18 mm', 'Rp250.000', 'Rp260.000', 'Rp270.000'],
        ['MDF', '3 mm', 'Rp30.000', 'Rp40.000', 'Rp50.000'],
        ['MDF', '4 mm', 'Rp50.000', 'Rp55.000', 'Rp65.000'],
        ['MDF', '6 mm', 'Rp65.000', 'Rp70.000', 'Rp80.000'],
        ['MDF', '9 mm', 'Rp70.000', 'Rp85.000', 'Rp95.000'],
        ['MDF', '12 mm', 'Rp95.000', 'Rp105.000', 'Rp120.000'],
        ['MDF', '18 mm', 'Rp150.000', 'Rp165.000', 'Rp175.000'],
        ['Triplek', '3 mm', 'Rp65.000', 'Rp75.000', 'Rp85.000'],
        ['Triplek', '4 mm', 'Rp75.000', 'Rp85.000', 'Rp95.000'],
        ['HPL', '1 mm', 'Rp22.000', 'Rp24.000', 'Rp28.000'],
        ['HPL', '1.2 mm', 'Rp22.000', 'Rp28.000', 'Rp30.000'],
        ['HPL', '1.5 mm', 'Rp30.000', 'Rp32.000', 'Rp34.000'],
        ['HPL', '2 mm', 'Rp34.000', 'Rp36.000', 'Rp38.000'],
        ['HPL', '2.2 mm', 'Rp38.000', 'Rp40.000', 'Rp42.000'],
        ['HPL', '2.5 mm', 'Rp45.000', 'Rp50.000', 'Rp55.000'],
        ['HPL', '3 mm', 'Rp55.000', 'Rp60.000', 'Rp65.000'],
        ['Akrilik', '1 mm', 'Rp35.000', 'Rp40.000', 'Rp45.000'],
        ['Akrilik', '1.2 mm', 'Rp45.000', 'Rp48.000', 'Rp50.000'],
        ['Akrilik', '1.5 mm', 'Rp50.000', 'Rp55.000', 'Rp65.000'],
        ['Akrilik', '2 mm', 'Rp65.000', 'Rp70.000', 'Rp75.000'],
        ['Akrilik', '2.2 mm', 'Rp60.000', 'Rp75.000', 'Rp80.000'],
        ['Akrilik', '2.5 mm', 'Rp80.000', 'Rp85.000', 'Rp90.000'],
        ['Akrilik', '3 mm', 'Rp80.000', 'Rp90.000', 'Rp100.000'],
        ['GRC', '3 mm', 'Rp125.000', 'Rp155.000', 'Rp165.000'],
        ['GRC', '4 mm', 'Rp165.000', 'Rp185.000', 'Rp200.000'],
        ['GRC', '6 mm', 'Rp200.000', 'Rp210.000', 'Rp230.000'],
        ['GRC', '9 mm', 'Rp200.000', 'Rp210.000', 'Rp220.000'],
        ['GRC', '12 mm', 'Rp300.000', 'Rp330.000', 'Rp360.000'],
        ['GRC', '18 mm', 'Rp360.000', 'Rp370.000', 'Rp380.000'],
        ['WPC', '3 mm', 'Rp90.000', 'Rp110.000', 'Rp125.000'],
        ['WPC', '6 mm', 'Rp185.000', 'Rp210.000', 'Rp230.000'],
        ['WPC', '9 mm', 'Rp235.000', 'Rp245.000', 'Rp250.000'],
        ['WPC', '18 mm', 'Rp250.000', 'Rp270.000', 'Rp300.000'],
        ['Plywood', '3 mm', 'Rp40.000', 'Rp50.000', 'Rp60.000'],
        ['Plywood', '6 mm', 'Rp60.000', 'Rp75.000', 'Rp85.000'],
        ['Plywood', '9 mm', 'Rp85.000', 'Rp100.000', 'Rp120.000'],
        ['Plywood', '18 mm', 'Rp310.000', 'Rp320.000', 'Rp340.000'],
        ['Conwood', '3 mm', 'Rp130.000', 'Rp145.000', 'Rp165.000'],
        ['Conwood', '6 mm', 'Rp165.000', 'Rp190.000', 'Rp220.000'],
        ['Conwood', '9 mm', 'Rp220.000', 'Rp245.000', 'Rp265.000'],
        ['Conwood', '18 mm', 'Rp340.000', 'Rp360.000', 'Rp390.000'],
        ['Papan Kayu', '3 mm', 'Rp40.000', 'Rp60.000', 'Rp80.000'],
        ['Papan Kayu', '6 mm', 'Rp80.000', 'Rp100.000', 'Rp120.000'],
        ['Papan Kayu', '9 mm', 'Rp120.000', 'Rp145.000', 'Rp165.000'],
        ['Papan Kayu', '18 mm', 'Rp175.000', 'Rp195.000', 'Rp220.000'],
        ['UPVC', '3 mm', 'Rp70.000', 'Rp100.000', 'Rp120.000'],
        ['UPVC', '6 mm', 'Rp180.000', 'Rp200.000', 'Rp220.000'],
        ['UPVC', '9 mm', 'Rp220.000', 'Rp240.000', 'Rp260.000'],
        ['UPVC', '18 mm', 'Rp270.000', 'Rp280.000', 'Rp300.000'],
      ],
      footnote: 'Harga dapat berubah sewaktu-waktu. Material di luar daftar: tanya admin.',
    },
    {
      id: 'ukir-kayu',
      title: 'Jasa Ukir Kayu (CNC)',
      note: 'Jasa saja, per m².',
      columns: ['Layanan', 'Kedalaman', 'Renggang', 'Sedang', 'Rapat'],
      rows: [
        ['Grafir / panel dangkal (kayu, MDF, HMR)', '≤ 5 mm', 'Rp75.000', 'Rp125.000', 'Rp200.000'],
        ['Relief 3D kayu lunak (pinus, mahoni, sengon)', '≤ 2 cm', 'Rp150.000', 'Rp300.000', 'Rp500.000'],
        ['Relief 3D kayu keras (jati, trembesi)', '≤ 2 cm', 'Rp250.000', 'Rp450.000', 'Rp750.000'],
      ],
      footnote:
        'Relief dalam > 2 cm / pintu ukir: mulai Rp500.000/m² — penawaran per proyek. Item kecil custom (plakat, kaligrafi, logo, jam dinding): mulai Rp50.000/pcs.',
    },
    {
      id: 'ukir-batu',
      title: 'Jasa Ukir Batu Alam',
      note: 'Relief, jasa saja, per m².',
      columns: ['Material', 'Renggang', 'Sedang', 'Rapat'],
      rows: [
        ['Batu paras / palimanan (lunak)', 'Rp200.000', 'Rp350.000', 'Rp550.000'],
        ['Batu andesit / candi', 'Rp250.000', 'Rp400.000', 'Rp650.000'],
        ['Marmer / granit (premium)', 'Rp400.000', 'Rp650.000', 'Rp1.000.000'],
      ],
      footnote:
        'Paket terima jadi (material + ukir): penawaran per proyek. Harga jasa ukir belum termasuk material, finishing, pengiriman & pemasangan. Minimum order panel/relief Rp250.000.',
    },
    {
      id: 'laser-cutting',
      title: 'Jasa Laser Cutting (Non-Metal)',
      note: 'Harga jasa laser per menit waktu mesin — jasa saja, belum termasuk material.',
      columns: ['Material', 'Tebal', 'Harga jasa'],
      rows: [
        ['Akrilik', '1–3 mm', 'Rp5.000/menit'],
        ['Akrilik', '5 mm', 'Rp6.000/menit'],
        ['Akrilik', '8–10 mm', 'Rp7.000/menit'],
        ['MDF / HMR / Triplek / Plywood', '3–6 mm', 'Rp5.000/menit'],
        ['MDF / HMR / Plywood', '9–12 mm', 'Rp6.000/menit'],
        ['Kayu solid tipis', '≤12 mm', 'Penawaran per proyek'],
      ],
      footnote: '',
    },
    {
      id: 'grafir-laser',
      title: 'Grafir Laser',
      note: 'Per menit waktu mesin.',
      columns: ['Material', 'Satuan', 'Harga jasa'],
      rows: [
        ['Akrilik', 'per menit', 'Rp5.000/menit'],
        ['Kayu / MDF / HMR', 'per menit', 'Rp5.000/menit'],
        ['Logo / tulisan kecil', 'per order', 'Min. Rp50.000'],
      ],
      footnote: '',
    },
    {
      id: 'marking-metal',
      title: 'Jasa Laser Marking & Engraving Metal',
      note: 'Fiber laser, area maks 20×20 cm, jasa saja — benda dari customer. Untuk logo, teks, nomor seri, dan QR.',
      columns: ['Area grafir', 'Contoh ukuran', 'Harga jasa'],
      rows: [
        ['≤ 25 cm²', '5×5 cm', 'Rp25.000/pcs'],
        ['26–100 cm²', '10×10 cm', 'Rp50.000/pcs'],
        ['101–400 cm²', '20×20 cm', 'Rp100.000/pcs'],
        ['Grafir dalam (deep engraving)', 'semua area', '2× tarif marking'],
        ['Custom ukuran ≤ 25 cm²', 'per cm²', 'Rp1.000/cm²'],
        ['Custom ukuran 26–100 cm²', 'per cm²', 'Rp500/cm²'],
        ['Custom ukuran 101–400 cm²', 'per cm²', 'Rp250/cm²'],
        ['Per menit — marking', 'min. 10 menit', 'Rp2.500/menit'],
        ['Per menit — grafir dalam', 'min. 10 menit', 'Rp5.000/menit'],
      ],
      footnote: '',
    },
    {
      id: 'marking-partai',
      title: 'Partai — 1 Desain Sama (logo ≤ 25 cm²)',
      note: '',
      columns: ['Jumlah', 'Cocok untuk', 'Harga jasa'],
      rows: [
        ['10–49 pcs', 'tumbler, souvenir', 'Rp15.000/pcs'],
        ['50–99 pcs', 'merchandise', 'Rp10.000/pcs'],
        ['100+ pcs', 'corporate gift', 'Rp7.500/pcs'],
      ],
      footnote: '',
    },
  ],
  ketentuanLaser: [
    'Minimum order jasa laser: Rp50.000 per order (±10 menit mesin).',
    'Waktu dihitung dari estimasi software sebelum produksi — harga dikonfirmasi di awal, bukan setelah jadi.',
    'File siap (DXF/AI/CDR/SVG skala 1:1): setting dasar gratis. File belum siap / tracing / redesign: mulai Rp50.000 per file.',
    'Harga jasa saja — belum material, lem, finishing & kirim. Material bisa bawa sendiri atau dari Amoraga (per proyek).',
    'PVC & polycarbonate tidak dilaser, dialihkan ke CNC router. Tebal >12 mm juga ke CNC router.',
  ],
  ketentuanMarking: [
    'Material: stainless, besi/baja, aluminium, kuningan, tembaga, titanium. Area marking maks 20×20 cm per sisi.',
    'Minimum order Rp50.000 per order (satuan bisa, boleh gabung pcs).',
    'Harga jasa saja — benda/material dari customer. Nameplate + material dari Amoraga: penawaran per proyek.',
    'File siap vektor (AI/CDR/SVG/DXF): setting dasar gratis. File belum siap/tracing logo: mulai Rp50.000 per file.',
    'Aluminium polos hasil marking lebih samar — anodize terbaik. Benda melengkung (tumbler): area grafir mengikuti kelengkungan.',
    'Ukuran custom dihitung per cm² sesuai band area, atau per menit waktu mesin (min. 10 menit) — dipilih yang sesuai kebutuhan pekerjaan.',
  ],
}

export function mergeJasaContent(value: any): JasaContent {
  if (!value || typeof value !== 'object') return jasaDefaults
  return {
    ...jasaDefaults,
    ...value,
    sections: Array.isArray(value.sections) && value.sections.length > 0 ? value.sections : jasaDefaults.sections,
    ketentuanLaser: Array.isArray(value.ketentuanLaser) ? value.ketentuanLaser : jasaDefaults.ketentuanLaser,
    ketentuanMarking: Array.isArray(value.ketentuanMarking) ? value.ketentuanMarking : jasaDefaults.ketentuanMarking,
  }
}
