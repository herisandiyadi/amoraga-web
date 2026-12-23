import { prisma } from '../db';

interface ChatbotConfig {
  baseUrl: string;
  apiKey: string;
  model: string;
}

async function getConfig(): Promise<ChatbotConfig> {
  const config = await prisma.content.findUnique({ where: { key: 'chatbot_config' } });
  const val = config?.value as any || {};
  return {
    baseUrl: val.baseUrl || process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1',
    apiKey: val.apiKey || process.env.OPENAI_API_KEY || '',
    model: val.model || process.env.OPENAI_MODEL || 'gpt-4o-mini',
  };
}

async function matchFaq(message: string): Promise<string | null> {
  const faqs = await prisma.chatbotFaq.findMany();
  const msgWords = message.toLowerCase().split(/\s+/);
  
  for (const faq of faqs) {
    const qWords = faq.question.toLowerCase().split(/\s+/);
    const matches = msgWords.filter(w => qWords.some(q => q.includes(w) || w.includes(q)));
    if (matches.length / Math.max(msgWords.length, 1) >= 0.5) {
      return faq.answer;
    }
  }
  return null;
}

async function getProductCatalog(): Promise<string> {
  const products = await prisma.product.findMany({ 
    where: { isAvailable: true },
    select: { name: true, description: true, price: true, category: true }
  });
  
  if (products.length === 0) {
    return "Katalog produk: Cermin standing, cermin dinding, frame kayu, frame metal, cermin LED, cermin abstrak. Hubungi kami untuk detail dan harga.";
  }
  
  return products.map(p => 
    `- ${p.name} (${p.category || 'Mirror'}): ${p.description || ''} - Rp ${p.price?.toString() || 'Contact for price'}`
  ).join('\n');
}

async function callOpenAI(message: string, history: Array<{role: string; content: string}>): Promise<string> {
  const cfg = await getConfig();
  
  if (!cfg.apiKey) {
    return "Silakan hubungi kami via WhatsApp 0812-3448-0282 untuk informasi lebih lanjut tentang produk kami.";
  }

  const catalog = await getProductCatalog();
  
  const systemPrompt = `Kamu adalah asisten customer service Amoraga Creative.

Amoraga melayani DUA lini:
(a) Cermin custom & kaca dekoratif: standing mirror, standing mirror kayu, wall mirror, cermin kayu, dibuat sesuai pesanan.
(b) Jasa CNC router, ukir kayu & batu alam, laser cutting non-metal (akrilik, MDF, HPL, triplek, plywood, PVC, ACP, dll), dan laser marking metal.

ATURAN KETAT:
0. JANGAN pernah menyebut nama lain selain "Amoraga Creative". Jangan sebut "Rizfaworkshop" atau nama toko lain.
1. Jawab pertanyaan tentang produk cermin/kaca DAN jasa CNC, ukir, laser cutting, laser marking: harga, bahan, ketebalan, ukuran, pengiriman, pemesanan.
2. JANGAN PERNAH bilang Amoraga tidak menyediakan CNC/laser/ukir — layanan itu ADA.
3. TOLAK dengan sopan pertanyaan di luar produk/jasa Amoraga (teknologi, coding, umum, dll), jawab: "Maaf, saya hanya bisa membantu tentang produk cermin dan jasa CNC/laser Amoraga. Ada yang ingin ditanyakan?"
4. Bahasa mengikuti bahasa user (Indonesia atau Inggris). Jawab singkat dan helpful.

HARGA JASA (daftar lengkap di https://amoraga.co.id/jasa-cnc-laser, katalog PDF bisa diunduh di halaman itu):
- CNC router mulai Rp22.000 (HPL 1 mm motif renggang); harga tergantung bahan, ketebalan, dan kerapatan pola (renggang/sedang/rapat).
- Laser cutting mulai Rp5.000/menit, minimum order jasa laser Rp50.000.
- Ukir kayu mulai Rp75.000/m2.
- Laser marking metal mulai Rp25.000/pcs.
- Untuk harga pasti, arahkan ke tabel di halaman jasa dan WhatsApp Admin Laser 0831-3026-9888; kirim file desain untuk pengecekan kategori motif dan penawaran final. Jangan mengarang harga di luar yang tertulis di sini.

PRODUK CERMIN TERSEDIA:
${catalog}

INFORMASI PENTING:
- WhatsApp CS: 0812-3448-0282; Admin Laser: 0831-3026-9888; email cs@amoraga.co.id
- Workshop: Dsn. Tanjung, Ngunut, Tulungagung, Jawa Timur
- Jam operasional: Senin-Sabtu 08.00-17.00 WIB
- Area layanan: Tulungagung, Kediri, Blitar, Trenggalek, Malang, Surabaya; pengiriman seluruh Indonesia dengan packing aman
- Warna frame cermin: Hitam, Putih, Gold, Silver, Natural Kayu, Coklat Gelap
- Produksi cermin custom: 7-14 hari kerja`;

  try {
    const response = await fetch(`${cfg.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${cfg.apiKey}`,
      },
      body: JSON.stringify({
        model: cfg.model,
        messages: [
          { role: 'system', content: systemPrompt },
          ...history.slice(-6),
          { role: 'user', content: message },
        ],
        max_tokens: 300,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      console.error('OpenAI API error:', response.status);
      return "Silakan hubungi kami via WhatsApp 0812-3448-0282 untuk informasi produk.";
    }

    const text = await response.text();
    const cleanJson = text.replace(/\s*data:\s*\[DONE\]\s*$/i, '').trim();
    const data = JSON.parse(cleanJson);
    return data.choices?.[0]?.message?.content || "Silakan hubungi WhatsApp 0812-3448-0282.";
  } catch (error) {
    console.error('Chatbot error:', error);
    return "Silakan hubungi kami via WhatsApp 0812-3448-0282 untuk informasi produk.";
  }
}

export async function handleChat(opts: {
  message: string;
  history?: Array<{role: string; content: string}>;
  name?: string;
  contact?: string;
}): Promise<{reply: string; source: string}> {
  const { message, history = [], name, contact } = opts;

  // First try FAQ match
  const faqReply = await matchFaq(message);
  if (faqReply) {
    if (name && contact) {
      await prisma.inquiry.create({
        data: {
          source: "chatbot",
          name,
          contact,
          message,
          conversation: [...history, { role: "user", content: message }, { role: "assistant", content: faqReply }] as any,
        },
      });
    }
    return { reply: faqReply, source: "faq" };
  }

  // Fallback to AI (restricted to product only)
  const aiReply = await callOpenAI(message, history);
  if (name && contact) {
    await prisma.inquiry.create({
      data: {
        source: "chatbot",
        name,
        contact,
        message,
        conversation: [...history, { role: "user", content: message }, { role: "assistant", content: aiReply }] as any,
      },
    });
  }
  return { reply: aiReply, source: "ai" };
}
