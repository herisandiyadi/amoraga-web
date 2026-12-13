import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Cermin Kayu Estetik & Handcrafted',
  description: 'Cermin dengan bingkai kayu natural, handcrafted di Tulungagung. Cermin kayu estetik untuk interior aesthetic, kamar tidur, kafe, dan bisnis. Pengiriman seluruh Indonesia.',
  alternates: { canonical: '/catalog/cermin-kayu' },
  openGraph: {
    title: 'Cermin Kayu Estetik & Handcrafted | Amoraga Creative',
    description: 'Cermin dengan bingkai kayu natural, handcrafted di Tulungagung. Cermin kayu estetik untuk interior aesthetic, kamar tidur, kafe, dan bisnis. Pengiriman seluruh Indonesia.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Bagaimana cara merawat frame kayu pada cermin kayu?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cukup dilap dengan kain kering atau sedikit lembap. Hindari paparan air berlebih dan sinar matahari langsung agar finishing kayu tetap awet. Untuk noda membandel, gunakan kain lembut tanpa bahan kimia keras.',
      },
    },
  ],
}

export default async function CerminKayuPage() {
  let products: any[] = []
  try {
    products = await fetchProducts({ search: 'cermin kayu' })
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
            <span className="text-charcoal">Cermin Kayu</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Cermin Kayu Custom Tulungagung</h1>
            <p className="text-warm-gray max-w-2xl">Cermin kayu estetik menggabungkan keindahan material alami dengan fungsi reflektif. Setiap frame kami kerjakan tangan di workshop Tulungagung dengan material kayu pilihan dan finishing yang tahan lama.</p>
          </header>

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-xl mb-4">Specifications & Options</h2>
            <ul className="text-warm-gray space-y-2 text-sm list-disc pl-5">
              <li>Material kayu: jati, mahoni, pinus, atau request khusus</li>
              <li>Finishing natural, stain, atau cat sesuai preferensi</li>
              <li>Ukiran CNC tersedia untuk desain detail</li>
              <li>Cocok untuk interior aesthetic, boho, Japandi, rustic</li>
              <li>Produksi handcrafted dengan quality control ketat</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Cermin Kayu untuk Dinding dan Cermin Berdiri</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Selain cermin dinding berframe kayu, kami juga membuat <Link href="/catalog/standing-mirror-kayu" className="text-olive underline">standing mirror kayu</Link> untuk
              kamar tidur, ruang ganti, dan boutique. Jika Anda membutuhkan cermin berdiri dengan
              opsi ukuran custom, lihat koleksi <Link href="/catalog/standing-mirror" className="text-olive underline">standing mirror</Link> kami.
            </p>
          </section>

          <h2 className="font-display text-2xl mb-6">Available Cermin Kayu Products</h2>

          {products.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-surface rounded-lg border border-border-light">
              <p className="text-warm-gray mb-4">We make most cermin kayu custom to order.</p>
              <a
                href="https://wa.me/6281234480282?text=Halo%20Amoraga%20Creative%2C%20saya%20tertarik%20dengan%20cermin%20kayu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-olive text-cream rounded hover:bg-charcoal transition-colors"
              >
                Request Quote via WhatsApp
              </a>
            </div>
          )}

          <section className="mt-16 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Cermin Kayu</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Bagaimana cara merawat frame kayu pada cermin kayu?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Cukup dilap dengan kain kering atau sedikit lembap. Hindari paparan air
                  berlebih dan sinar matahari langsung agar finishing kayu tetap awet. Untuk noda
                  membandel, gunakan kain lembut tanpa bahan kimia keras.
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
