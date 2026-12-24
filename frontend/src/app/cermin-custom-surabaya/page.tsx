import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Cermin Custom Surabaya — Cermin Handcrafted untuk Rumah dan Bisnis',
  description: 'Pesan cermin custom Surabaya dari workshop Amoraga Creative di Tulungagung. Standing mirror, wall mirror, dan cermin kayu handcrafted dengan pengiriman ekspedisi dan packing kayu.',
  alternates: { canonical: '/cermin-custom-surabaya' },
  openGraph: {
    title: 'Cermin Custom Surabaya | Amoraga Creative',
    description: 'Pesan cermin custom Surabaya dari workshop Amoraga Creative di Tulungagung. Standing mirror, wall mirror, dan cermin kayu handcrafted dengan pengiriman ekspedisi dan packing kayu.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Bagaimana pengiriman cermin custom ke Surabaya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pengiriman ke Surabaya dilakukan melalui ekspedisi dengan packing kayu. Surabaya berjarak sekitar 160 km dari Tulungagung, sehingga cermin dikemas untuk melindungi kaca dan frame selama proses pengiriman jarak jauh.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah Amoraga melayani pesanan cermin untuk bisnis di Surabaya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ya. Kami melayani kebutuhan rumah, kafe, boutique, studio, salon, dan bisnis lain yang membutuhkan cermin dengan ukuran atau bentuk khusus. Kebutuhan jumlah dan desain dapat dibicarakan saat konsultasi.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bisakah cermin custom Surabaya dibuat mengikuti ukuran dinding tertentu?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Sampaikan ukuran dinding, posisi furnitur, dan referensi desain agar kami membantu menentukan dimensi cermin yang proporsional. Bentuk, frame, dan finishing juga dapat disesuaikan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apa yang perlu disiapkan sebelum memesan cermin custom Surabaya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Siapkan perkiraan ukuran, lokasi penempatan, dan referensi model yang Anda sukai. Informasi tersebut membantu kami membahas material, metode packing, dan estimasi pengiriman sebelum produksi dimulai.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah standing mirror kayu bisa dikirim ke Surabaya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Standing mirror kayu dikemas dengan packing kayu dan dikirim via ekspedisi ke Surabaya; ukuran 150x50, 150x60, dan 160x60 cm paling umum, dengan finishing natural atau stain sesuai interior Anda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Berapa lama pengiriman cermin custom ke Surabaya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Waktu pengiriman mengikuti antrean produksi dan jadwal ekspedisi. Estimasi produksi dan pengiriman kami sampaikan saat konsultasi dan sebelum pesanan dikonfirmasi, agar Anda bisa merencanakan jadwal penerimaan.',
      },
    },
  ],
}

export default async function CerminCustomSurabayaPage() {
  let products: any[] = []
  try {
    products = await fetchProducts()
  } catch (e) {}
  const featured = products.slice(12, 15)

  return (
    <Layout>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm text-warm-gray mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-olive">Home</Link>
            {" / "}
            <span className="text-charcoal">Cermin Custom Surabaya</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Cermin Custom Surabaya</h1>
            <p className="text-warm-gray max-w-2xl">
              Amoraga Creative melayani pemesanan cermin custom Surabaya untuk rumah dan bisnis.
              Cermin diproduksi handcrafted di workshop Tulungagung, kemudian dikirim ke Surabaya
              melalui ekspedisi dengan packing kayu.
            </p>
            <p className="text-charcoal max-w-2xl leading-relaxed mt-4">
              <strong>Jawaban singkat:</strong> cermin custom Surabaya dibuat sesuai pesanan di workshop
              Amoraga Creative, Tulungagung — sekitar 160 km dari Surabaya — dan dikirim via ekspedisi
              dengan packing kayu. Standing mirror, wall mirror, dan cermin kayu tersedia untuk rumah,
              kafe, boutique, dan studio; ukuran dan finishing disesuaikan dengan dinding Anda.
            </p>
          </header>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Cermin Pesanan untuk Rumah dan Bisnis Surabaya</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed mb-4">
              Surabaya berjarak sekitar 160 km dari Tulungagung. Meskipun pengirimannya lebih jauh,
              pelanggan Surabaya tetap dapat memesan cermin dengan ukuran dan bentuk yang dibuat
              khusus untuk ruangan mereka. Cermin custom membantu menyesuaikan proporsi dinding,
              konsep interior, dan kebutuhan fungsi yang sulit dipenuhi produk standar.
            </p>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Untuk kebutuhan bisnis, cermin dapat dirancang sebagai elemen dekoratif utama, pelengkap
              area fitting, atau bagian dari konsep visual kafe dan studio. Setiap pesanan dikerjakan
              berdasarkan diskusi desain, lalu melewati quality control dan pengemasan kayu sebelum
              diserahkan kepada ekspedisi.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-6">Kategori Cermin Custom Surabaya</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Standing Mirror</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cermin berdiri untuk kamar, ruang ganti, boutique, dan studio. Lihat pilihan <Link href="/catalog/standing-mirror" className="text-olive underline">standing mirror</Link> custom kami.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Wall Mirror Custom</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cermin dinding dengan bentuk dan ukuran mengikuti dinding Anda. Jelajahi <Link href="/catalog/wall-mirror" className="text-olive underline">wall mirror custom</Link> kami.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Cermin Kayu</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bingkai kayu solid jati atau mahoni dengan finishing sesuai interior. Lihat koleksi <Link href="/catalog/cermin-kayu" className="text-olive underline">cermin kayu</Link> handcrafted kami, atau <Link href="/catalog/standing-mirror-kayu" className="text-olive underline">standing mirror kayu</Link>.</p>
              </div>
            </div>
          </section>

          {featured.length > 0 && (
            <section className="mb-12">
              <h2 className="font-display text-2xl mb-6">Contoh Produk Cermin Custom</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((product: any) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <p className="text-warm-gray text-sm mt-4">Produk dapat dijadikan referensi desain sebelum ukuran dan finishing disesuaikan. Lihat <Link href="/catalog" className="text-olive underline">katalog lengkap</Link> kami.</p>
            </section>
          )}

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Langkah Pemesanan ke Surabaya</h2>
            <ol className="text-warm-gray space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li><span className="font-medium text-charcoal">Konsultasi kebutuhan.</span> Sampaikan ukuran, fungsi, dan referensi desain cermin yang Anda inginkan.</li>
              <li><span className="font-medium text-charcoal">Tentukan spesifikasi.</span> Pilih bentuk, frame, finishing, dan opsi tambahan seperti LED backlight.</li>
              <li><span className="font-medium text-charcoal">Produksi dan QC.</span> Cermin dibuat di Tulungagung dan diperiksa sebelum dikemas.</li>
              <li><span className="font-medium text-charcoal">Kirim via ekspedisi.</span> Pesanan dikemas dengan packing kayu dan dikirim ke alamat Anda di Surabaya.</li>
            </ol>
          </section>

          <section className="mb-12 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Cermin Custom Surabaya</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Bagaimana pengiriman cermin custom ke Surabaya?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Pengiriman ke Surabaya dilakukan melalui ekspedisi dengan packing kayu. Surabaya berjarak sekitar 160 km dari Tulungagung, sehingga cermin dikemas untuk melindungi kaca dan frame selama proses pengiriman jarak jauh.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah Amoraga melayani pesanan cermin untuk bisnis di Surabaya?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Ya. Kami melayani kebutuhan rumah, kafe, boutique, studio, salon, dan bisnis lain yang membutuhkan cermin dengan ukuran atau bentuk khusus. Kebutuhan jumlah dan desain dapat dibicarakan saat konsultasi.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bisakah cermin custom Surabaya dibuat mengikuti ukuran dinding tertentu?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bisa. Sampaikan ukuran dinding, posisi furnitur, dan referensi desain agar kami membantu menentukan dimensi cermin yang proporsional. Bentuk, frame, dan finishing juga dapat disesuaikan.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apa yang perlu disiapkan sebelum memesan cermin custom Surabaya?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Siapkan perkiraan ukuran, lokasi penempatan, dan referensi model yang Anda sukai. Informasi tersebut membantu kami membahas material, metode packing, dan estimasi pengiriman sebelum produksi dimulai.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah standing mirror kayu bisa dikirim ke Surabaya?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bisa. Standing mirror kayu dikemas dengan packing kayu dan dikirim via ekspedisi ke Surabaya; ukuran 150x50, 150x60, dan 160x60 cm paling umum, dengan finishing natural atau stain sesuai interior Anda.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Berapa lama pengiriman cermin custom ke Surabaya?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Waktu pengiriman mengikuti antrean produksi dan jadwal ekspedisi. Estimasi produksi dan pengiriman kami sampaikan saat konsultasi dan sebelum pesanan dikonfirmasi, agar Anda bisa merencanakan jadwal penerimaan.</p>
              </div>
            </div>
          </section>

          <p className="text-warm-gray text-sm leading-relaxed max-w-3xl mb-12">
            Selain cermin pesanan, kami juga melayani 
            <Link href="/jasa-cnc-laser" className="text-olive underline">jasa laser cutting dan marking metal untuk Surabaya</Link>
             — lengkap dengan daftar harga CNC, ukir, dan laser yang dapat diunduh.
          </p>

          <section className="mb-12 text-center bg-surface p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-3">Pesan Cermin Custom Surabaya</h2>
            <p className="text-warm-gray max-w-xl mx-auto mb-6">Sampaikan kebutuhan rumah atau bisnis Anda. Kami bantu wujudkan cermin custom dari workshop Tulungagung.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">Hubungi Kami</Link>
              <a href="https://wa.me/6281234480282?text=Halo%20Amoraga%20Creative%2C%20saya%20ingin%20memesan%20cermin%20custom%20untuk%20Surabaya" target="_blank" rel="noopener noreferrer" className="btn-secondary">Tanya via WhatsApp</a>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl mb-4">Area Layanan Lain</h2>
            <nav className="flex flex-wrap gap-3 text-sm" aria-label="Area layanan lain">
              <Link href="/cermin-custom-kediri" className="text-olive underline">Cermin Custom Kediri</Link>
              <Link href="/cermin-custom-blitar" className="text-olive underline">Cermin Custom Blitar</Link>
              <Link href="/cermin-custom-trenggalek" className="text-olive underline">Cermin Custom Trenggalek</Link>
              <Link href="/cermin-custom-malang" className="text-olive underline">Cermin Custom Malang</Link>
            </nav>
          </section>

          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        </div>
      </section>
    </Layout>
  )
}
