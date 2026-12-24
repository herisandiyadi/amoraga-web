import Layout from '@/components/Layout'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import { fetchProducts } from '@/lib/api'
import type { Metadata } from 'next'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Cermin Custom Blitar — Cermin Kayu & Standing Mirror Pesanan',
  description: 'Pesan cermin custom Blitar dari workshop Amoraga Creative di Tulungagung. Cermin kayu, standing mirror, dan wall mirror dibuat sesuai ukuran ruangan dengan packing kayu aman.',
  alternates: { canonical: '/cermin-custom-blitar' },
  openGraph: {
    title: 'Cermin Custom Blitar | Amoraga Creative',
    description: 'Pesan cermin custom Blitar dari workshop Amoraga Creative di Tulungagung. Cermin kayu, standing mirror, dan wall mirror dibuat sesuai ukuran ruangan dengan packing kayu aman.',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Bagaimana keamanan pengiriman cermin custom ke Blitar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Setiap cermin kami kemas dengan packing kayu dan lapisan pelindung sebelum dikirim ke Blitar. Packing ini dirancang agar kaca tidak bergeser selama perjalanan, dan kami memeriksa kondisi cermin melalui quality control sebelum pengemasan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah bentuk cermin untuk pelanggan Blitar bisa dibuat tidak standar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Bisa. Selain bentuk persegi dan bulat, kami melayani bentuk oval, arch, kapsul, dan bentuk organik mengikuti desain ruangan Anda. Ukuran serta ketebalan frame juga dapat disesuaikan.',
      },
    },
    {
      '@type': 'Question',
      name: 'Apakah tersedia cermin custom dengan lampu LED untuk Blitar?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Tersedia sebagai opsi tambahan untuk beberapa model standing mirror dan wall mirror. LED backlight cocok untuk kamar tidur, ruang ganti, salon, dan area rias yang membutuhkan pencahayaan lembut.',
      },
    },
    {
      '@type': 'Question',
      name: 'Bagaimana jika cermin tiba di Blitar dalam kondisi bermasalah?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Hubungi kami segera melalui halaman kontak atau WhatsApp dengan foto kondisi barang dan kemasannya. Kami akan membantu menindaklanjuti kendala pengiriman sesuai kondisi yang Anda laporkan.',
      },
    },
  ],
}

export default async function CerminCustomBlitarPage() {
  let products: any[] = []
  try {
    products = await fetchProducts()
  } catch (e) {}
  const featured = products.slice(3, 6)

  return (
    <Layout>
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-sm text-warm-gray mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-olive">Home</Link>
            {" / "}
            <span className="text-charcoal">Cermin Custom Blitar</span>
          </nav>

          <header className="mb-10">
            <h1 className="font-display text-4xl mb-4">Cermin Custom Blitar</h1>
            <p className="text-warm-gray max-w-2xl">
              Dari workshop di Tulungagung, Amoraga Creative membuat cermin custom untuk rumah dan
              usaha di Blitar. Ukuran, bentuk, frame kayu, dan finishing ditentukan bersama Anda
              sebelum produksi dimulai.
            </p>
          </header>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-4">Cermin Pesanan untuk Rumah dan Usaha di Blitar</h2>
            <p className="text-warm-gray max-w-3xl leading-relaxed mb-4">
              Blitar berjarak sekitar 50 km ke arah timur dari Tulungagung. Jarak tersebut membuat
              pengiriman cermin custom Blitar masih berada dalam jangkauan layanan reguler kami,
              sementara proses produksinya tetap dikerjakan secara handcrafted di workshop. Pelanggan
              dapat memilih cermin untuk mempercantik ruang keluarga, memperluas kesan kamar, atau
              melengkapi kebutuhan usaha seperti salon, studio foto, dan toko.
            </p>
            <p className="text-warm-gray max-w-3xl leading-relaxed">
              Karena kaca adalah material yang membutuhkan penanganan khusus, setiap pesanan ke
              Blitar melewati pemeriksaan permukaan, frame, dan kestabilan sebelum dikemas. Kami
              menggunakan packing kayu agar cermin terlindung dari benturan dan tekanan selama
              perjalanan darat dari Tulungagung.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="font-display text-2xl mb-6">Pilihan Model untuk Blitar</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Cermin Kayu Handcrafted</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Bingkai jati atau mahoni memberi karakter hangat pada interior modern maupun
                  klasik. Lihat model <Link href="/catalog/cermin-kayu" className="text-olive underline">cermin kayu</Link> yang dapat disesuaikan ukurannya.
                </p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Standing Mirror Setinggi Badan</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Pilihan praktis untuk kamar tidur dan ruang ganti tanpa pemasangan permanen di
                  dinding. Jelajahi <Link href="/catalog/standing-mirror" className="text-olive underline">standing mirror</Link> custom kami.
                </p>
              </div>
              <div className="p-5 bg-surface rounded-lg border border-border-light">
                <h3 className="font-display text-lg mb-2">Wall Mirror Dekoratif</h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  Bentuk bulat, oval, arch, dan kapsul dapat menjadi titik fokus ruangan. Lihat{' '}
                  <Link href="/catalog/wall-mirror" className="text-olive underline">wall mirror custom</Link> untuk berbagai kebutuhan dinding.
                </p>
              </div>
            </div>
          </section>

          {featured.length > 0 && (
            <section className="mb-12">
              <h2 className="font-display text-2xl mb-6">Contoh Produk yang Bisa Dipesan</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((product: any) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <p className="text-warm-gray text-sm mt-4">
                Model pada katalog dapat dijadikan referensi bentuk dan ukuran. Lihat{' '}
                <Link href="/catalog" className="text-olive underline">seluruh katalog</Link> untuk pilihan lainnya.
              </p>
            </section>
          )}

          <section className="mb-12 bg-surface p-6 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Langkah Pemesanan ke Blitar</h2>
            <ol className="text-warm-gray space-y-3 text-sm leading-relaxed list-decimal pl-5">
              <li><span className="font-medium text-charcoal">Tentukan kebutuhan.</span> Sampaikan lokasi penempatan, ukuran dinding atau area lantai, dan gaya interior Anda.</li>
              <li><span className="font-medium text-charcoal">Sesuaikan desain.</span> Pilih bentuk kaca, jenis kayu, warna finishing, dan opsi LED bila diperlukan.</li>
              <li><span className="font-medium text-charcoal">Produksi dan QC.</span> Pengrajin kami membuat cermin di Tulungagung dan memeriksa hasil akhir sebelum packing.</li>
              <li><span className="font-medium text-charcoal">Kirim dengan packing kayu.</span> Pesanan dikirim ke Blitar dengan perlindungan tambahan untuk perjalanan darat.</li>
            </ol>
          </section>

          <section className="mb-12 bg-surface p-6 lg:p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-6">Pertanyaan Seputar Cermin Custom Blitar</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Bagaimana keamanan pengiriman cermin custom ke Blitar?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Setiap cermin kami kemas dengan packing kayu dan lapisan pelindung sebelum dikirim ke Blitar. Packing ini dirancang agar kaca tidak bergeser selama perjalanan, dan kami memeriksa kondisi cermin melalui quality control sebelum pengemasan.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah bentuk cermin untuk pelanggan Blitar bisa dibuat tidak standar?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Bisa. Selain bentuk persegi dan bulat, kami melayani bentuk oval, arch, kapsul, dan bentuk organik mengikuti desain ruangan Anda. Ukuran serta ketebalan frame juga dapat disesuaikan.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Apakah tersedia cermin custom dengan lampu LED untuk Blitar?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Tersedia sebagai opsi tambahan untuk beberapa model standing mirror dan wall mirror. LED backlight cocok untuk kamar tidur, ruang ganti, salon, dan area rias yang membutuhkan pencahayaan lembut.</p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Bagaimana jika cermin tiba di Blitar dalam kondisi bermasalah?</h3>
                <p className="text-warm-gray text-sm leading-relaxed">Hubungi kami segera melalui halaman kontak atau WhatsApp dengan foto kondisi barang dan kemasannya. Kami akan membantu menindaklanjuti kendala pengiriman sesuai kondisi yang Anda laporkan.</p>
              </div>
            </div>
          </section>

          <p className="text-warm-gray text-sm leading-relaxed max-w-3xl mb-12">
            Di luar cermin custom, kami juga menyediakan 
            <Link href="/jasa-cnc-laser" className="text-olive underline">jasa CNC dan ukir untuk pelanggan Blitar</Link>
             — lengkap dengan daftar harga CNC, ukir, dan laser yang dapat diunduh.
          </p>

          <section className="mb-12 text-center bg-surface p-8 rounded-lg border border-border-light">
            <h2 className="font-display text-2xl mb-3">Diskusikan Cermin Custom Blitar Anda</h2>
            <p className="text-warm-gray max-w-xl mx-auto mb-6">Kirimkan ukuran dan referensi desain yang Anda inginkan. Kami bantu memilih model yang sesuai untuk ruangan Anda.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary">Hubungi Kami</Link>
              <a href="https://wa.me/6281234480282?text=Halo%20Amoraga%20Creative%2C%20saya%20ingin%20memesan%20cermin%20custom%20untuk%20Blitar" target="_blank" rel="noopener noreferrer" className="btn-secondary">Tanya via WhatsApp</a>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl mb-4">Area Layanan Lain</h2>
            <nav className="flex flex-wrap gap-3 text-sm" aria-label="Area layanan lain">
              <Link href="/cermin-custom-kediri" className="text-olive underline">Cermin Custom Kediri</Link>
              <Link href="/cermin-custom-trenggalek" className="text-olive underline">Cermin Custom Trenggalek</Link>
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
