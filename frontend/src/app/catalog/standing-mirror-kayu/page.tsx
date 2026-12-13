import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Standing Mirror Kayu Custom — Frame Kayu Solid Handcrafted',
  description: 'Standing mirror kayu custom dengan frame kayu solid jati dan mahoni. Dibuat handcrafted di Tulungagung, tersedia ukuran custom dan opsi LED backlight.',
  alternates: { canonical: '/catalog/standing-mirror-kayu' },
  openGraph: {
    title: 'Standing Mirror Kayu Custom | Amoraga Creative',
    description: 'Standing mirror kayu custom dengan frame kayu solid jati dan mahoni. Dibuat handcrafted di Tulungagung, tersedia ukuran custom dan opsi LED backlight.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Apa keunggulan standing mirror kayu dibanding frame logam?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Frame kayu solid memberi tampilan yang lebih hangat dan natural, sekaligus terasa kokoh saat cermin digunakan setiap hari. Serat kayu juga membuat setiap standing mirror kayu memiliki karakter visual yang berbeda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Jenis kayu apa yang digunakan untuk standing mirror kayu Amoraga?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kami terutama menggunakan kayu solid jati dan mahoni. Finishing dapat dibuat natural untuk menonjolkan serat kayu, atau stain dan cat sesuai warna interior Anda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah standing mirror kayu bisa dibuat dengan ukuran khusus?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Ukuran umum standing mirror kayu kami berada pada kisaran tinggi 150–200 cm, dan ukuran khusus dapat dibicarakan mengikuti tinggi plafon serta kebutuhan ruangan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Standing mirror kayu cocok untuk ruangan apa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Standing mirror kayu cocok untuk kamar tidur, ruang ganti, studio, dan boutique. Frame kayu solid memberi kesan hangat dan menyatu dengan interior natural, Japandi, Scandinavian, maupun klasik.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah standing mirror kayu bisa dikirim ke Malang dan Surabaya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Standing mirror kayu dikemas dengan packing kayu dan dapat dikirim ke Malang, Surabaya, Kediri, Blitar, Trenggalek, serta kota lain di Indonesia.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana cara merawat frame standing mirror kayu?', 
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bersihkan frame dengan kain lembut yang sedikit lembap, lalu keringkan. Hindari cairan pembersih keras dan paparan air berlebihan agar finishing kayu tetap terjaga.',
      },
    },
  ],
}

export default async function StandingMirrorKayuPage() {
  let products: any[] = []
  try {
    const allProducts = await fetchProducts()
    products = (Array.isArray(allProducts) ? allProducts : []).filter((product: any) =>
      /kayu/i.test(`${product.name || ''} ${product.category || ''}`)
    )
  } catch (e) {}

  const itemListJsonLd = products.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Standing Mirror Kayu Amoraga Creative',
    itemListElement: products.map((product: any, index: number) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.name,
      url: `https://amoraga.co.id/products/${product.id}`,
    })),
  } : null

  return (
    <Layout>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm text-warm-gray mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-olive">Home</Link>
            {" / "}
            <Link href="/catalog" className="hover:text-olive">Catalog</Link>
            {" / "}
            <Link href="/catalog/standing-mirror" className="hover:text-olive">Standing Mirror</Link>
            {" / "}
            <span className="text-charcoal">Standing Mirror Kayu</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Standing Mirror Kayu Custom</h1>
            <p className="text-warm-gray max-w-2xl">
              Standing mirror kayu Amoraga dibuat dengan frame kayu solid dan kaca bening berkualitas.
              Setiap unit dikerjakan handcrafted di Tulungagung dan dapat disesuaikan ukuran, bentuk,
              serta finishingnya.
            </p>
          </header>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Frame Kayu Solid untuk Cermin Berdiri</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed mb-4">
              Standing mirror kayu adalah pilihan bagi Anda yang menginginkan cermin setinggi badan
              dengan karakter alami. Frame kayu solid jati atau mahoni memberi kesan hangat, kokoh,
              dan menyatu dengan interior bergaya natural, Japandi, Scandinavian, maupun klasik.
              Berbeda dari frame tipis, bingkai kayu yang dibuat khusus dapat disesuaikan ketebalan
              dan proporsinya dengan ukuran kaca.
            </p>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Model yang tersedia mencakup bentuk oval, round, square, dan wave. Anda juga dapat
              meminta tinggi khusus, finishing natural atau stain, serta opsi LED backlight untuk
              kamar tidur dan ruang ganti. Untuk pilihan model berdiri lainnya, lihat halaman{' '}
              <Link href="/catalog/standing-mirror" className="text-olive underline">standing mirror</Link> kami.
            </p>
          </section>

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-xl mb-4">Spesifikasi dan Opsi</h2>
            <ul className="text-warm-gray space-y-2 text-sm list-disc pl-5">
              <li>Frame kayu solid jati atau mahoni</li>
              <li>Bentuk oval, round, square, dan wave</li>
              <li>Tinggi umum 150–200 cm, ukuran khusus tersedia</li>
              <li>Finishing natural, stain, atau cat sesuai permintaan</li>
              <li>Opsi LED backlight sebagai tambahan</li>
              <li>Pengiriman dengan packing kayu ke seluruh Indonesia</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Panduan Ukuran Standing Mirror Kayu</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm leading-relaxed">
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">150 x 50 cm</h3>
                <p className="text-warm-gray">Ringkas untuk kamar tidur dan sudut ruangan yang terbatas.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">150 x 60 cm</h3>
                <p className="text-warm-gray">Lebar lebih nyaman untuk melihat tampilan harian dan outfit.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">160 x 60 cm</h3>
                <p className="text-warm-gray">Seimbang untuk ruang ganti, studio, dan boutique kecil.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">180-200 cm custom</h3>
                <p className="text-warm-gray">Untuk plafon tinggi dan area fitting yang membutuhkan pantulan penuh.</p>
              </div>
            </div>
            <p className="text-warm-gray max-w-3xl leading-relaxed mt-5">
              Pengiriman standing mirror kayu tersedia untuk <Link href="/cermin-custom-malang" className="text-olive underline">Malang</Link>,{' '}
              <Link href="/cermin-custom-surabaya" className="text-olive underline">Surabaya</Link>, Kediri, Blitar, dan Trenggalek dengan packing kayu.
            </p>
          </section>

          <h2 className="font-display text-2xl mb-6">Produk Standing Mirror Kayu</h2>
          {products.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-surface rounded-lg border border-border-light">
              <p className="text-warm-gray mb-4">Standing mirror kayu kami dibuat sesuai pesanan.</p>
              <Link href="/contact" className="inline-block px-6 py-3 bg-olive text-cream rounded hover:bg-charcoal transition-colors">
                Konsultasikan Pesanan
              </Link>
            </div>
          )}

          <section className="mt-16 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Standing Mirror Kayu</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Apa keunggulan standing mirror kayu dibanding frame logam?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Frame kayu solid memberi tampilan yang lebih hangat dan natural, sekaligus terasa kokoh saat cermin digunakan setiap hari. Serat kayu juga membuat setiap standing mirror kayu memiliki karakter visual yang berbeda.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Jenis kayu apa yang digunakan untuk standing mirror kayu Amoraga?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Kami terutama menggunakan kayu solid jati dan mahoni. Finishing dapat dibuat natural untuk menonjolkan serat kayu, atau stain dan cat sesuai warna interior Anda.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah standing mirror kayu bisa dibuat dengan ukuran khusus?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bisa. Ukuran umum standing mirror kayu kami berada pada kisaran tinggi 150–200 cm, dan ukuran khusus dapat dibicarakan mengikuti tinggi plafon serta kebutuhan ruangan.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Standing mirror kayu cocok untuk ruangan apa?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Standing mirror kayu cocok untuk kamar tidur, ruang ganti, studio, dan boutique. Frame kayu solid memberi kesan hangat dan menyatu dengan interior natural, Japandi, Scandinavian, maupun klasik.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah standing mirror kayu bisa dikirim ke Malang dan Surabaya?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bisa. Standing mirror kayu dikemas dengan packing kayu dan dapat dikirim ke Malang, Surabaya, Kediri, Blitar, Trenggalek, serta kota lain di Indonesia.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bagaimana cara merawat frame standing mirror kayu?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bersihkan frame dengan kain lembut yang sedikit lembap, lalu keringkan. Hindari cairan pembersih keras dan paparan air berlebihan agar finishing kayu tetap terjaga.</p>
              </div>
            </div>
          </section>

          {itemListJsonLd && (
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd).replace(/</g, '\\u003c') }} />
          )}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        </div>
      </section>
    </Layout>
  )
}
