import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Cermin Custom Malang — Standing Mirror & Wall Mirror untuk Rumah dan Usaha',
  description: 'Cermin custom Malang dibuat sesuai pesanan di workshop Amoraga Creative, Tulungagung. Standing mirror, wall mirror, dan cermin kayu untuk rumah, kafe, dan boutique di Malang Raya.',
  alternates: { canonical: '/cermin-custom-malang' },
  openGraph: {
    title: 'Cermin Custom Malang | Amoraga Creative',
    description: 'Cermin custom Malang dibuat sesuai pesanan di workshop Amoraga Creative, Tulungagung. Standing mirror, wall mirror, dan cermin kayu untuk rumah, kafe, dan boutique di Malang Raya.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Bagaimana pengiriman cermin custom ke Malang dilakukan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pengiriman ke Malang dilakukan secara terjadwal dari Tulungagung dengan packing kayu. Karena jaraknya sekitar 110 km, kami memberi perhatian ekstra pada perlindungan kaca dan kestabilan frame selama perjalanan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah cermin custom Malang cocok untuk kafe dan boutique?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cocok. Cermin berukuran besar dan berbentuk khusus sering digunakan untuk memperluas kesan ruang, menjadi titik foto, atau melengkapi area fitting. Ukuran dan bentuk dapat disesuaikan dengan konsep interior usaha Anda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bisakah memesan cermin berukuran besar untuk pengiriman ke Malang?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa, dengan penyesuaian pada desain frame, metode packing, dan jadwal pengiriman. Sampaikan ukuran yang Anda inginkan agar kami dapat menilai kebutuhan produksi dan pengirimannya.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah standing mirror kayu bisa dikirim ke Malang?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Standing mirror kayu untuk Malang dikemas dengan packing kayu dan dikirim secara terjadwal dari Tulungagung. Ukuran dan finishing dapat disesuaikan dengan kebutuhan kamar, studio, atau boutique Anda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Berapa lama estimasi pengerjaan cermin custom Malang?', 
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Estimasi bergantung pada antrean produksi, tingkat kesulitan desain, dan jadwal pengiriman ke Malang. Kami menyampaikan estimasi tersebut saat konsultasi dan sebelum pesanan dikonfirmasi.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah cermin diperiksa sebelum dikirim ke Malang?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ya. Sebelum dikirim, setiap cermin melewati pemeriksaan permukaan kaca, sambungan frame, dan finishing, lalu dilindungi lapisan pengaman dan rangka kayu agar stabil selama perjalanan ke Malang.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana cara mengukur dinding untuk cermin custom Malang?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ukur lebar dinding, tinggi plafon, dan jarak pandang yang diinginkan, lalu sampaikan beserta foto ruangan saat konsultasi. Kami membantu menentukan ukuran yang proporsional — untuk standing mirror, tinggi 150–160 cm cocok untuk kamar tidur dan 170–200 cm untuk ruang ganti atau studio.',
      },
    },
  ],
}

export default async function CerminCustomMalangPage() {
  let products: any[] = []
  try {
    products = await fetchProducts()
  } catch (e) {}
  const featured = products.slice(9, 12)

  return (
    <Layout>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm text-warm-gray mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-olive">Home</Link>
            {" / "}
            <span className="text-charcoal">Cermin Custom Malang</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Cermin Custom Malang</h1>
            <p className="text-warm-gray max-w-2xl">
              Amoraga Creative melayani cermin custom Malang untuk rumah, apartemen, kafe, studio,
              dan boutique. Setiap cermin diproduksi handcrafted di Tulungagung dan dikirim ke
              Malang Raya dengan packing kayu.
            </p>
            <p className="text-charcoal max-w-2xl leading-relaxed mt-4">
              <strong>Jawaban singkat:</strong> cermin custom Malang dibuat sesuai pesanan di workshop
              Amoraga Creative, Tulungagung — sekitar 110 km dari Malang — dan dikirim terjadwal
              dengan packing kayu. Standing mirror 150–160 cm cocok untuk kamar dan apartemen,
              170–200 cm untuk boutique dan studio; wall mirror arch atau oval cocok untuk kafe.
            </p>
          </header>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Cermin Custom untuk Interior Malang Raya</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed mb-4">
              Malang berjarak sekitar 110 km dari workshop kami di Tulungagung. Untuk pelanggan di
              Malang, cermin custom memberi kebebasan menentukan ukuran dan bentuk yang tidak selalu
              tersedia pada produk siap pakai. Standing mirror dapat menjadi pelengkap kamar tidur
              atau ruang ganti, sedangkan wall mirror berukuran besar membantu kafe dan boutique
              menciptakan kesan ruang yang lebih terang dan luas.
            </p>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Pengiriman ke Malang kami jadwalkan dengan perhatian khusus pada packing. Kaca
              dilindungi lapisan pengaman dan rangka kayu agar tetap stabil selama perjalanan yang
              lebih jauh. Sebelum dikirim, setiap cermin melewati pemeriksaan permukaan kaca,
              sambungan frame, dan finishing.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-6">Pilihan Cermin Custom Malang</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Standing Mirror untuk Kamar dan Boutique</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cermin setinggi badan membantu pelanggan melihat tampilan penuh dan mudah dipindahkan. Lihat <Link href="/catalog/standing-mirror" className="text-olive underline">standing mirror</Link> custom kami.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Wall Mirror untuk Kafe dan Studio</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bentuk arch, oval, dan organik dapat memperkuat identitas interior usaha. Jelajahi <Link href="/catalog/wall-mirror" className="text-olive underline">wall mirror custom</Link> kami.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Cermin Kayu Natural</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Frame jati atau mahoni menghadirkan tekstur alami yang cocok untuk interior hangat. Lihat koleksi <Link href="/catalog/cermin-kayu" className="text-olive underline">cermin kayu</Link> kami, atau <Link href="/catalog/standing-mirror-kayu" className="text-olive underline">standing mirror kayu</Link> untuk cermin berdiri.</p>
              </div>
            </div>
          </section>

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-4">Kebutuhan Cermin Custom di Malang</h2>
            <div className="grid md:grid-cols-3 gap-6 text-sm leading-relaxed">
              <div>
                <h3 className="font-medium text-charcoal mb-2">Boutique dan ruang fitting</h3>
                <p className="text-warm-gray">Standing mirror berukuran besar membantu pelanggan melihat tampilan penuh dengan nyaman.</p>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-2">Kafe dan studio</h3>
                <p className="text-warm-gray">Wall mirror berbentuk arch, oval, atau organik dapat menjadi titik visual dan spot foto.</p>
              </div>
              <div>
                <h3 className="font-medium text-charcoal mb-2">Rumah dan apartemen</h3>
                <p className="text-warm-gray">Ukuran custom membantu cermin mengikuti lebar dinding, tinggi plafon, dan gaya interior.</p>
              </div>
            </div>
          </section>

          {featured.length > 0 && (
            <section className="mb-12">
              <h2 className="font-display text-2xl mb-6">Contoh Produk untuk Malang</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((product: any) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <p className="text-warm-gray text-sm mt-4">Ukuran dan finishing produk dapat disesuaikan. Lihat <Link href="/catalog" className="text-olive underline">katalog lengkap</Link> untuk referensi lain.</p>
            </section>
          )}

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Langkah Pemesanan ke Malang</h2>
            <ol className="text-warm-gray space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li><span className="font-medium text-charcoal">Konsultasi desain.</span> Sampaikan fungsi cermin, ukuran ruangan, dan referensi bentuk yang Anda inginkan.</li>
              <li><span className="font-medium text-charcoal">Konfirmasi material.</span> Pilih frame kayu, finishing, dan opsi LED atau ukuran khusus.</li>
              <li><span className="font-medium text-charcoal">Produksi dan pemeriksaan.</span> Cermin dibuat di Tulungagung lalu diperiksa sebelum masuk tahap packing.</li>
              <li><span className="font-medium text-charcoal">Pengiriman terjadwal.</span> Pesanan dikirim ke Malang dengan packing kayu yang disesuaikan untuk perjalanan jauh.</li>
            </ol>
          </section>

          <section className="mb-12 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Cermin Custom Malang</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Bagaimana pengiriman cermin custom ke Malang dilakukan?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Pengiriman ke Malang dilakukan secara terjadwal dari Tulungagung dengan packing kayu. Karena jaraknya sekitar 110 km, kami memberi perhatian ekstra pada perlindungan kaca dan kestabilan frame selama perjalanan.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah cermin custom Malang cocok untuk kafe dan boutique?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cocok. Cermin berukuran besar dan berbentuk khusus sering digunakan untuk memperluas kesan ruang, menjadi titik foto, atau melengkapi area fitting. Ukuran dan bentuk dapat disesuaikan dengan konsep interior usaha Anda.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bisakah memesan cermin berukuran besar untuk pengiriman ke Malang?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bisa, dengan penyesuaian pada desain frame, metode packing, dan jadwal pengiriman. Sampaikan ukuran yang Anda inginkan agar kami dapat menilai kebutuhan produksi dan pengirimannya.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah standing mirror kayu bisa dikirim ke Malang?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bisa. Standing mirror kayu untuk Malang dikemas dengan packing kayu dan dikirim secara terjadwal dari Tulungagung. Ukuran dan finishing dapat disesuaikan dengan kebutuhan kamar, studio, atau boutique Anda.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Berapa lama estimasi pengerjaan cermin custom Malang?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Estimasi bergantung pada antrean produksi, tingkat kesulitan desain, dan jadwal pengiriman ke Malang. Kami menyampaikan estimasi tersebut saat konsultasi dan sebelum pesanan dikonfirmasi.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah cermin diperiksa sebelum dikirim ke Malang?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Ya. Sebelum dikirim, setiap cermin melewati pemeriksaan permukaan kaca, sambungan frame, dan finishing, lalu dilindungi lapisan pengaman dan rangka kayu agar stabil selama perjalanan ke Malang.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bagaimana cara mengukur dinding untuk cermin custom Malang?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Ukur lebar dinding, tinggi plafon, dan jarak pandang yang diinginkan, lalu sampaikan beserta foto ruangan saat konsultasi. Kami membantu menentukan ukuran yang proporsional — untuk standing mirror, tinggi 150–160 cm cocok untuk kamar tidur dan 170–200 cm untuk ruang ganti atau studio.</p>
              </div>
            </div>
          </section>

          <p className="text-warm-gray text-sm leading-relaxed max-w-3xl mb-12">
            Untuk kebutuhan signage dan interior usaha, tersedia pula 
            <Link href="/jasa-cnc-laser" className="text-olive underline">jasa CNC router dan laser cutting untuk Malang</Link>
             — lengkap dengan daftar harga CNC, ukir, dan laser yang dapat diunduh.
          </p>

          <section className="mb-12 text-center bg-surface p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-3">Buat Cermin Custom untuk Malang</h2>
            <p className="text-warm-gray max-w-xl mx-auto mb-6">Ceritakan kebutuhan rumah atau usaha Anda. Kami bantu menentukan ukuran, bentuk, dan frame yang paling sesuai.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">Hubungi Kami</Link>
              <a href="https://wa.me/6281234480282?text=Halo%20Amoraga%20Creative%2C%20saya%20ingin%20memesan%20cermin%20custom%20untuk%20Malang" target="_blank" rel="noopener noreferrer" className="btn-secondary">Tanya via WhatsApp</a>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl mb-4">Area Layanan Lain</h2>
            <nav className="flex flex-wrap gap-3 text-sm" aria-label="Area layanan lain">
              <Link href="/cermin-custom-kediri" className="text-olive underline">Cermin Custom Kediri</Link>
              <Link href="/cermin-custom-blitar" className="text-olive underline">Cermin Custom Blitar</Link>
              <Link href="/cermin-custom-trenggalek" className="text-olive underline">Cermin Custom Trenggalek</Link>
              <Link href="/cermin-custom-surabaya" className="text-olive underline">Cermin Custom Surabaya</Link>
            </nav>
          </section>

          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        </div>
      </section>
    </Layout>
  )
}
