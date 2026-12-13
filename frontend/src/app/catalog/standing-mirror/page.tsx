import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Standing Mirror Custom Indonesia',
  description: 'Standing mirror untuk kamar tidur, ruang ganti, studio, dan boutique. Cermin berdiri custom frame kayu natural, produksi handcrafted di Tulungagung, pengiriman seluruh Indonesia.',
  alternates: { canonical: '/catalog/standing-mirror' },
  openGraph: {
    title: 'Standing Mirror Custom Indonesia | Amoraga Creative',
    description: 'Standing mirror custom dengan frame kayu natural. Produksi handcrafted di Tulungagung, Jawa Timur. Pengiriman ke Surabaya, Malang, Jakarta, dan seluruh Indonesia.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Apakah standing mirror kayu bisa dibuat custom ukuran?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Standing mirror kayu kami dibuat sesuai pesanan dengan tinggi 150-200 cm, dan ukuran di luar rentang itu bisa didiskusikan. Lebar dan ketebalan frame juga menyesuaikan ruangan Anda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Standing mirror ukuran berapa yang ideal?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Untuk kamar tidur, tinggi 150-160 cm biasanya cukup. Untuk ruang ganti, studio, dan boutique, tinggi 170-200 cm memberi pantulan tubuh yang lebih penuh. Ukuran khusus dapat disesuaikan dengan tinggi plafon dan lebar ruangan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kayu apa yang dipakai untuk frame standing mirror?', 
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kami memakai kayu solid pilihan, terutama jati dan mahoni, dengan finishing natural atau stain sesuai permintaan. Frame kayu solid membuat standing mirror lebih kokoh dan stabil dibanding frame tipis.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah standing mirror custom tersedia dengan lampu LED?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ya, tersedia opsi LED backlight sebagai tambahan. Lampu LED cocok untuk ruang ganti atau kamar tidur dan dipasang rapi di balik frame.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana pengiriman standing mirror ke luar kota?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Setiap standing mirror dikemas dengan packing kayu dan dikirim ke seluruh Indonesia, termasuk Kediri, Blitar, Trenggalek, Malang, dan Surabaya. Untuk area Tulungagung dan sekitarnya tersedia opsi pemasangan di tempat.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah standing mirror perlu dipasang di dinding?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tidak. Standing mirror berdiri sendiri dengan base kayu tebal yang stabil, jadi cukup disandarkan ke dinding dan mudah dipindahkan saat Anda menata ulang ruangan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah standing mirror cocok untuk ruangan kecil?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cocok, selama ukurannya tepat. Untuk ruangan kecil, tinggi 150–160 cm dengan lebar 50–60 cm biasanya cukup — cermin tetap memberi pantulan penuh tanpa memakan banyak tempat.',
      },
    },
  ],
}

export default async function StandingMirrorPage() {
  let products: any[] = []
  try {
    const allProducts = await fetchProducts()
    products = (Array.isArray(allProducts) ? allProducts : []).filter((product: any) =>
      /^standing mirror/i.test(product.category || '')
    )
  } catch (e) {}

  const itemListJsonLd = products.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Standing Mirror Amoraga Creative',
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
            <span className="text-charcoal">Standing Mirror</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Standing Mirror Custom Tulungagung</h1>
            <p className="text-warm-gray max-w-2xl">Cermin berdiri (standing mirror) adalah statement piece untuk kamar tidur, ruang ganti, atau boutique. Setiap unit kami kerjakan handcrafted dengan frame kayu solid, finishing natural, dan bisa custom tinggi sesuai kebutuhan.</p>
            <p className="text-charcoal max-w-2xl leading-relaxed mt-4">
              <strong>Jawaban singkat:</strong> standing mirror adalah cermin berdiri setinggi badan yang
              tidak perlu dipasang permanen di dinding — cukup disandarkan dengan base kayu yang stabil
              dan mudah dipindahkan. Amoraga Creative membuatnya custom di Tulungagung dengan frame kayu
              solid jati atau mahoni, tinggi 150–200 cm, opsi LED backlight, dan pengiriman packing kayu
              ke seluruh Indonesia. Lihat <Link href="/cermin-custom" className="text-olive underline">panduan cermin custom</Link> untuk memilih ukuran.
            </p>
          </header>

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-xl mb-4">Specifications & Options</h2>
            <ul className="text-warm-gray space-y-2 text-sm list-disc pl-5">
              <li>Frame kayu solid (jati, mahoni, atau sesuai permintaan)</li>
              <li>Tinggi 150cm hingga 200cm (custom tersedia)</li>
              <li>Base kayu tebal untuk stabilitas</li>
              <li>Opsi LED backlight (tambahan)</li>
              <li>Pengiriman seluruh Indonesia dengan packing kayu</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Standing Mirror Kayu — Frame Kayu Solid Handcrafted</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed mb-4">
              Standing mirror kayu adalah pilihan paling populer dari workshop kami. Frame kayu
              solid — jati atau mahoni — memberi kesan hangat dan kokoh, berbeda dengan frame
              logam atau plastik. Setiap standing mirror custom kami kerjakan tangan: kayu
              dipotong, diampelas, dan difinishing natural atau stain sesuai selera Anda, lalu
              dipadukan dengan kaca bening berkualitas tinggi.
            </p>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Sebagai produsen custom mirror Indonesia, kami melayani standing mirror custom
              untuk kamar tidur, ruang ganti, studio, hingga boutique. Ukuran standar 150–200
              cm, tetapi Anda bisa memesan ukuran khusus, menambah LED backlight, atau meminta
              finishing tertentu. Semua <Link href="/catalog/standing-mirror-kayu" className="text-olive underline">standing mirror kayu</Link> kami lolos quality control sebelum
              dikemas dengan packing kayu dan dikirim.
            </p>
          </section>


          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Standing Mirror untuk Kamar Tidur, Ruang Tamu, dan Boutique</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed mb-4">
              Standing mirror memberi Anda cermin setinggi badan yang fleksibel: mudah dipindahkan,
              tidak memerlukan pemasangan permanen di dinding, dan membantu ruangan terasa lebih
              terang. Di kamar tidur, standing mirror memudahkan Anda melihat tampilan penuh saat
              berpakaian. Di ruang tamu, cermin berdiri berframe kayu dapat menjadi elemen dekoratif
              yang mengisi sudut kosong. Untuk boutique dan studio, standing mirror membantu
              pelanggan melihat hasil fitting dengan nyaman.
            </p>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Kami melayani pesanan standing mirror untuk pelanggan di Tulungagung,{' '}
              <Link href="/cermin-custom-kediri" className="text-olive underline">Kediri</Link>,{' '}
              <Link href="/cermin-custom-blitar" className="text-olive underline">Blitar</Link>,{' '}
              <Link href="/cermin-custom-trenggalek" className="text-olive underline">Trenggalek</Link>,{' '}
              <Link href="/cermin-custom-malang" className="text-olive underline">Malang</Link>, dan{' '}
              <Link href="/cermin-custom-surabaya" className="text-olive underline">Surabaya</Link>,
              dengan pengiriman menggunakan packing kayu.
            </p>
          </section>

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-4">Cara Memilih Standing Mirror</h2>
            <div className="grid md:grid-cols-3 gap-6 text-sm leading-relaxed">
              <div>
                <h3 className="font-medium text-charcoal mb-2">Ukuran 150-160 cm</h3>
                <p className="text-warm-gray">Cocok untuk kamar tidur dan sudut ruangan yang tidak terlalu luas. Tetap memberi pantulan tubuh yang nyaman untuk berpakaian.</p>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-2">Ukuran 170-200 cm</h3>
                <p className="text-warm-gray">Pilihan untuk ruang ganti, studio, dan boutique yang membutuhkan pantulan lebih penuh dan kesan ruang yang lebih tinggi.</p>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-2">Frame kayu dan LED</h3>
                <p className="text-warm-gray">Frame kayu solid memberi tampilan natural dan stabil. Jika menginginkan karakter kayu yang lebih kuat, lihat <Link href="/catalog/standing-mirror-kayu" className="text-olive underline">standing mirror kayu</Link> kami.</p>
              </div>
            </div>
          </section>

          <h2 className="font-display text-2xl mb-6">Available Standing Mirror Products</h2>

          {products.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-surface rounded-lg border border-border-light">
              <p className="text-warm-gray mb-4">We make most standing mirror custom to order.</p>
              <a
                href="https://wa.me/6281234480282?text=Halo%20Amoraga%20Creative%2C%20saya%20tertarik%20dengan%20standing%20mirror"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-olive text-cream rounded hover:bg-charcoal transition-colors"
              >
                Request Quote via WhatsApp
              </a>
            </div>
          )}

          <section className="mt-16 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Standing Mirror</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Apakah standing mirror kayu bisa dibuat custom ukuran?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Bisa. Standing mirror kayu kami dibuat sesuai pesanan dengan tinggi 150–200 cm,
                  dan ukuran di luar rentang itu bisa didiskusikan. Lebar dan ketebalan frame juga
                  menyesuaikan ruangan Anda.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Standing mirror ukuran berapa yang ideal?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Untuk kamar tidur, tinggi 150–160 cm biasanya cukup. Untuk ruang ganti, studio,
                  dan boutique, tinggi 170–200 cm memberi pantulan tubuh yang lebih penuh. Ukuran
                  khusus dapat disesuaikan dengan tinggi plafon dan lebar ruangan.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Kayu apa yang dipakai untuk frame standing mirror?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Kami memakai kayu solid pilihan, terutama jati dan mahoni, dengan finishing
                  natural atau stain sesuai permintaan. Frame kayu solid membuat standing mirror
                  lebih kokoh dan stabil dibanding frame tipis.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah standing mirror custom tersedia dengan lampu LED?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Ya, tersedia opsi LED backlight sebagai tambahan. Lampu LED cocok untuk ruang
                  ganti atau kamar tidur dan dipasang rapi di balik frame.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bagaimana pengiriman standing mirror ke luar kota?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Setiap standing mirror dikemas dengan packing kayu dan dikirim ke seluruh
                  Indonesia, termasuk Kediri, Blitar, Trenggalek, Malang, dan Surabaya. Untuk area
                  Tulungagung dan sekitarnya tersedia opsi pemasangan di tempat.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah standing mirror perlu dipasang di dinding?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Tidak. Standing mirror berdiri sendiri dengan base kayu tebal yang stabil, jadi cukup disandarkan ke dinding dan mudah dipindahkan saat Anda menata ulang ruangan.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah standing mirror cocok untuk ruangan kecil?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cocok, selama ukurannya tepat. Untuk ruangan kecil, tinggi 150–160 cm dengan lebar 50–60 cm biasanya cukup — cermin tetap memberi pantulan penuh tanpa memakan banyak tempat.</p>
              </div>
            </div>
          </section>
          {itemListJsonLd && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd).replace(/</g, '\\u003c') }}
            />
          )}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        </div>
      </section>
    </Layout>
  )
}
