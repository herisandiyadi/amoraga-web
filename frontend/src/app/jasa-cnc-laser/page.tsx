import Layout from '@/components/Layout'
import Link from 'next/link'
import type { Metadata } from 'next'
import { jasaDefaults, mergeJasaContent, JASA_CONTENT_KEY, type JasaContent, type JasaSection } from '@/lib/jasa-defaults'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Jasa CNC Router, Laser Cutting & Ukir Tulungagung — Daftar Harga',
  description: 'Daftar harga jasa CNC router, ukir kayu & batu alam, laser cutting non-metal, dan laser marking metal di Tulungagung. Harga jasa transparan per material dan tingkat kerumitan motif. Download katalog PDF.',
  alternates: { canonical: '/jasa-cnc-laser' },
  openGraph: {
    title: 'Jasa CNC Router, Laser Cutting & Ukir | Amoraga Creative',
    description: 'Daftar harga jasa CNC router, ukir kayu & batu alam, laser cutting, dan laser marking metal Amoraga Creative, Tulungagung. Download katalog PDF.',
    type: 'website',
  },
}

async function getContent(): Promise<JasaContent> {
  try {
    const res = await fetch(`http://backend:4000/api/content/${JASA_CONTENT_KEY}`, {
      next: { revalidate: 60 },
    })
    if (!res.ok) return jasaDefaults
    const data = await res.json()
    return mergeJasaContent(data?.value)
  } catch {
    return jasaDefaults
  }
}

function waLink(number: string) {
  const digits = number.replace(/\D/g, '').replace(/^0/, '62')
  return `https://wa.me/${digits}?text=${encodeURIComponent('Halo Admin Laser Amoraga, saya mau tanya jasa CNC / laser')}`
}

function faqJsonLd(c: JasaContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Berapa harga jasa CNC router di Amoraga Creative?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Harga jasa CNC router tergantung material, ketebalan, dan tingkat kerumitan motif (Renggang, Sedang, Rapat). Contoh: HMR/MDF 3 mm mulai Rp30.000, ACP 3 mm mulai Rp100.000, akrilik 3 mm mulai Rp80.000. Kategori motif ditentukan dari file desain setelah dicek admin.',
        },
      },
      {
        '@type': 'Question',
        name: 'Berapa harga jasa laser cutting?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Jasa laser cutting non-metal dihitung per menit waktu mesin, mulai Rp5.000/menit untuk akrilik 1–3 mm dan MDF/HMR/triplek/plywood 3–6 mm. Minimum order Rp50.000 per order. Harga jasa saja, belum termasuk material.',
        },
      },
      {
        '@type': 'Question',
        name: 'Apakah bisa laser marking metal untuk tumbler dan souvenir?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bisa. Laser marking fiber untuk stainless, besi/baja, aluminium, kuningan, tembaga, dan titanium, area maks 20×20 cm per sisi. Marking logo ≤25 cm² Rp25.000/pcs; partai 1 desain sama mulai Rp7.500/pcs untuk 100+ pcs. Minimum order Rp50.000 per order.',
        },
      },
      {
        '@type': 'Question',
        name: 'File desain apa yang perlu disiapkan?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'File siap vektor DXF/AI/CDR/SVG skala 1:1, setting dasar gratis. File yang belum siap, tracing, atau redesign mulai Rp50.000 per file. Kirim file ke admin untuk pengecekan kategori motif dan penawaran final.',
        },
      },
      {
        '@type': 'Question',
        name: 'Di mana lokasi jasa CNC dan laser Amoraga?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Amoraga Creative di Tulungagung, Jawa Timur, buka ${c.jamOperasional}. Admin Laser / CS 1: ${c.waAdmin}, CS 2: ${c.waCs}, email ${c.email}.`,
        },
      },
    ],
  }
}

function SectionTable({ section }: { section: JasaSection }) {
  return (
    <section className="mb-12">
      <h2 className="font-display text-2xl mb-2">{section.title}</h2>
      {section.note && <p className="text-warm-gray text-sm leading-relaxed mb-4">{section.note}</p>}
      <div className="overflow-x-auto rounded-lg border border-border-light">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-olive text-white text-left">
              {section.columns.map((h) => (
                <th key={h} className="px-4 py-3 font-medium whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-surface'}>
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-4 py-2.5 border-t border-border-light ${j === 0 ? 'font-medium text-charcoal' : 'whitespace-nowrap'} ${j === row.length - 2 && row.length >= 4 ? 'font-medium text-charcoal' : ''}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {section.footnote && <p className="text-warm-gray text-sm mt-3">{section.footnote}</p>}
    </section>
  )
}

function Ketentuan({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <div className="mb-12 bg-surface p-5 rounded-lg border border-border-light text-sm leading-relaxed text-warm-gray">
      <h3 className="font-medium text-charcoal mb-2">{title}</h3>
      <ul className="list-disc pl-5 space-y-1">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function DownloadButtons({ c }: { c: JasaContent }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={c.katalogPdf} download className="inline-block bg-olive text-white px-5 py-3 rounded-lg font-medium hover:bg-olive-dark transition-colors">
        Download Katalog PDF
      </a>
      <a href={c.katalogA3} download className="inline-block border border-olive text-olive px-5 py-3 rounded-lg font-medium hover:bg-surface transition-colors">
        Download Versi Print A3
      </a>
      <a href={waLink(c.waAdmin)} target="_blank" rel="noopener noreferrer" className="inline-block border border-border-light text-charcoal px-5 py-3 rounded-lg font-medium hover:bg-surface transition-colors">
        Chat Admin Laser (WA)
      </a>
    </div>
  )
}

export default async function JasaCncLaserPage() {
  const c = await getContent()
  const laserIdx = c.sections.findIndex((s) => s.id === 'grafir-laser')
  const markingIdx = c.sections.findIndex((s) => s.id === 'marking-partai')

  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(c)) }} />
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm text-warm-gray mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-olive">Home</Link>
            {' / '}
            <span className="text-charcoal">Jasa CNC &amp; Laser</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Jasa CNC Router, Laser Cutting &amp; Ukir</h1>
            <p className="text-warm-gray max-w-3xl leading-relaxed">{c.intro}</p>
            <p className="text-charcoal max-w-3xl leading-relaxed mt-4">
              <strong>Jawaban singkat:</strong> {c.jawabanSingkat}
            </p>
            <div className="mt-6">
              <DownloadButtons c={c} />
            </div>
          </header>

          {c.sections.map((section, i) => (
            <div key={section.id || i}>
              <SectionTable section={section} />
              {i === laserIdx && <Ketentuan title="Ketentuan laser cutting" items={c.ketentuanLaser} />}
              {i === markingIdx && <Ketentuan title="Ketentuan marking metal" items={c.ketentuanMarking} />}
            </div>
          ))}

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-3">Download Katalog &amp; Order</h2>
            <p className="text-warm-gray text-sm leading-relaxed mb-5">
              Katalog daftar harga lengkap (CNC router, ukir kayu &amp; batu alam, laser cutting,
              laser marking metal) bisa diunduh dalam format PDF. Untuk order, kirim file desain ke
              admin — kategori motif dan penawaran final dikonfirmasi sebelum produksi. Amoraga
              Creative, Tulungagung, Jawa Timur · {c.jamOperasional} · {c.email}.
            </p>
            <DownloadButtons c={c} />
            <p className="text-warm-gray text-sm mt-5">
              Admin Laser / CS 1:{' '}
              <a href={waLink(c.waAdmin)} target="_blank" rel="noopener noreferrer" className="text-olive underline">{c.waAdmin}</a>
              {' · '}CS 2:{' '}
              <a href={waLink(c.waCs)} target="_blank" rel="noopener noreferrer" className="text-olive underline">{c.waCs}</a>
              {' · '}Lihat juga <Link href="/cermin-custom" className="text-olive underline">cermin custom</Link> dan{' '}
              <Link href="/catalog" className="text-olive underline">katalog produk</Link> kami.
            </p>
          </section>
        </div>
      </section>
    </Layout>
  )
}
