import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Cermin Custom Trenggalek — Pengiriman Prioritas dari Tulungagung',
  description: 'Cermin custom Trenggalek dibuat handcrafted di workshop Amoraga Creative, Tulungagung. Standing mirror, wall mirror, dan cermin kayu dengan pengiriman prioritas sekitar 30 km.',
  alternates: { canonical: '/cermin-custom-trenggalek' },
  openGraph: {
    title: 'Cermin Custom Trenggalek | Amoraga Creative',
    description: 'Cermin custom Trenggalek dibuat handcrafted di workshop Amoraga Creative, Tulungagung. Standing mirror, wall mirror, dan cermin kayu dengan pengiriman prioritas sekitar 30 km.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Mengapa Trenggalek termasuk area prioritas pengiriman Amoraga?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Trenggalek hanya sekitar 30 km dari workshop kami di Tulungagung, sehingga pengiriman dapat dilakukan lebih langsung dan fleksibel. Kedekatan ini juga memudahkan koordinasi pemasangan untuk cermin berukuran besar.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah tim Amoraga bisa memasang cermin langsung di Trenggalek?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Untuk area Trenggalek tersedia opsi pemasangan di tempat, terutama untuk wall mirror besar dan cermin yang membutuhkan posisi pemasangan presisi. Kebutuhan pemasangan dapat dibicarakan saat pemesanan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bisakah ukuran cermin disesuaikan dengan dinding rumah di Trenggalek?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Anda dapat menyampaikan ukuran dinding, tinggi plafon, dan posisi furnitur agar kami membantu menentukan dimensi cermin yang proporsional. Bentuk dan finishing frame juga bisa dipilih sesuai gaya ruangan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana cara konsultasi cermin custom Trenggalek?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Konsultasi dapat dimulai melalui halaman kontak atau WhatsApp dengan mengirimkan ukuran perkiraan dan referensi model. Kami akan membantu membahas material, bentuk, dan estimasi pengiriman sebelum produksi.',
      },
    },
  ],
}

export default async function CerminCustomTrenggalekPage() {
  let products: any[] = []
  try {
    products = await fetchProducts()
  } catch (e) {}
  const featured = products.slice(6, 9)

  return (
    <Layout>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm text-warm-gray mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-olive">Home</Link>
            {" / "}
            <span className="text-charcoal">Cermin Custom Trenggalek</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Cermin Custom Trenggalek</h1>
            <p className="text-warm-gray max-w-2xl">
              Trenggalek adalah kota tetangga terdekat dari workshop kami di Tulungagung. Amoraga
              Creative melayani cermin custom Trenggalek dengan produksi handcrafted, pengiriman
              langsung, dan opsi pemasangan di tempat.
            </p>
          </header>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Area Prioritas Sekitar 30 Km dari Workshop</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed mb-4">
              Jarak sekitar 30 km membuat Trenggalek menjadi area layanan prioritas kami. Pelanggan
              dapat memesan cermin untuk kamar tidur, ruang keluarga, kamar mandi, maupun usaha
              tanpa harus memilih ukuran standar toko. Setiap pesanan dibuat berdasarkan kebutuhan
              ruangan, mulai dari cermin dinding kecil hingga standing mirror setinggi badan.
            </p>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Kedekatan lokasi juga memberi keuntungan saat cermin membutuhkan pemasangan khusus.
              Untuk wall mirror berukuran besar, posisi dan kekuatan dinding dapat dibicarakan
              sejak awal sehingga hasil akhir terlihat rapi dan aman digunakan. Pengiriman tetap
              menggunakan packing kayu untuk melindungi kaca selama perjalanan.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-6">Model Cermin untuk Pelanggan Trenggalek</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Standing Mirror</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cermin berdiri yang fleksibel dipindahkan dan cocok untuk kamar atau ruang ganti. Lihat pilihan <Link href="/catalog/standing-mirror" className="text-olive underline">standing mirror</Link> custom kami.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Wall Mirror</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Cermin dinding untuk membuat ruangan terasa lebih terang dan luas. Jelajahi <Link href="/catalog/wall-mirror" className="text-olive underline">wall mirror custom</Link> dalam berbagai bentuk.</p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Cermin Kayu</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Frame kayu solid dengan finishing natural atau stain untuk tampilan hangat. Lihat koleksi <Link href="/catalog/cermin-kayu" className="text-olive underline">cermin kayu</Link> handcrafted kami.</p>
              </div>
            </div>
          </section>

          {featured.length > 0 && (
            <section className="mb-12">
              <h2 className="font-display text-2xl mb-6">Referensi Produk Cermin Custom</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((product: any) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <p className="text-warm-gray text-sm mt-4">Produk di atas dapat dijadikan titik awal desain. Lihat <Link href="/catalog" className="text-olive underline">katalog lengkap</Link> untuk model lainnya.</p>
            </section>
          )}

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Cara Memesan dari Trenggalek</h2>
            <ol className="text-warm-gray space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li><span className="font-medium text-charcoal">Kirim kebutuhan ruangan.</span> Sampaikan ukuran area, foto dinding bila ada, dan model yang Anda sukai.</li>
              <li><span className="font-medium text-charcoal">Tentukan desain.</span> Pilih bentuk, frame, finishing, dan apakah cermin memerlukan LED atau pemasangan khusus.</li>
              <li><span className="font-medium text-charcoal">Produksi di Tulungagung.</span> Cermin dibuat dan diperiksa oleh pengrajin kami sebelum dikemas.</li>
              <li><span className="font-medium text-charcoal">Antar ke Trenggalek.</span> Pesanan dikirim dengan packing kayu dan dapat disertai pemasangan di tempat sesuai kesepakatan.</li>
            </ol>
          </section>

          <section className="mb-12 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Cermin Custom Trenggalek</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Mengapa Trenggalek termasuk area prioritas pengiriman Amoraga?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Trenggalek hanya sekitar 30 km dari workshop kami di Tulungagung, sehingga pengiriman dapat dilakukan lebih langsung dan fleksibel. Kedekatan ini juga memudahkan koordinasi pemasangan untuk cermin berukuran besar.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah tim Amoraga bisa memasang cermin langsung di Trenggalek?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Untuk area Trenggalek tersedia opsi pemasangan di tempat, terutama untuk wall mirror besar dan cermin yang membutuhkan posisi pemasangan presisi. Kebutuhan pemasangan dapat dibicarakan saat pemesanan.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bisakah ukuran cermin disesuaikan dengan dinding rumah di Trenggalek?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bisa. Anda dapat menyampaikan ukuran dinding, tinggi plafon, dan posisi furnitur agar kami membantu menentukan dimensi cermin yang proporsional. Bentuk dan finishing frame juga bisa dipilih sesuai gaya ruangan.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bagaimana cara konsultasi cermin custom Trenggalek?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Konsultasi dapat dimulai melalui halaman kontak atau WhatsApp dengan mengirimkan ukuran perkiraan dan referensi model. Kami akan membantu membahas material, bentuk, dan estimasi pengiriman sebelum produksi.</p>
              </div>
            </div>
          </section>

          <p className="text-warm-gray text-sm leading-relaxed max-w-3xl mb-12">
            Workshop yang sama juga mengerjakan 
            <Link href="/jasa-cnc-laser" className="text-olive underline">jasa ukir dan laser marking untuk Trenggalek</Link>
             — lengkap dengan daftar harga CNC, ukir, dan laser yang dapat diunduh.
          </p>

          <section className="mb-12 text-center bg-surface p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-3">Pesan Cermin Custom Trenggalek</h2>
            <p className="text-warm-gray max-w-xl mx-auto mb-6">Sampaikan ukuran dan model cermin yang Anda inginkan. Kami bantu siapkan dari workshop terdekat di Tulungagung.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">Hubungi Kami</Link>
              <a href="https://wa.me/6281234480282?text=Halo%20Amoraga%20Creative%2C%20saya%20ingin%20memesan%20cermin%20custom%20untuk%20Trenggalek" target="_blank" rel="noopener noreferrer" className="btn-secondary">Tanya via WhatsApp</a>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl mb-4">Area Layanan Lain</h2>
            <nav className="flex flex-wrap gap-3 text-sm" aria-label="Area layanan lain">
              <Link href="/cermin-custom-kediri" className="text-olive underline">Cermin Custom Kediri</Link>
              <Link href="/cermin-custom-blitar" className="text-olive underline">Cermin Custom Blitar</Link>
              <Link href="/cermin-custom-malang" className="text-olive underline">Cermin Custom Malang</Link>
              <Link href="/cermin-custom-surabaya" className="text-olive underline">Cermin Custom Surabaya</Link>
            </nav>
          </section>

          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        </div>
      </section>
    </Layout>
  )
}
