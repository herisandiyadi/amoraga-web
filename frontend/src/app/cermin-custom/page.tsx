import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Cermin Custom — Standing Mirror, Wall Mirror & Cermin Kayu',
  description: 'Cermin custom dibuat sesuai ukuran, bentuk, frame, dan finishing ruangan Anda. Standing mirror, wall mirror, dan cermin kayu handcrafted dari Tulungagung, pengiriman seluruh Indonesia.',
  alternates: { canonical: '/cermin-custom' },
  openGraph: {
    title: 'Cermin Custom | Amoraga Creative',
    description: 'Cermin custom dibuat sesuai ukuran, bentuk, frame, dan finishing ruangan Anda. Standing mirror, wall mirror, dan cermin kayu handcrafted dari Tulungagung, pengiriman seluruh Indonesia.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Apa itu cermin custom?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cermin custom adalah cermin yang dibuat sesuai pesanan, mulai dari ukuran, bentuk, frame, finishing, hingga opsi tambahan seperti LED backlight. Cermin custom cocok ketika ukuran siap pakai tidak sesuai dengan ruangan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana cara menentukan ukuran cermin custom?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ukur lebar dinding atau area penempatan, tinggi plafon, dan jarak pandang yang diinginkan. Untuk standing mirror, tinggi 150-160 cm cocok untuk kamar tidur, sedangkan 170-200 cm cocok untuk ruang ganti, studio, dan boutique.',
      },
    },
    {
      '@type': 'Question',
      name: 'Material apa saja yang tersedia untuk cermin custom?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Amoraga Creative menggunakan kaca bening berkualitas dengan frame kayu solid seperti jati dan mahoni. Finishing dapat dibuat natural, stain, atau cat sesuai gaya interior.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah cermin custom bisa dikirim ke luar Tulungagung?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Cermin custom dikemas dengan packing kayu dan dikirim ke Kediri, Blitar, Trenggalek, Malang, Surabaya, serta kota lain di Indonesia.',
      },
    },
  ],
}

export default async function CerminCustomPage() {
  let products: any[] = []
  try {
    products = await fetchProducts({ featured: true })
  } catch (e) {}
  const featured = (Array.isArray(products) ? products : []).slice(0, 3)

  return (
    <Layout>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm text-warm-gray mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-olive">Home</Link>
            {" / "}
            <span className="text-charcoal">Cermin Custom</span>
          </nav>

          <header className="mb-12">
            <h1 className="font-display text-4xl mb-4">Cermin Custom</h1>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Cermin custom Amoraga dibuat berdasarkan ukuran, bentuk, dan kebutuhan ruangan Anda,
              bukan stok massal. Setiap pesanan dikerjakan handcrafted di Tulungagung dengan kaca
              bening berkualitas, frame kayu solid, dan packing kayu untuk pengiriman ke seluruh
              Indonesia.
            </p>
            <p className="text-charcoal max-w-3xl leading-relaxed mt-4">
              <strong>Jawaban singkat:</strong> cermin custom adalah cermin yang dibuat sesuai
              pesanan — ukuran, bentuk, frame kayu, dan finishing disesuaikan dengan ruangan.
              Amoraga Creative mengerjakannya handcrafted di Tulungagung; standing mirror umumnya
              150–160 cm untuk kamar tidur dan 170–200 cm untuk ruang ganti atau studio, dengan
              opsi LED backlight. Pemesanan lewat WhatsApp, pengiriman memakai packing kayu.
            </p>
          </header>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-6">Jenis Cermin Custom</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Standing Mirror</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cermin berdiri setinggi badan untuk kamar tidur, ruang ganti, studio, dan boutique. Lihat <Link href="/catalog/standing-mirror" className="text-olive underline">standing mirror</Link> custom kami.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Standing Mirror Kayu</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Versi berframe kayu solid jati atau mahoni untuk interior natural. Jelajahi <Link href="/catalog/standing-mirror-kayu" className="text-olive underline">standing mirror kayu</Link> kami.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Wall Mirror</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cermin dinding berbentuk arch, oval, round, dan organik untuk rumah, kafe, dan studio. Lihat <Link href="/catalog/wall-mirror" className="text-olive underline">wall mirror custom</Link> kami.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Cermin Kayu</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Frame kayu natural dengan finishing handcrafted untuk interior hangat. Lihat koleksi <Link href="/catalog/cermin-kayu" className="text-olive underline">cermin kayu</Link> kami.</p>
              </div>
            </div>
          </section>

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-4">Cara Memilih Cermin Custom</h2>
            <div className="grid md:grid-cols-3 gap-6 text-sm leading-relaxed">
              <div>
                <h3 className="font-medium text-charcoal mb-2">Tentukan fungsi ruangan</h3>
                <p className="text-warm-gray">Standing mirror cocok untuk melihat tampilan penuh, sedangkan wall mirror cocok untuk memperluas kesan ruang dan menjadi elemen dekoratif.</p>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-2">Sesuaikan ukuran</h3>
                <p className="text-warm-gray">Ukur area penempatan dan tinggi plafon. Ukuran custom membantu cermin mengikuti proporsi ruangan, bukan sebaliknya.</p>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-2">Pilih frame dan finishing</h3>
                <p className="text-warm-gray">Frame jati atau mahoni dapat difinishing natural, stain, atau cat. Opsi LED backlight tersedia untuk kebutuhan tertentu.</p>
              </div>
            </div>
          </section>

          {featured.length > 0 && (
            <section className="mb-12">
              <h2 className="font-display text-2xl mb-6">Contoh Cermin Custom</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((product: any) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <p className="text-warm-gray text-sm mt-4">Ukuran, bentuk, dan finishing produk dapat disesuaikan. Lihat <Link href="/catalog" className="text-olive underline">katalog lengkap</Link> untuk referensi lain.</p>
            </section>
          )}

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Proses Pemesanan Cermin Custom</h2>
            <ol className="text-warm-gray space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li><span className="font-medium text-charcoal">Konsultasi kebutuhan.</span> Sampaikan fungsi cermin, ukuran ruangan, dan referensi bentuk yang Anda inginkan.</li>
              <li><span className="font-medium text-charcoal">Konfirmasi desain.</span> Pilih material frame, finishing, dan opsi tambahan seperti LED backlight.</li>
              <li><span className="font-medium text-charcoal">Produksi handcrafted.</span> Cermin dipotong, dibingkai, dan difinishing di workshop Tulungagung dengan pemeriksaan kualitas.</li>
              <li><span className="font-medium text-charcoal">Packing dan pengiriman.</span> Pesanan dikemas dengan packing kayu dan dikirim ke alamat Anda.</li>
            </ol>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Pengiriman Cermin Custom</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Workshop kami berada di Tulungagung, Jawa Timur. Kami melayani pengiriman cermin custom
              ke <Link href="/cermin-custom-kediri" className="text-olive underline">Kediri</Link>,{' '}
              <Link href="/cermin-custom-blitar" className="text-olive underline">Blitar</Link>,{' '}
              <Link href="/cermin-custom-trenggalek" className="text-olive underline">Trenggalek</Link>,{' '}
              <Link href="/cermin-custom-malang" className="text-olive underline">Malang</Link>, dan{' '}
              <Link href="/cermin-custom-surabaya" className="text-olive underline">Surabaya</Link>, serta kota lain di Indonesia.
            </p>
          </section>

          <section className="mb-12 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Cermin Custom</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Apa itu cermin custom?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cermin custom adalah cermin yang dibuat sesuai pesanan, mulai dari ukuran, bentuk, frame, finishing, hingga opsi tambahan seperti LED backlight. Cermin custom cocok ketika ukuran siap pakai tidak sesuai dengan ruangan.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bagaimana cara menentukan ukuran cermin custom?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Ukur lebar dinding atau area penempatan, tinggi plafon, dan jarak pandang yang diinginkan. Untuk standing mirror, tinggi 150–160 cm cocok untuk kamar tidur, sedangkan 170–200 cm cocok untuk ruang ganti, studio, dan boutique.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Material apa saja yang tersedia untuk cermin custom?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Amoraga Creative menggunakan kaca bening berkualitas dengan frame kayu solid seperti jati dan mahoni. Finishing dapat dibuat natural, stain, atau cat sesuai gaya interior.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah cermin custom bisa dikirim ke luar Tulungagung?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bisa. Cermin custom dikemas dengan packing kayu dan dikirim ke Kediri, Blitar, Trenggalek, Malang, Surabaya, serta kota lain di Indonesia.</p>
              </div>
            </div>
          </section>

          <section className="mb-12 text-center bg-surface p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-3">Buat Cermin Custom Sesuai Ruangan Anda</h2>
            <p className="text-warm-gray max-w-xl mx-auto mb-6">Ceritakan ukuran dan kebutuhan ruangan Anda. Kami bantu menentukan bentuk, frame, dan finishing yang paling sesuai.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">Hubungi Kami</Link>
              <a href="https://wa.me/6281234480282?text=Halo%20Amoraga%20Creative%2C%20saya%20ingin%20memesan%20cermin%20custom" target="_blank" rel="noopener noreferrer" className="btn-secondary">Tanya via WhatsApp</a>
            </div>
          </section>

          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        </div>
      </section>
    </Layout>
  )
}
