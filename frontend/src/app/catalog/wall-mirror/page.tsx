import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Wall Mirror Custom & Dekoratif',
  description: 'Cermin dinding custom dan dekoratif dengan berbagai bentuk: bulat, oval, arch, irregular. Dibuat di Tulungagung dengan frame kayu premium. Kirim ke seluruh Indonesia.',
  alternates: { canonical: '/catalog/wall-mirror' },
  openGraph: {
    title: 'Wall Mirror Custom & Dekoratif | Amoraga Creative',
    description: 'Cermin dinding custom dan dekoratif dengan berbagai bentuk: bulat, oval, arch, irregular. Dibuat di Tulungagung dengan frame kayu premium. Kirim ke seluruh Indonesia.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Bentuk wall mirror custom apa saja yang bisa dibuat?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kami membuat wall mirror custom dalam berbagai bentuk: bulat, oval, arch, square, hingga bentuk irregular yang organik. Bentuk khusus sesuai desain ruangan Anda juga bisa didiskusikan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Berapa ukuran wall mirror custom yang tersedia?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ukuran wall mirror custom tersedia dari diameter 30 cm hingga 150 cm, dan ukuran di luar rentang itu bisa dipesan khusus. Beri tahu kami ukuran dinding Anda agar kami menyesuaikan proporsinya.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah wall mirror bisa dipasang di kamar mandi?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Wall mirror kami cocok untuk kamar mandi, ruang tamu, lorong, kafe, maupun salon. Beri tahu kami lokasi pemasangannya saat pemesanan agar kami menyesuaikan finishing dan mounting system-nya.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana cara memesan wall mirror custom?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Hubungi kami lewat WhatsApp dengan ukuran dan bentuk yang diinginkan, atau kirim foto ruangan Anda. Kami akan memberi penawaran harga, lalu produksi dimulai setelah desain dan harga disetujui.',
      },
    },
  ],
}

export default async function WallMirrorPage() {
  let products: any[] = []
  try {
    products = await fetchProducts({ search: 'wall mirror' })
  } catch (e) {}

  return (
    <Layout>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm text-warm-gray mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-olive">Home</Link>
            {" / "}
            <Link href="/catalog" className="hover:text-olive">Catalog</Link>
            {" / "}
            <span className="text-charcoal">Wall Mirror</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Wall Mirror Custom Tulungagung</h1>
            <p className="text-warm-gray max-w-2xl">Cermin dinding (wall mirror) memberi kedalaman visual pada ruangan sekaligus menjadi elemen dekoratif. Kami memproduksi berbagai bentuk: bulat, oval, arch, hingga bentuk organik custom.</p>
          </header>

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-xl mb-4">Specifications & Options</h2>
            <ul className="text-warm-gray space-y-2 text-sm list-disc pl-5">
              <li>Bentuk: bulat, oval, arch, square, irregular</li>
              <li>Diameter atau ukuran custom (30cm hingga 150cm)</li>
              <li>Frame kayu, rotan, atau frameless</li>
              <li>Mounting system belakang untuk pemasangan aman</li>
              <li>Cocok untuk kamar mandi, ruang tamu, kafe</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Wall Mirror Custom — Bentuk dan Ukuran Sesuai Ruangan</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed mb-4">
              Wall mirror custom kami dibuat mengikuti bentuk ruangan Anda: bulat untuk kesan
              lembut, oval dan arch untuk aksen klasik, hingga bentuk irregular yang organik.
              Setiap wall mirror custom diproduksi di Tulungagung dengan kaca bening berkualitas
              dan frame kayu, rotan, atau frameless sesuai gaya interior Anda.
            </p>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Ukuran tersedia dari 30 cm hingga 150 cm, dan ukuran di luar itu bisa dipesan
              khusus. Wall mirror cocok untuk kamar mandi, ruang tamu, lorong, kafe, maupun
              salon — dengan mounting system di bagian belakang agar pemasangan aman dan rapi.
              Pesanan wall mirror custom juga kami kirim ke Kediri, Blitar, Trenggalek, Malang,
              Surabaya, dan seluruh Indonesia.
            </p>
          </section>

          <h2 className="font-display text-2xl mb-6">Available Wall Mirror Products</h2>

          {products.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-surface rounded-lg border border-border-light">
              <p className="text-warm-gray mb-4">We make most wall mirror custom to order.</p>
              <a
                href="https://wa.me/6281234480282?text=Halo%20Amoraga%20Creative%2C%20saya%20tertarik%20dengan%20wall%20mirror"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-olive text-cream rounded hover:bg-charcoal transition-colors"
              >
                Request Quote via WhatsApp
              </a>
            </div>
          )}

          <section className="mt-16 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Wall Mirror</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Bentuk wall mirror custom apa saja yang bisa dibuat?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Kami membuat wall mirror custom dalam berbagai bentuk: bulat, oval, arch,
                  square, hingga bentuk irregular yang organik. Bentuk khusus sesuai desain
                  ruangan Anda juga bisa didiskusikan.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Berapa ukuran wall mirror custom yang tersedia?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Ukuran wall mirror custom tersedia dari diameter 30 cm hingga 150 cm, dan
                  ukuran di luar rentang itu bisa dipesan khusus. Beri tahu kami ukuran dinding
                  Anda agar kami menyesuaikan proporsinya.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah wall mirror bisa dipasang di kamar mandi?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Bisa. Wall mirror kami cocok untuk kamar mandi, ruang tamu, lorong, kafe,
                  maupun salon. Beri tahu kami lokasi pemasangannya saat pemesanan agar kami
                  menyesuaikan finishing dan mounting system-nya.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bagaimana cara memesan wall mirror custom?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Hubungi kami lewat WhatsApp dengan ukuran dan bentuk yang diinginkan, atau
                  kirim foto ruangan Anda. Kami akan memberi penawaran harga, lalu produksi
                  dimulai setelah desain dan harga disetujui.
                </p>
              </div>
            </div>
          </section>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        </div>
      </section>
    </Layout>
  )
}
