import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Cermin Custom Kediri — Standing Mirror & Wall Mirror Handcrafted',
  description: 'Cermin custom Kediri dibuat sesuai pesanan di workshop Amoraga Creative, Tulungagung. Standing mirror, wall mirror, dan cermin kayu handcrafted dengan pengiriman aman ke Kediri.',
  alternates: { canonical: '/cermin-custom-kediri' },
  openGraph: {
    title: 'Cermin Custom Kediri | Amoraga Creative',
    description: 'Cermin custom Kediri dibuat sesuai pesanan di workshop Amoraga Creative, Tulungagung. Standing mirror, wall mirror, dan cermin kayu handcrafted dengan pengiriman aman ke Kediri.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Berapa ongkir cermin custom ke Kediri?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Biaya pengiriman ke Kediri menyesuaikan ukuran cermin dan alamat tujuan. Kediri hanya sekitar 45 km dari workshop kami di Tulungagung, sehingga ongkirnya relatif ringan dibanding kota yang lebih jauh. Estimasi ongkir kami sampaikan saat Anda berkonsultasi sebelum memesan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah cermin custom Kediri bisa dipasang langsung di tempat?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Karena jarak Tulungagung–Kediri dekat, kami menyediakan opsi pengiriman sekaligus pemasangan di tempat untuk area Kediri. Untuk cermin dinding berukuran besar, pemasangan oleh tim kami membantu memastikan cermin terpasang kokoh dan aman.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bisakah saya memesan cermin dengan ukuran dan bentuk khusus untuk rumah di Kediri?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Semua cermin kami dibuat sesuai pesanan — ukuran, bentuk (bulat, oval, arch, atau persegi), jenis frame, dan finishing dapat disesuaikan dengan ruangan Anda. Sampaikan kebutuhan Anda, kami bantu menentukan desain yang paling cocok.',
      },
    },
    {
      '@type': 'Question',
      name: 'Berapa lama pengerjaan dan pengiriman cermin custom ke Kediri?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Waktu pengerjaan mengikuti antrean produksi di workshop kami, dan pengiriman ke Kediri termasuk yang tercepat karena jaraknya dekat. Estimasi waktu produksi dan pengiriman kami sampaikan secara jelas saat Anda memesan, sebelum pembayaran dilakukan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Standing mirror ukuran berapa yang paling sering dipesan di Kediri?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Untuk kamar tidur, tinggi 150–160 cm paling sering dipesan; untuk ruang ganti, studio, dan boutique, tinggi 170–200 cm memberi pantulan lebih penuh. Lebar dan finishing frame dapat disesuaikan dengan ruangan Anda.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah cermin custom Kediri cocok untuk kafe dan salon?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Cocok. Cermin dinding berukuran besar atau standing mirror dapat menjadi elemen dekoratif sekaligus fungsional untuk kafe dan salon di Kediri — bentuk, ukuran, dan finishing dibuat mengikuti konsep interior usaha Anda.',
      },
    },
  ],
}

export default async function CerminCustomKediriPage() {
  let products: any[] = []
  try {
    products = await fetchProducts()
  } catch (e) {}
  const featured = products.slice(0, 3)

  return (
    <Layout>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm text-warm-gray mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-olive">Home</Link>
            {" / "}
            <span className="text-charcoal">Cermin Custom Kediri</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Cermin Custom Kediri</h1>
            <p className="text-warm-gray max-w-2xl">
              Amoraga Creative melayani pemesanan cermin custom untuk pelanggan di Kediri dan
              sekitarnya. Setiap cermin dibuat sesuai pesanan di workshop kami di Tulungagung —
              bukan stok massal — lalu dikirim ke Kediri dengan packing kayu yang aman.
            </p>
            <p className="text-charcoal max-w-2xl leading-relaxed mt-4">
              <strong>Jawaban singkat:</strong> cermin custom Kediri adalah cermin yang dibuat sesuai
              pesanan di workshop Amoraga Creative, Tulungagung — sekitar 45 km dari Kediri — lalu
              dikirim dengan packing kayu. Standing mirror 150–160 cm cocok untuk kamar tidur,
              170–200 cm untuk ruang ganti dan usaha; pemesanan lewat WhatsApp, dengan opsi
              pemasangan di tempat untuk area Kediri.
            </p>
          </header>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Layanan Cermin Custom untuk Kediri</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed mb-4">
              Kediri berada sekitar 45 km dari workshop kami di Tulungagung, menjadikannya salah
              satu area layanan terdekat kami. Pelanggan di Kediri memesan cermin custom untuk
              kebutuhan yang beragam: cermin setinggi badan untuk kamar tidur, cermin dekoratif
              untuk ruang tamu, hingga cermin dinding untuk kafe dan salon. Karena dibuat
              berdasarkan pesanan, ukuran dan bentuk cermin bisa mengikuti persis dinding atau
              sudut ruangan Anda.
            </p>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Kedekatan jarak ini juga membuat prosesnya praktis: konsultasi desain bisa dilakukan
              secara online, produksi dikerjakan pengrajin kami di Tulungagung, dan pengiriman ke
              Kediri relatif cepat. Untuk cermin berukuran besar, kami juga menyediakan opsi
              pemasangan di tempat agar Anda tidak perlu repot memasangnya sendiri.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-6">Kategori Cermin Custom</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Standing Mirror</h3>
                <p className="text-warm-gray text-sm leading-relaxed mb-3">
                  Cermin berdiri setinggi badan untuk kamar tidur dan ruang ganti, dengan frame
                  kayu solid dan opsi LED backlight. Lihat pilihan{' '}
                  <Link href="/catalog/standing-mirror" className="text-olive underline">standing mirror</Link>{' '}
                  custom kami.
                </p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Wall Mirror Custom</h3>
                <p className="text-warm-gray text-sm leading-relaxed mb-3">
                  Cermin dinding dekoratif berbentuk bulat, oval, arch, atau irregular untuk ruang
                  tamu, kamar mandi, dan area usaha. Jelajahi koleksi{' '}
                  <Link href="/catalog/wall-mirror" className="text-olive underline">wall mirror custom</Link>{' '}
                  kami.
                </p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Cermin Kayu</h3>
                <p className="text-warm-gray text-sm leading-relaxed mb-3">
                  Cermin berbingkai kayu jati dan mahoni dengan finishing natural atau stain,
                  dikerjakan handcrafted oleh pengrajin Tulungagung. Lihat koleksi{' '}
                  <Link href="/catalog/cermin-kayu" className="text-olive underline">cermin kayu</Link>{' '}
                  kami, atau <Link href="/catalog/standing-mirror-kayu" className="text-olive underline">standing mirror kayu</Link>.
                </p>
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
              <p className="text-warm-gray text-sm mt-4">
                Semua produk dapat dipesan dengan ukuran dan finishing custom. Lihat{' '}
                <Link href="/catalog" className="text-olive underline">katalog lengkap</Link> kami.
              </p>
            </section>
          )}

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Cara Memesan Cermin Custom Kediri</h2>
            <ol className="text-warm-gray space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li><span className="font-medium text-charcoal">Konsultasi.</span> Sampaikan kebutuhan Anda — ukuran, bentuk, dan gaya ruangan — melalui halaman kontak atau WhatsApp.</li>
              <li><span className="font-medium text-charcoal">Pilih material dan frame.</span> Tentukan jenis kayu, finishing, dan opsi tambahan seperti LED backlight.</li>
              <li><span className="font-medium text-charcoal">Produksi.</span> Cermin dikerjakan handcrafted di workshop Tulungagung dengan quality control di setiap tahap.</li>
              <li><span className="font-medium text-charcoal">Pengiriman ke Kediri.</span> Cermin dikemas dengan packing kayu dan dikirim ke alamat Anda, dengan opsi pemasangan di tempat.</li>
            </ol>
          </section>

          <section className="mb-12 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Cermin Custom Kediri</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Berapa ongkir cermin custom ke Kediri?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Biaya pengiriman ke Kediri menyesuaikan ukuran cermin dan alamat tujuan. Kediri
                  hanya sekitar 45 km dari workshop kami di Tulungagung, sehingga ongkirnya relatif
                  ringan dibanding kota yang lebih jauh. Estimasi ongkir kami sampaikan saat Anda
                  berkonsultasi sebelum memesan.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah cermin custom Kediri bisa dipasang langsung di tempat?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Bisa. Karena jarak Tulungagung–Kediri dekat, kami menyediakan opsi pengiriman
                  sekaligus pemasangan di tempat untuk area Kediri. Untuk cermin dinding berukuran
                  besar, pemasangan oleh tim kami membantu memastikan cermin terpasang kokoh dan aman.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bisakah saya memesan cermin dengan ukuran dan bentuk khusus untuk rumah di Kediri?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Bisa. Semua cermin kami dibuat sesuai pesanan — ukuran, bentuk (bulat, oval, arch,
                  atau persegi), jenis frame, dan finishing dapat disesuaikan dengan ruangan Anda.
                  Sampaikan kebutuhan Anda, kami bantu menentukan desain yang paling cocok.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Berapa lama pengerjaan dan pengiriman cermin custom ke Kediri?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Waktu pengerjaan mengikuti antrean produksi di workshop kami, dan pengiriman ke
                  Kediri termasuk yang tercepat karena jaraknya dekat. Estimasi waktu produksi dan
                  pengiriman kami sampaikan secara jelas saat Anda memesan, sebelum pembayaran dilakukan.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Standing mirror ukuran berapa yang paling sering dipesan di Kediri?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Untuk kamar tidur, tinggi 150–160 cm paling sering dipesan; untuk ruang ganti, studio, dan boutique, tinggi 170–200 cm memberi pantulan lebih penuh. Lebar dan finishing frame dapat disesuaikan dengan ruangan Anda.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah cermin custom Kediri cocok untuk kafe dan salon?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cocok. Cermin dinding berukuran besar atau standing mirror dapat menjadi elemen dekoratif sekaligus fungsional untuk kafe dan salon di Kediri — bentuk, ukuran, dan finishing dibuat mengikuti konsep interior usaha Anda.</p>
              </div>
            </div>
          </section>

          <p className="text-warm-gray text-sm leading-relaxed max-w-3xl mb-12">
            Selain cermin, workshop kami juga melayani 
            <Link href="/jasa-cnc-laser" className="text-olive underline">jasa laser cutting untuk Kediri dan sekitarnya</Link>
             — lengkap dengan daftar harga CNC, ukir, dan laser yang dapat diunduh.
          </p>

          <section className="mb-12 text-center bg-surface p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-3">Pesan Cermin Custom untuk Kediri</h2>
            <p className="text-warm-gray max-w-xl mx-auto mb-6">
              Ceritakan ukuran dan bentuk cermin yang Anda inginkan — kami bantu wujudkan dari
              workshop kami di Tulungagung.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">Hubungi Kami</Link>
              <a
                href="https://wa.me/6281234480282?text=Halo%20Amoraga%20Creative%2C%20saya%20ingin%20memesan%20cermin%20custom%20untuk%20Kediri"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Tanya via WhatsApp
              </a>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl mb-4">Area Layanan Lain</h2>
            <nav className="flex flex-wrap gap-3 text-sm" aria-label="Area layanan lain">
              <Link href="/cermin-custom-blitar" className="text-olive underline">Cermin Custom Blitar</Link>
              <Link href="/cermin-custom-trenggalek" className="text-olive underline">Cermin Custom Trenggalek</Link>
              <Link href="/cermin-custom-malang" className="text-olive underline">Cermin Custom Malang</Link>
              <Link href="/cermin-custom-surabaya" className="text-olive underline">Cermin Custom Surabaya</Link>
            </nav>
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
