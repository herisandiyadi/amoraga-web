import Layout from "@/components/Layout"
import ProductCard from "@/components/ProductCard"
import Partners from "@/components/Partners"
import { fetchProducts, fetchContent } from "@/lib/api"
import Link from "next/link"
import Image from "next/image"

export const revalidate = 3600

export default async function Home() {
  let products: any[] = []
  let hero = null
  let partners: any[] = []
  
  try {
    products = await fetchProducts({ featured: true })
    const heroData = await fetchContent("hero_banners")
    hero = heroData?.value?.[0] || null
    const partnersData = await fetchContent("partners")
    partners = partnersData?.value || []
  } catch (e) {
    console.error("Failed to fetch data:", e)
  }

  const categories = [
    { name: "Standing Mirror", slug: "standing-mirror", description: "Floor-length reflections for every room", image: "/uploads/product-000.png" },
    { name: "Standing Mirror LED", slug: "standing-mirror-led", description: "Ambient light meets modern form", image: "/uploads/product-005.png" },
    { name: "Wall Mirror", slug: "wall-mirror", description: "Sculpted surfaces for refined walls", image: "/uploads/product-003.png" },
  ]

  return (
    <Layout>
      
      {/* Hero Section - Full-bleed background */}
      <section className="relative overflow-hidden min-h-[80vh] lg:min-h-[90vh] flex items-center">
        <picture>
          <source
            media="(max-width: 640px)"
            srcSet="/hero-bg-mobile.webp"
            type="image/webp"
          />
          <source
            media="(max-width: 1024px)"
            srcSet="/hero-bg-tablet.webp"
            type="image/webp"
          />
          <img
            src="/hero-bg.webp"
            alt="Bedroom interior with sculptural mirror"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-top -z-10"
          />
        </picture>
        <div className="absolute inset-0 bg-charcoal/40 -z-10" />
        <div className="max-w-7xl mx-auto px-6 py-24 lg:py-32 w-full">
          <div className="max-w-2xl text-cream">
            <p className="text-sm uppercase tracking-[0.2em] text-cream/80 mb-6">
              Amoraga Creative
            </p>
            <h1 className="font-display text-5xl lg:text-7xl leading-[1.05] mb-8">
              {hero?.title || "Cermin Custom & Kaca Dekoratif Tulungagung"}
            </h1>
            <p className="text-lg text-cream/90 mb-10 max-w-lg leading-relaxed">
              {hero?.subtitle || "Cermin custom dan kaca dekoratif dibuat sesuai pesanan di Tulungagung, Jawa Timur. Pengiriman ke seluruh Indonesia."}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/catalog" className="btn-primary">
                Explore Collection
              </Link>
              <Link href="/contact" className="inline-block border border-cream text-cream px-6 py-3 rounded hover:bg-cream hover:text-charcoal transition-colors">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Collection */}
      <section className="py-20 lg:py-28 bg-cream/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-6">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-olive mb-4">01 — Collection</p>
              <h2 className="font-display text-4xl lg:text-5xl max-w-lg">The Collection</h2>
            </div>
            <Link href="/catalog" className="text-sm uppercase tracking-widest text-charcoal border-b border-charcoal pb-1 hover:text-olive hover:border-olive transition-colors">
              View All →
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {categories.map((cat, i) => (
              <Link 
                key={cat.slug} 
                href={`/catalog?category=${encodeURIComponent(cat.name)}`}
                className="group block"
              >
                <div className="aspect-[3/4] bg-taupe/20 mb-5 overflow-hidden relative">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors" />
                  <div className="absolute bottom-4 left-4">
                    <span className="font-display text-5xl text-white/80">0{i + 1}</span>
                  </div>
                </div>
                <h3 className="font-display text-2xl mb-2 group-hover:text-olive transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-warm-gray">{cat.description}</p>
              </Link>
            ))}
          </div>

          {products.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.slice(0, 3).map((p: any) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-20 lg:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-sm uppercase tracking-[0.2em] text-olive mb-6 text-center">
            02 — Philosophy
          </p>
          <h2 className="font-display text-4xl lg:text-6xl text-center leading-tight mb-10">
            Shape the atmosphere
          </h2>
          <p className="text-lg text-warm-gray text-center max-w-2xl mx-auto leading-relaxed">
            A mirror is not only a surface. It opens a room, bends the light, 
            and becomes part of how a space feels. We make each piece to last, 
            with frames you can live with for years.
          </p>
          
          <div className="grid md:grid-cols-3 gap-12 mt-20 pt-20 border-t border-border-light">
            <div>
              <p className="font-display text-4xl text-olive mb-3">01</p>
              <h3 className="font-display text-xl mb-3">Made to order</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Each piece is cut, framed, and finished for your space. Custom sizes available.
              </p>
            </div>
            <div>
              <p className="font-display text-4xl text-olive mb-3">02</p>
              <h3 className="font-display text-xl mb-3">Premium materials</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                High-clarity glass, hardwood frames, and durable finishes selected for longevity.
              </p>
            </div>
            <div>
              <p className="font-display text-4xl text-olive mb-3">03</p>
              <h3 className="font-display text-xl mb-3">Delivered safely</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Protective packaging and careful shipping across Indonesia, every time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Order */}
      <section className="py-20 lg:py-28 bg-surface border-y border-border-light">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-sm uppercase tracking-[0.2em] text-olive mb-6 text-center">
            03 — Custom Order
          </p>
          <h2 className="font-display text-4xl lg:text-5xl text-center leading-tight mb-6">
            Cermin custom, dibuat sesuai pesanan Anda
          </h2>
          <p className="text-lg text-warm-gray text-center max-w-2xl mx-auto leading-relaxed mb-14">
            Setiap cermin custom Amoraga dibuat berdasarkan ukuran, bentuk, dan kebutuhan
            ruangan Anda — bukan stok massal. Mulai dari <Link href="/catalog/standing-mirror" className="text-olive underline">standing mirror</Link> custom setinggi badan
            untuk kamar tidur, wall mirror custom untuk ruang tamu atau kafe, hingga cermin
            kayu berbingkai jati dan mahoni. Sebagai produsen custom mirror Indonesia yang
            berbasis di Tulungagung, kami mengerjakan setiap pesanan secara handcrafted di
            workshop kami sendiri.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-14">
            <div>
              <p className="font-display text-4xl text-olive mb-3">01</p>
              <h3 className="font-display text-xl mb-3">Konsultasi &amp; ukuran</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Ceritakan kebutuhan Anda lewat WhatsApp — ukuran, bentuk, dan gaya ruangan.
                Kami bantu menentukan desain yang paling cocok.
              </p>
            </div>
            <div>
              <p className="font-display text-4xl text-olive mb-3">02</p>
              <h3 className="font-display text-xl mb-3">Pilih material &amp; frame</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Kaca bening berkualitas, frame kayu jati atau mahoni, finishing natural,
                stain, atau cat sesuai selera Anda.
              </p>
            </div>
            <div>
              <p className="font-display text-4xl text-olive mb-3">03</p>
              <h3 className="font-display text-xl mb-3">Produksi handcrafted</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Cermin dipotong, dibingkai, dan difinishing tangan oleh pengrajin kami di
                Tulungagung, dengan quality control di setiap tahap.
              </p>
            </div>
            <div>
              <p className="font-display text-4xl text-olive mb-3">04</p>
              <h3 className="font-display text-xl mb-3">Kirim &amp; pasang</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Dikemas dengan packing kayu yang aman, lalu dikirim ke alamat Anda — lengkap
                dengan opsi pemasangan di tempat.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-14 text-left">
            <div className="bg-cream p-6 rounded-lg border border-border-light">
              <h3 className="font-display text-xl mb-3">Panduan memilih cermin custom</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Belum yakin memilih ukuran dan bentuk? Baca panduan <Link href="/cermin-custom" className="text-olive underline">cermin custom</Link> kami
                untuk membandingkan standing mirror, wall mirror, cermin kayu, dan opsi LED sebelum
                memesan.
              </p>
            </div>
            <div className="bg-cream p-6 rounded-lg border border-border-light">
              <h3 className="font-display text-xl mb-3">Standing mirror kayu untuk interior natural</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Untuk kamar tidur, ruang ganti, dan boutique, <Link href="/catalog/standing-mirror-kayu" className="text-olive underline">standing mirror kayu</Link> memberi
                cermin setinggi badan dengan frame kayu solid jati atau mahoni yang hangat dan kokoh.
              </p>
            </div>
          </div>
          <div className="text-center">
            <p className="text-sm text-warm-gray mb-4">Lihat koleksi cermin custom kami:</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/catalog/standing-mirror" className="btn-primary">
                Standing Mirror Custom
              </Link>
              <Link href="/catalog/standing-mirror-kayu" className="btn-secondary">
                Standing Mirror Kayu
              </Link>
              <Link href="/catalog/wall-mirror" className="btn-secondary">
                Wall Mirror Custom
              </Link>
              <Link href="/catalog/cermin-kayu" className="btn-secondary">
                Cermin Kayu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Area Layanan & Pengiriman */}
      <section className="py-20 lg:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-sm uppercase tracking-[0.2em] text-olive mb-6 text-center">
            04 — Area Layanan
          </p>
          <h2 className="font-display text-4xl lg:text-5xl text-center leading-tight mb-6">
            Melayani Tulungagung dan kota-kota di Jawa Timur
          </h2>
          <p className="text-lg text-warm-gray text-center max-w-2xl mx-auto leading-relaxed mb-14">
            Workshop kami berada di Tulungagung, Jawa Timur. Selain pesanan cermin custom
            Tulungagung, kami melayani pengiriman dan pemasangan cermin custom ke kota-kota
            sekitar — dan tetap mengirim ke seluruh Indonesia.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-surface p-6 rounded-lg border border-border-light">
              <h3 className="font-display text-xl mb-2"><Link href="/cermin-custom-kediri" className="hover:text-olive">Cermin Custom Kediri</Link></h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Sekitar 45 km dari workshop kami di Tulungagung — cermin custom Kediri kami
                antar dengan packing kayu yang aman, lengkap dengan opsi pemasangan di tempat.
              </p>
              <Link href="/cermin-custom-kediri" className="inline-block mt-3 text-sm text-olive underline">Lihat layanan cermin custom Kediri</Link>
            </div>
            <div className="bg-surface p-6 rounded-lg border border-border-light">
              <h3 className="font-display text-xl mb-2"><Link href="/cermin-custom-blitar" className="hover:text-olive">Cermin Custom Blitar</Link></h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Sekitar 50 km ke arah timur — pesanan cermin custom Blitar kami kemas dengan
                packing kayu dan kirim dengan perlindungan ekstra agar sampai dalam kondisi utuh.
              </p>
              <Link href="/cermin-custom-blitar" className="inline-block mt-3 text-sm text-olive underline">Lihat layanan cermin custom Blitar</Link>
            </div>
            <div className="bg-surface p-6 rounded-lg border border-border-light">
              <h3 className="font-display text-xl mb-2"><Link href="/cermin-custom-trenggalek" className="hover:text-olive">Cermin Custom Trenggalek</Link></h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Kota tetangga terdekat, sekitar 30 km dari Tulungagung — cermin custom
                Trenggalek termasuk area layanan prioritas kami, dengan pengiriman dan
                pemasangan langsung dari workshop.
              </p>
              <Link href="/cermin-custom-trenggalek" className="inline-block mt-3 text-sm text-olive underline">Lihat layanan cermin custom Trenggalek</Link>
            </div>
            <div className="bg-surface p-6 rounded-lg border border-border-light">
              <h3 className="font-display text-xl mb-2"><Link href="/cermin-custom-malang" className="hover:text-olive">Cermin Custom Malang</Link></h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Sekitar 110 km dari Tulungagung — pengiriman cermin custom Malang terjadwal dan
                dikemas dengan packing kayu untuk perjalanan jauh, cocok untuk rumah, kafe, dan
                boutique di Malang Raya.
              </p>
              <Link href="/cermin-custom-malang" className="inline-block mt-3 text-sm text-olive underline">Lihat layanan cermin custom Malang</Link>
            </div>
            <div className="bg-surface p-6 rounded-lg border border-border-light">
              <h3 className="font-display text-xl mb-2"><Link href="/cermin-custom-surabaya" className="hover:text-olive">Cermin Custom Surabaya</Link></h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Sekitar 160 km — pengiriman cermin custom Surabaya kami layani dengan ekspedisi
                terpercaya dan packing kayu, cocok untuk pesanan rumah, kafe, maupun bisnis.
              </p>
              <Link href="/cermin-custom-surabaya" className="inline-block mt-3 text-sm text-olive underline">Lihat layanan cermin custom Surabaya</Link>
            </div>
            <div className="bg-surface p-6 rounded-lg border border-border-light">
              <h3 className="font-display text-xl mb-2">Seluruh Indonesia</h3>
              <p className="text-sm text-warm-gray leading-relaxed">
                Di luar lima kota di atas, kami tetap melayani pengiriman cermin custom ke
                seluruh Indonesia dengan packing kayu yang aman.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Jasa CNC & Laser */}
      <section className="py-20 lg:py-28 bg-cream/60 border-t border-border-light">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-olive mb-6">
            05 — Jasa CNC &amp; Laser
          </p>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight mb-6">
            Jasa CNC, ukir, dan laser cutting di Tulungagung
          </h2>
          <p className="text-lg text-warm-gray leading-relaxed">
            Selain cermin custom, workshop Amoraga di Tulungagung melayani jasa CNC router,
            ukir kayu, laser cutting, dan laser marking untuk kebutuhan interior, signage,
            dan produk custom. Layanan tersedia untuk Tulungagung dan kota-kota sekitar di
            Jawa Timur — Kediri, Blitar, Trenggalek, Malang, dan Surabaya. Lihat daftar
            layanan dan tabel harga{" "}
            <Link href="/jasa-cnc-laser" className="text-olive underline">jasa CNC &amp; laser</Link>{" "}
            kami.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-24 bg-surface border-t border-border-light">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-sm uppercase tracking-[0.2em] text-olive mb-6 text-center">
            06 — FAQ
          </p>
          <h2 className="font-display text-4xl text-center leading-tight mb-10">
            Pertanyaan umum seputar cermin custom
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="font-display text-xl mb-2">Apakah cermin custom bisa dibuat sesuai ukuran ruangan?</h3>
              <p className="text-warm-gray leading-relaxed">
                Bisa. Ukuran, bentuk, frame, dan finishing cermin dapat disesuaikan dengan
                kebutuhan ruangan Anda, mulai dari standing mirror setinggi badan hingga wall
                mirror dekoratif untuk dinding rumah atau tempat usaha.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl mb-2">Apa beda standing mirror dan standing mirror kayu?</h3>
              <p className="text-warm-gray leading-relaxed">
                Standing mirror adalah cermin berdiri setinggi badan. Standing mirror kayu adalah
                versi berframe kayu solid, cocok untuk interior natural dan dapat dibuat custom
                ukuran, bentuk, finishing, serta opsi LED.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl mb-2">Ke kota mana saja pengiriman cermin custom tersedia?</h3>
              <p className="text-warm-gray leading-relaxed">
                Workshop kami berada di Tulungagung dan melayani pengiriman ke Kediri, Blitar,
                Trenggalek, Malang, Surabaya, serta kota lain di Indonesia dengan packing kayu.
                Lihat halaman layanan untuk <Link href="/cermin-custom-kediri" className="text-olive underline">cermin custom Kediri</Link>,{' '}
                <Link href="/cermin-custom-malang" className="text-olive underline">cermin custom Malang</Link>, dan{' '}
                <Link href="/cermin-custom-surabaya" className="text-olive underline">cermin custom Surabaya</Link>.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl mb-2">Do you ship custom mirrors across Indonesia?</h3>
              <p className="text-warm-gray leading-relaxed">
                Yes. Amoraga Creative is a custom mirror Indonesia producer based in Tulungagung,
                East Java. We make mirrors to order and ship them with wooden packing across Indonesia.
              </p>
            </div>
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'Apakah cermin custom bisa dibuat sesuai ukuran ruangan?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Bisa. Ukuran, bentuk, frame, dan finishing cermin dapat disesuaikan dengan kebutuhan ruangan Anda, mulai dari standing mirror setinggi badan hingga wall mirror dekoratif untuk dinding rumah atau tempat usaha.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Apa beda standing mirror dan standing mirror kayu?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Standing mirror adalah cermin berdiri setinggi badan. Standing mirror kayu adalah versi berframe kayu solid, cocok untuk interior natural dan dapat dibuat custom ukuran, bentuk, finishing, serta opsi LED.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Ke kota mana saja pengiriman cermin custom tersedia?', 
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Workshop kami berada di Tulungagung dan melayani pengiriman ke Kediri, Blitar, Trenggalek, Malang, Surabaya, serta kota lain di Indonesia dengan packing kayu.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Do you ship custom mirrors across Indonesia?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Yes. Amoraga Creative is a custom mirror Indonesia producer based in Tulungagung, East Java. We make mirrors to order and ship them with wooden packing across Indonesia.',
                  },
                },
              ],
            }) }}
          />
        </div>
      </section>

      <Partners partners={partners} />
    </Layout>
  )
}
