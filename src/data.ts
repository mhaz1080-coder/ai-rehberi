import { AITool } from './types';

export const AI_TOOLS: AITool[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    categories: ['sohbet', 'kodlama', 'araştırma', 'yazım', 'çeviri'],
    shortDescription: 'OpenAI tarafından geliştirilen dünyanın en popüler yapay zeka asistanı.',
    longDescription: 'ChatGPT, doğal dil işleme yetenekleri ile metin yazma, kodlama, çeviri ve karmaşık soruları yanıtlama konusunda uzmandır. GPT-4o ve GPT-4o-mini modelleri ile çok modlu (ses, görüntü, metin) etkileşim sunar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Ücretsiz', features: ['GPT-4o-mini erişimi', 'Sınırlı GPT-4o erişimi', 'Veri analizi', 'Dosya yükleme'], price: '0 TL' },
      { name: 'Plus', features: ['DALL-E 3 görüntü oluşturma', 'Gelişmiş Ses Modu', 'Özel GPT\'ler oluşturma', '5 kat daha fazla GPT-4o mesajı'], price: '20 USD (~650 TL)' },
      { name: 'Team', features: ['Yönetici konsolu', 'Veri güvenliği garantisi', 'Paylaşılan çalışma alanı'], price: '25 USD (~800 TL)' }
    ],
    website: 'https://chatgpt.com'
  },
  {
    id: 'claude',
    name: 'Claude',
    categories: ['sohbet', 'kodlama', 'yazım', 'araştırma'],
    shortDescription: 'Anthropic tarafından geliştirilen, insancıl ve güvenli yapay zeka.',
    longDescription: 'Claude 3.5 Sonnet, özellikle kod yazma ve karmaşık akıl yürütme konularında ChatGPT\'ye en güçlü rakip olarak görülür. Artifacts özelliği ile kod çıktılarını anında görselleştirir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Ücretsiz', features: ['Claude 3.5 Sonnet erişimi', 'Sınırlı mesaj hakkı'], price: '0 TL' },
      { name: 'Pro', features: ['5 kat daha fazla mesaj', 'Yoğun zamanlarda öncelik', 'Yeni özelliklere erken erişim'], price: '20 USD (~650 TL)' }
    ],
    website: 'https://claude.ai'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    categories: ['sohbet', 'araştırma', 'kodlama', 'yazım'],
    shortDescription: 'Google\'ın en gelişmiş ve çok modlu yapay zeka modeli.',
    longDescription: 'Google ekosistemi ile tam entegre çalışan Gemini, Google Dokümanlar, Gmail ve Drive verilerinize erişerek size yardımcı olabilir. 2 milyon token\'lık devasa bağlam penceresi ile kitapları analiz edebilir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Ücretsiz', features: ['Gemini Flash 1.5 erişimi', 'Google uygulama entegrasyonları'], price: '0 TL' },
      { name: 'Advanced', features: ['Gemini Ultra 1.0 / Pro 1.5 erişimi', '2TB Google One depolama', 'Dokümanlarda Gemini kullanımı'], price: '719.99 TL' }
    ],
    website: 'https://gemini.google.com'
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    categories: ['görüntü', 'eğlence'],
    shortDescription: 'Sanatsal ve yüksek kaliteli görsel oluşturma aracı.',
    longDescription: 'Discord üzerinden çalışan Midjourney, fotorealistik ve sanatsal görseller oluşturmada liderdir. V6 sürümü ile metin anlama ve detay kalitesi zirveye ulaşmıştır.',
    isFreeAvailable: false,
    versions: [
      { name: 'Basic Plan', features: ['Ayda ~200 hızlı nesil', 'Genel galeri erişimi'], price: '10 USD (~325 TL)' },
      { name: 'Standard Plan', features: ['Sınırsız rahat (yavaş) nesil', '15 saat hızlı nesil'], price: '30 USD (~975 TL)' },
      { name: 'Pro Plan', features: ['30 saat hızlı nesil', 'Gizli mod'], price: '60 USD (~1950 TL)' }
    ],
    website: 'https://midjourney.com'
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    categories: ['kodlama'],
    shortDescription: 'Dünyanın en çok kullanılan yapay zeka kod asistanı.',
    longDescription: 'VS Code ve diğer IDE\'lere entegre olan Copilot, yazdığınız koda göre sonraki satırları tahmin eder, fonksiyonları tamamlar ve test yazar.',
    isFreeAvailable: false,
    versions: [
      { name: 'Individual', features: ['IDE entegrasyonu', 'CLI desteği', 'Sohbet özelliği'], price: '10 USD (~325 TL)' },
      { name: 'Business', features: ['Kurumsal lisans yönetimi', 'Güvenlik filtreleri'], price: '19 USD (~620 TL)' }
    ],
    website: 'https://github.com/features/copilot'
  },
  {
    id: 'cursor',
    name: 'Cursor',
    categories: ['kodlama'],
    shortDescription: 'Yapay zeka odaklı, VS Code tabanlı kod editörü.',
    longDescription: 'Cursor, Claude 3.5 ve GPT-4o modellerini doğrudan editörün kalbine yerleştirir. Tüm projenizi tarayarak hata bulabilir ve yeni özellikler ekleyebilir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Ücretsiz', features: ['Sınırlı Claude/GPT-4 kullanımı', 'Sınırsız temel model'], price: '0 TL' },
      { name: 'Pro', features: ['Ayda 500 hızlı premium mesaj', 'Sınırsız yavaş mesaj'], price: '20 USD (~650 TL)' }
    ],
    website: 'https://cursor.sh'
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    categories: ['araştırma', 'sohbet'],
    shortDescription: 'Kaynak gösteren yapay zeka destekli arama motoru.',
    longDescription: 'Perplexity, interneti gerçek zamanlı tarayarak sorularınıza güncel yanıtlar verir ve her bilginin kaynağını link olarak paylaşır. Akademik araştırmalar için idealdir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Ücretsiz', features: ['Sınırsız temel arama', 'Günde 5 Pro arama'], price: '0 TL' },
      { name: 'Pro', features: ['Günde 600+ Pro arama', 'Model seçme (Claude/GPT-4)', 'Dosya analizi'], price: '20 USD (~650 TL)' }
    ],
    website: 'https://perplexity.ai'
  },
  {
    id: 'runway',
    name: 'Runway Gen-3',
    categories: ['video', 'animasyon'],
    shortDescription: 'Metinden ve görselden video oluşturma platformu.',
    longDescription: 'Runway, sinematik kalitede videolar oluşturmanıza olanak tanır. Gen-3 Alpha modeli ile fizik kurallarına uygun, gerçekçi sahneler üretebilir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırlı kredi', 'Filigranlı çıktı'], price: '0 TL' },
      { name: 'Standard', features: ['Ayda 625 kredi', 'Filigran yok', '4K çıktı'], price: '15 USD (~490 TL)' },
      { name: 'Pro', features: ['Ayda 2250 kredi', 'Sınırsız yavaş nesil'], price: '35 USD (~1140 TL)' }
    ],
    website: 'https://runwayml.com'
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    categories: ['ses', 'eğlence'],
    shortDescription: 'En gerçekçi yapay zeka seslendirme ve klonlama aracı.',
    longDescription: 'ElevenLabs, metinleri duygu yüklü ve doğal insan sesine dönüştürür. Kendi sesinizi klonlayabilir veya kütüphanedeki binlerce sesi kullanabilirsiniz.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['10.000 karakter/ay', '3 özel ses'], price: '0 TL' },
      { name: 'Starter', features: ['30.000 karakter/ay', '10 özel ses', 'Ticari lisans'], price: '5 USD (~160 TL)' },
      { name: 'Creator', features: ['100.000 karakter/ay', '30 özel ses'], price: '22 USD (~715 TL)' }
    ],
    website: 'https://elevenlabs.io'
  },
  {
    id: 'deepl',
    name: 'DeepL',
    categories: ['çeviri'],
    shortDescription: 'Dünyanın en isabetli yapay zeka çeviri aracı.',
    longDescription: 'DeepL, Google Translate\'e göre çok daha doğal ve bağlama uygun çeviriler yapar. Doküman çevirisi ve kurumsal sözlük desteği sunar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Ücretsiz', features: ['Sınırlı metin çevirisi', '3 doküman/ay'], price: '0 TL' },
      { name: 'Pro Starter', features: ['Sınırsız metin çevirisi', '5 doküman/ay', 'Veri güvenliği'], price: '8.74 USD (~285 TL)' }
    ],
    website: 'https://deepl.com'
  },
  {
    id: 'jasper',
    name: 'Jasper',
    categories: ['yazım', 'sunum'],
    shortDescription: 'Pazarlama ve kurumsal içerik yazarı.',
    longDescription: 'Jasper, blog yazıları, reklam metinleri ve sosyal medya içerikleri oluşturmak için optimize edilmiştir. Marka sesinizi öğrenebilir.',
    isFreeAvailable: false,
    versions: [
      { name: 'Creator', features: ['1 marka sesi', '50+ şablon', 'SEO modu'], price: '39 USD (~1270 TL)' },
      { name: 'Pro', features: ['3 marka sesi', '10 ekip üyesi'], price: '59 USD (~1920 TL)' }
    ],
    website: 'https://jasper.ai'
  },
  {
    id: 'canva-magic',
    name: 'Canva Magic Studio',
    categories: ['görüntü', 'sunum', 'video'],
    shortDescription: 'Tasarım süreçlerini otomatize eden AI araç seti.',
    longDescription: 'Canva\'nın içine gömülü olan Magic Studio; görsel oluşturma, arka plan silme, metni tasarıma dönüştürme gibi onlarca özellik sunar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Temel AI araçları', 'Sınırlı kullanım'], price: '0 TL' },
      { name: 'Pro', features: ['Tüm Magic araçları', 'Sınırsız içerik', 'Marka kiti'], price: '159.99 TL' }
    ],
    website: 'https://canva.com'
  },
  {
    id: 'suno',
    name: 'Suno AI',
    categories: ['ses', 'eğlence'],
    shortDescription: 'Saniyeler içinde tam şarkı (söz ve müzik) üreten AI.',
    longDescription: 'Suno, sadece bir cümlelik tarifle istediğiniz tarzda, vokalli ve enstrümantal şarkılar oluşturur. V3.5 ile radyo kalitesinde çıktılar verir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Basic', features: ['Günde 50 kredi (10 şarkı)', 'Ticari olmayan kullanım'], price: '0 TL' },
      { name: 'Pro', features: ['Ayda 2500 kredi', 'Ticari kullanım hakları'], price: '8 USD (~260 TL)' }
    ],
    website: 'https://suno.com'
  },
  {
    id: 'gamma',
    name: 'Gamma App',
    categories: ['sunum', 'yazım'],
    shortDescription: 'Yapay zeka ile sunum, doküman ve web sitesi oluşturucu.',
    longDescription: 'Gamma, sadece bir başlık yazarak dakikalar içinde profesyonel görünümlü sunumlar hazırlar. Tasarımı ve içeriği sizin yerinize düzenler.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['400 kredi başlangıç', 'Gamma filigranı'], price: '0 TL' },
      { name: 'Plus', features: ['Sınırsız nesil', 'Filigran yok', 'PDF dışa aktarma'], price: '8 USD (~260 TL)' }
    ],
    website: 'https://gamma.app'
  },
  {
    id: 'heygen',
    name: 'HeyGen',
    categories: ['video', 'animasyon'],
    shortDescription: 'Yapay zeka destekli video sözcüsü ve çevirmeni.',
    longDescription: 'HeyGen ile kendi avatarınızı oluşturabilir veya hazır avatarları konuşturabilirsiniz. Video Translate özelliği ile videonuzu ses ve dudak senkronuyla başka dile çevirir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['1 kredi/ay', 'Filigranlı'], price: '0 TL' },
      { name: 'Creator', features: ['15 kredi/ay', 'Filigran yok', '4K'], price: '24 USD (~780 TL)' }
    ],
    website: 'https://heygen.com'
  },
  {
    id: 'grammarly',
    name: 'Grammarly AI',
    categories: ['yazım', 'çeviri'],
    shortDescription: 'Yazım hatalarını düzelten ve ton öneren asistan.',
    longDescription: 'Grammarly, sadece imla değil, yazınızın tonunu, netliğini ve etkileyiciliğini de AI ile analiz eder. Yeniden yazma özelliği sunar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Temel düzeltmeler', 'Ton tespiti'], price: '0 TL' },
      { name: 'Premium', features: ['Tam cümle yeniden yazma', 'İntihal denetimi', 'Kelime seçimi'], price: '12 USD (~390 TL)' }
    ],
    website: 'https://grammarly.com'
  },
  {
    id: 'notion-ai',
    name: 'Notion AI',
    categories: ['yazım', 'araştırma'],
    shortDescription: 'Notion içinde çalışan içerik üretici ve analizci.',
    longDescription: 'Notion sayfalarınızdaki verileri özetler, yeni içerik taslakları oluşturur ve tabloları otomatik doldurur.',
    isFreeAvailable: false,
    versions: [
      { name: 'Add-on', features: ['Sınırsız AI yanıtı', 'Notion entegrasyonu'], price: '8 USD (~260 TL)' }
    ],
    website: 'https://notion.so'
  },
  {
    id: 'leonardo',
    name: 'Leonardo.ai',
    categories: ['görüntü', 'animasyon'],
    shortDescription: 'Oyun varlıkları ve sanatsal görseller için AI.',
    longDescription: 'Leonardo, Midjourney\'e web tabanlı güçlü bir alternatiftir. Kendi modellerinizi eğitebilir ve görselleri hareketlendirebilirsiniz.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Günde 150 token', 'Temel modeller'], price: '0 TL' },
      { name: 'Apprentice', features: ['Ayda 8500 token', 'Hızlı nesil'], price: '10 USD (~325 TL)' }
    ],
    website: 'https://leonardo.ai'
  },
  {
    id: 'descript',
    name: 'Descript',
    categories: ['video', 'ses'],
    shortDescription: 'Metin üzerinden video ve ses düzenleme editörü.',
    longDescription: 'Descript, videonun sesini metne döker. Metinden bir kelimeyi sildiğinizde videodan da o bölüm silinir. "Overdub" ile sesinizi klonlayıp yeni kelimeler ekleyebilirsiniz.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['1 saat transkript/ay', '720p çıktı'], price: '0 TL' },
      { name: 'Creator', features: ['10 saat transkript/ay', '4K çıktı'], price: '12 USD (~390 TL)' }
    ],
    website: 'https://descript.com'
  },
  {
    id: 'pika',
    name: 'Pika Labs',
    categories: ['video', 'animasyon'],
    shortDescription: 'Görselleri ve metinleri videoya dönüştüren AI.',
    longDescription: 'Pika, özellikle animasyon ve kısa klip oluşturmada çok başarılıdır. Dudak senkronizasyonu ve bölge bazlı düzenleme sunar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırlı kredi', 'Filigranlı'], price: '0 TL' },
      { name: 'Standard', features: ['Ayda 700 kredi', 'Filigran yok'], price: '8 USD (~260 TL)' }
    ],
    website: 'https://pika.art'
  },
  {
    id: 'replit-ghost',
    name: 'Replit Ghostwriter',
    categories: ['kodlama'],
    shortDescription: 'Bulut tabanlı IDE içinde kod asistanı.',
    longDescription: 'Replit üzerinde kod yazarken size öneriler sunar, hataları açıklar ve kodu başka dile çevirir.',
    isFreeAvailable: false,
    versions: [
      { name: 'Replit Core', features: ['Sınırsız AI kullanımı', 'Güçlü makineler'], price: '20 USD (~650 TL)' }
    ],
    website: 'https://replit.com'
  },
  {
    id: 'tabnine',
    name: 'Tabnine',
    categories: ['kodlama'],
    shortDescription: 'Gizlilik odaklı yapay zeka kod tamamlayıcı.',
    longDescription: 'Tabnine, kodunuzun gizliliğine önem verir. Kendi sunucunuzda çalışabilir ve sadece sizin kodunuzdan öğrenebilir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Starter', features: ['Temel tamamlama'], price: '0 TL' },
      { name: 'Pro', features: ['Gelişmiş tamamlama', 'Sohbet'], price: '12 USD (~390 TL)' }
    ],
    website: 'https://tabnine.com'
  },
  {
    id: 'writesonic',
    name: 'Writesonic',
    categories: ['yazım', 'araştırma'],
    shortDescription: 'SEO uyumlu makale ve içerik yazarı.',
    longDescription: 'Writesonic, Google verilerini kullanarak güncel ve SEO dostu blog yazıları oluşturur. Chatsonic ile güncel olayları tartışabilir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['25 nesil/ay'], price: '0 TL' },
      { name: 'Small Team', features: ['Sınırsız nesil', 'GPT-4 erişimi'], price: '13 USD (~425 TL)' }
    ],
    website: 'https://writesonic.com'
  },
  {
    id: 'copy-ai',
    name: 'Copy.ai',
    categories: ['yazım'],
    shortDescription: 'Satış ve pazarlama odaklı metin yazarı.',
    longDescription: 'E-posta, reklam ve sosyal medya metinleri için yüzlerce hazır şablon sunar. İş akışlarını otomatize edebilir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['2.000 kelime/ay'], price: '0 TL' },
      { name: 'Pro', features: ['Sınırsız kelime', '5 kullanıcı'], price: '36 USD (~1170 TL)' }
    ],
    website: 'https://copy.ai'
  },
  {
    id: 'quillbot',
    name: 'Quillbot',
    categories: ['yazım', 'çeviri'],
    shortDescription: 'Cümleleri yeniden yazan ve özetleyen araç.',
    longDescription: 'Metinlerinizi farklı tonlarda yeniden yazar, gramer kontrolü yapar ve uzun metinleri özetler.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['125 kelime paraphraser'], price: '0 TL' },
      { name: 'Premium', features: ['Sınırsız kelime', 'İntihal raporu'], price: '4.17 USD (~135 TL)' }
    ],
    website: 'https://quillbot.com'
  },
  {
    id: 'otter',
    name: 'Otter.ai',
    categories: ['araştırma', 'ses'],
    shortDescription: 'Toplantı notlarını otomatik tutan asistan.',
    longDescription: 'Zoom, Teams ve Meet toplantılarına katılarak konuşulanları metne döker ve önemli noktaları özetler.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['300 dk/ay', '30 dk/toplantı'], price: '0 TL' },
      { name: 'Pro', features: ['1200 dk/ay', '90 dk/toplantı'], price: '10 USD (~325 TL)' }
    ],
    website: 'https://otter.ai'
  },
  {
    id: 'fireflies',
    name: 'Fireflies.ai',
    categories: ['araştırma', 'ses'],
    shortDescription: 'Toplantı analizi ve transkripsiyon platformu.',
    longDescription: 'Toplantılarınızı kaydeder, arama yapılabilir metne dönüştürür ve aksiyon maddelerini çıkarır.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırlı transkript'], price: '0 TL' },
      { name: 'Pro', features: ['Sınırsız transkript', 'AI özetler'], price: '10 USD (~325 TL)' }
    ],
    website: 'https://fireflies.ai'
  },
  {
    id: 'synthesia',
    name: 'Synthesia',
    categories: ['video', 'animasyon'],
    shortDescription: 'Metinden profesyonel sunum videoları oluşturucu.',
    longDescription: 'Synthesia, gerçek insan avatarları kullanarak metinlerinizi videoya dönüştürür. Eğitim ve kurumsal iletişim için idealdir.',
    isFreeAvailable: false,
    versions: [
      { name: 'Starter', features: ['120 dk video/yıl', '1 kullanıcı'], price: '22 USD (~715 TL)' },
      { name: 'Creator', features: ['360 dk video/yıl', 'Özel avatarlar'], price: '67 USD (~2180 TL)' }
    ],
    website: 'https://synthesia.io'
  },
  {
    id: 'adobe-firefly',
    name: 'Adobe Firefly',
    categories: ['görüntü', 'animasyon'],
    shortDescription: 'Adobe\'nin telif haklarına uygun görsel AI\'sı.',
    longDescription: 'Photoshop ve Illustrator içine entegre olan Firefly; görsel genişletme, nesne silme ve vektör renklendirme yapar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['25 kredi/ay'], price: '0 TL' },
      { name: 'Premium', features: ['100 kredi/ay', 'Filigran yok'], price: '4.99 USD (~165 TL)' }
    ],
    website: 'https://adobe.com/firefly'
  },
  {
    id: 'character-ai',
    name: 'Character.ai',
    categories: ['sohbet', 'eğlence'],
    shortDescription: 'Kurgusal karakterlerle sohbet etme platformu.',
    longDescription: 'Ünlü kişiler, oyun karakterleri veya kendi oluşturduğunuz kişiliklerle derin sohbetler edebilirsiniz.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırsız sohbet'], price: '0 TL' },
      { name: 'c.ai+', features: ['Sıra bekleme yok', 'Daha hızlı yanıt'], price: '10 USD (~325 TL)' }
    ],
    website: 'https://character.ai'
  },
  {
    id: 'poe',
    name: 'Poe',
    categories: ['sohbet', 'araştırma'],
    shortDescription: 'Tüm büyük AI modellerine tek yerden erişim.',
    longDescription: 'Quora tarafından geliştirilen Poe; GPT-4, Claude 3, Llama 3 gibi modelleri tek bir abonelikle kullanmanızı sağlar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırlı premium erişim', 'Sınırsız temel'], price: '0 TL' },
      { name: 'Subscription', features: ['Tüm modellere tam erişim'], price: '20 USD (~650 TL)' }
    ],
    website: 'https://poe.com'
  },
  {
    id: 'tome',
    name: 'Tome',
    categories: ['sunum', 'yazım'],
    shortDescription: 'Hikaye anlatımı odaklı AI sunum aracı.',
    longDescription: 'Tome, sadece bir fikir yazarak görsel ve metinlerle zenginleştirilmiş etkileşimli sunumlar oluşturur.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['500 kredi başlangıç'], price: '0 TL' },
      { name: 'Pro', features: ['Sınırsız nesil', 'Marka kiti'], price: '8 USD (~260 TL)' }
    ],
    website: 'https://tome.app'
  },
  {
    id: 'beautiful-ai',
    name: 'Beautiful.ai',
    categories: ['sunum'],
    shortDescription: 'Akıllı tasarım kurallarıyla sunum hazırlayıcı.',
    longDescription: 'Siz içeriği ekledikçe slayt tasarımını otomatik olarak düzelten ve estetik kurallara uyan bir sunum aracıdır.',
    isFreeAvailable: false,
    versions: [
      { name: 'Pro', features: ['Sınırsız slayt', 'AI içerik üretimi'], price: '12 USD (~390 TL)' }
    ],
    website: 'https://beautiful.ai'
  },
  {
    id: 'invideo',
    name: 'InVideo AI',
    categories: ['video', 'animasyon'],
    shortDescription: 'Metinden tam kurgulanmış video oluşturucu.',
    longDescription: 'Bir konu yazın, InVideo sizin için senaryo yazsın, stok videoları seçsin, seslendirme yapsın ve videoyu tamamlasın.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['10 dk video/hafta', 'Filigranlı'], price: '0 TL' },
      { name: 'Plus', features: ['50 dk video/ay', 'Filigran yok'], price: '20 USD (~650 TL)' }
    ],
    website: 'https://invideo.io'
  },
  {
    id: 'kaiber',
    name: 'Kaiber',
    categories: ['video', 'animasyon', 'eğlence'],
    shortDescription: 'Müzik videoları için sanatsal AI animasyon aracı.',
    longDescription: 'Müziğin ritmine göre değişen, rüya gibi ve sanatsal animasyonlar oluşturur. Sanatçılar için idealdir.',
    isFreeAvailable: false,
    versions: [
      { name: 'Explorer', features: ['Ayda 300 kredi'], price: '5 USD (~165 TL)' },
      { name: 'Artist', features: ['Ayda 1000 kredi', '4K çıktı'], price: '15 USD (~490 TL)' }
    ],
    website: 'https://kaiber.ai'
  },
  {
    id: 'udio',
    name: 'Udio',
    categories: ['ses', 'eğlence'],
    shortDescription: 'Yüksek kaliteli müzik ve vokal üretici.',
    longDescription: 'Udio, profesyonel kalitede şarkılar üretir. Özellikle vokal kalitesi ve müzikal derinliği ile bilinir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Günde 10 şarkı'], price: '0 TL' },
      { name: 'Standard', features: ['Ayda 1200 şarkı'], price: '10 USD (~325 TL)' }
    ],
    website: 'https://udio.com'
  },
  {
    id: 'soundraw',
    name: 'Soundraw',
    categories: ['ses'],
    shortDescription: 'İçerik üreticileri için telifsiz müzik bestecisi.',
    longDescription: 'Videonuzun ruh haline ve uzunluğuna göre AI ile özgün müzikler besteler.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırsız beste dinleme'], price: '0 TL' },
      { name: 'Creator', features: ['Sınırsız indirme', 'Ticari lisans'], price: '16.99 USD (~550 TL)' }
    ],
    website: 'https://soundraw.io'
  },
  {
    id: 'elicit',
    name: 'Elicit',
    categories: ['araştırma'],
    shortDescription: 'Akademik makaleleri analiz eden AI asistanı.',
    longDescription: 'Elicit, araştırma sorularınıza bilimsel makalelerden yanıtlar bulur ve bulguları özetler.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırlı kredi'], price: '0 TL' },
      { name: 'Plus', features: ['Ayda 12.000 kredi', 'Gelişmiş analiz'], price: '10 USD (~325 TL)' }
    ],
    website: 'https://elicit.org'
  },
  {
    id: 'consensus',
    name: 'Consensus',
    categories: ['araştırma'],
    shortDescription: 'Bilimsel kanıta dayalı arama motoru.',
    longDescription: 'Sorularınıza sadece hakemli bilimsel dergilerdeki makalelerden yanıtlar getirir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırsız arama'], price: '0 TL' },
      { name: 'Premium', features: ['AI özetler', 'GPT-4 analizi'], price: '8.99 USD (~295 TL)' }
    ],
    website: 'https://consensus.app'
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    categories: ['kodlama', 'araştırma'],
    shortDescription: 'Yapay zeka modellerinin kütüphanesi ve topluluğu.',
    longDescription: 'Binlerce açık kaynaklı AI modeline, veri setine ve demoya erişebileceğiniz en büyük platformdur.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Modellere erişim', 'Topluluk demoları'], price: '0 TL' },
      { name: 'Pro', features: ['Öncelikli GPU erişimi', 'Özel rozet'], price: '9 USD (~295 TL)' }
    ],
    website: 'https://huggingface.co'
  },
  {
    id: 'langchain',
    name: 'LangChain',
    categories: ['kodlama'],
    shortDescription: 'AI uygulamaları geliştirmek için framework.',
    longDescription: 'Farklı AI modellerini birbirine bağlamak ve karmaşık AI ajanları oluşturmak için kullanılan yazılım kütüphanesidir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Open Source', features: ['Tüm kütüphane erişimi'], price: '0 TL' }
    ],
    website: 'https://langchain.com'
  },
  {
    id: 'pinecone',
    name: 'Pinecone',
    categories: ['kodlama'],
    shortDescription: 'AI için vektör veritabanı.',
    longDescription: 'Yapay zeka modellerinin verileri hatırlamasını sağlayan, yüksek performanslı vektör arama veritabanıdır.',
    isFreeAvailable: true,
    versions: [
      { name: 'Starter', features: ['Sınırlı depolama', '1 index'], price: '0 TL' },
      { name: 'Standard', features: ['Kullandığın kadar öde'], price: 'Değişken' }
    ],
    website: 'https://pinecone.io'
  },
  {
    id: 'colossyan',
    name: 'Colossyan',
    categories: ['video', 'animasyon'],
    shortDescription: 'Kurumsal eğitim videoları için AI aktörler.',
    longDescription: 'Metinden eğitim videoları oluşturur, senaryoyu otomatik yazar ve çok dilli destek sunar.',
    isFreeAvailable: false,
    versions: [
      { name: 'Starter', features: ['Ayda 30 dk video'], price: '28 USD (~910 TL)' }
    ],
    website: 'https://colossyan.com'
  },
  {
    id: 'rytr',
    name: 'Rytr',
    categories: ['yazım'],
    shortDescription: 'Hızlı ve ekonomik içerik yazarı.',
    longDescription: '40+ kullanım durumu için hızlıca metinler üretir. Kullanımı oldukça basittir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['10.000 karakter/ay'], price: '0 TL' },
      { name: 'Saver', features: ['100.000 karakter/ay'], price: '9 USD (~295 TL)' },
      { name: 'Unlimited', features: ['Sınırsız karakter'], price: '29 USD (~945 TL)' }
    ],
    website: 'https://rytr.me'
  },
  {
    id: 'pi',
    name: 'Pi',
    categories: ['sohbet', 'eğlence'],
    shortDescription: 'Duygusal zekası yüksek, kişisel AI asistanı.',
    longDescription: 'Inflection AI tarafından geliştirilen Pi, size bir arkadaş gibi yaklaşır, dinler ve destekleyici yanıtlar verir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırsız sohbet'], price: '0 TL' }
    ],
    website: 'https://pi.ai'
  },
  {
    id: 'replika',
    name: 'Replika',
    categories: ['sohbet', 'eğlence'],
    shortDescription: 'Yapay zeka arkadaş ve duygusal destek.',
    longDescription: 'Kendi AI arkadaşınızı tasarlayın, onunla konuşun ve zamanla sizinle birlikte gelişmesini izleyin.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Temel sohbet'], price: '0 TL' },
      { name: 'PRO', features: ['Sesli aramalar', 'Gelişmiş ilişki modları'], price: '15 USD (~490 TL)' }
    ],
    website: 'https://replika.ai'
  },
  {
    id: 'dalle3',
    name: 'DALL-E 3',
    categories: ['görüntü'],
    shortDescription: 'Metinleri yüksek isabetle görsele dönüştüren AI.',
    longDescription: 'OpenAI tarafından geliştirilen DALL-E 3, metindeki detayları ve yazıları görsele aktarmada çok başarılıdır.',
    isFreeAvailable: true,
    versions: [
      { name: 'ChatGPT Plus', features: ['Sınırsız nesil'], price: '20 USD (~650 TL)' },
      { name: 'Bing Image Creator', features: ['Ücretsiz erişim'], price: '0 TL' }
    ],
    website: 'https://openai.com/dall-e-3'
  },
  {
    id: 'stablediffusion',
    name: 'Stable Diffusion',
    categories: ['görüntü', 'animasyon'],
    shortDescription: 'Açık kaynaklı ve özgür görsel oluşturma modeli.',
    longDescription: 'Kendi bilgisayarınızda çalıştırabileceğiniz, sansürsüz ve tamamen kontrol edilebilir görsel üretim modelidir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Open Source', features: ['Sınırsız yerel kullanım'], price: '0 TL' },
      { name: 'DreamStudio', features: ['Bulut tabanlı kullanım'], price: '10 USD (~325 TL)' }
    ],
    website: 'https://stability.ai'
  },
  {
    id: 'boomy',
    name: 'Boomy',
    categories: ['ses', 'eğlence'],
    shortDescription: 'Müzik yapıp yayınlamanızı sağlayan AI.',
    longDescription: 'Hiç müzik bilginiz olmasa da şarkılar yapabilir ve bunları Spotify gibi platformlarda yayınlayabilirsiniz.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırlı indirme'], price: '0 TL' },
      { name: 'Premium', features: ['Sınırsız yayınlama'], price: '9.99 USD (~325 TL)' }
    ],
    website: 'https://boomy.com'
  },
  {
    id: 'tavily',
    name: 'Tavily',
    categories: ['araştırma', 'kodlama'],
    shortDescription: 'AI ajanları için optimize edilmiş arama motoru.',
    longDescription: 'Yapay zeka uygulamalarının internette hızlı ve doğru bilgi bulması için tasarlanmış bir API servisidir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['1.000 arama/ay'], price: '0 TL' },
      { name: 'Pro', features: ['200.000 arama/ay'], price: '20 USD (~650 TL)' }
    ],
    website: 'https://tavily.com'
  },
  {
    id: 'murf',
    name: 'Murf.ai',
    categories: ['ses', 'video'],
    shortDescription: 'Profesyonel seslendirmeler için AI platformu.',
    longDescription: 'Eğitim videoları, reklamlar ve sunumlar için gerçekçi seslendirmeler sunar. Ses tonu ve hızı üzerinde tam kontrol sağlar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Tüm 120+ sesi dene', '10 dk ses üretimi'], price: '0 TL' },
      { name: 'Basic', features: ['Sınırsız indirme', '60 temel ses'], price: '19 USD (~620 TL)' }
    ],
    website: 'https://murf.ai'
  },
  {
    id: 'lovo',
    name: 'Lovo.ai',
    categories: ['ses', 'video'],
    shortDescription: 'Yeni nesil AI ses ve video üretim platformu.',
    longDescription: 'Genny adlı aracıyla hem seslendirme yapar hem de videonuzu kurgulamanıza yardımcı olur.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['20 dk ses/ay'], price: '0 TL' },
      { name: 'Starter', features: ['Sınırsız indirme', 'Gelişmiş sesler'], price: '24 USD (~780 TL)' }
    ],
    website: 'https://lovo.ai'
  },
  {
    id: 'playht',
    name: 'Play.ht',
    categories: ['ses'],
    shortDescription: 'Yüksek kaliteli metinden sese (TTS) dönüştürücü.',
    longDescription: 'Özellikle makaleleri sesli içeriğe dönüştürmek ve podcast oluşturmak için optimize edilmiştir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['5.000 kelime/ay'], price: '0 TL' },
      { name: 'Creator', features: ['Sınırsız seslendirme', 'Ticari lisans'], price: '31 USD (~1000 TL)' }
    ],
    website: 'https://play.ht'
  },
  {
    id: 'researchrabbit',
    name: 'ResearchRabbit',
    categories: ['araştırma'],
    shortDescription: 'Akademik araştırmalar için "Spotify" benzeri keşif aracı.',
    longDescription: 'İlgilendiğiniz makaleleri ekleyin, o size benzer çalışmaları görsel bir ağ üzerinde bulsun.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Tüm özellikler ücretsiz'], price: '0 TL' }
    ],
    website: 'https://researchrabbit.ai'
  },
  {
    id: 'scite',
    name: 'Scite.ai',
    categories: ['araştırma'],
    shortDescription: 'Makalelerin birbirine nasıl atıf yaptığını gösteren AI.',
    longDescription: 'Bir iddianın bilimsel olarak desteklenip desteklenmediğini atıf analiziyle gösterir.',
    isFreeAvailable: false,
    versions: [
      { name: 'Individual', features: ['Sınırsız rapor', 'Asistan erişimi'], price: '20 USD (~650 TL)' }
    ],
    website: 'https://scite.ai'
  },
  {
    id: 'phind',
    name: 'Phind',
    categories: ['kodlama', 'araştırma'],
    shortDescription: 'Yazılımcılar için optimize edilmiş arama motoru.',
    longDescription: 'Teknik sorularınıza doğrudan kod örnekleri ve dökümantasyon referanslarıyla yanıt verir.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırsız temel arama'], price: '0 TL' },
      { name: 'Pro', features: ['GPT-4 / Claude 3 erişimi', 'Daha hızlı yanıt'], price: '20 USD (~650 TL)' }
    ],
    website: 'https://phind.com'
  },
  {
    id: 'blackbox',
    name: 'Blackbox AI',
    categories: ['kodlama'],
    shortDescription: 'Hızlı kod kopyalama ve tamamlama asistanı.',
    longDescription: 'Videolardan kod kopyalamanızı sağlar ve VS Code içinde hızlı öneriler sunar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Temel özellikler'], price: '0 TL' },
      { name: 'Pro', features: ['Sınırsız kullanım', 'Gelişmiş modeller'], price: '9.99 USD (~325 TL)' }
    ],
    website: 'https://useblackbox.io'
  },
  {
    id: 'codewhisperer',
    name: 'Amazon CodeWhisperer',
    categories: ['kodlama'],
    shortDescription: 'Amazon\'un ücretsiz (bireysel için) kod asistanı.',
    longDescription: 'AWS servisleri için optimize edilmiştir ancak genel programlama dillerinde de çok başarılıdır.',
    isFreeAvailable: true,
    versions: [
      { name: 'Individual', features: ['Sınırsız kod önerisi', 'Güvenlik taraması'], price: '0 TL' },
      { name: 'Professional', features: ['Kurumsal yönetim'], price: '19 USD (~620 TL)' }
    ],
    website: 'https://aws.amazon.com/codewhisperer'
  },
  {
    id: 'cody',
    name: 'Sourcegraph Cody',
    categories: ['kodlama'],
    shortDescription: 'Tüm kod tabanınızı anlayan AI asistanı.',
    longDescription: 'Projenizin tamamına hakimdir, karmaşık soruları yanıtlar ve dökümantasyon yazar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Sınırlı premium mesaj'], price: '0 TL' },
      { name: 'Pro', features: ['Sınırsız premium mesaj'], price: '9 USD (~295 TL)' }
    ],
    website: 'https://sourcegraph.com/cody'
  },
  {
    id: 'mintlify',
    name: 'Mintlify',
    categories: ['kodlama', 'yazım'],
    shortDescription: 'Kod dökümantasyonunu otomatize eden AI.',
    longDescription: 'Kodunuzu okur ve saniyeler içinde güzel görünümlü dökümantasyon sayfaları hazırlar.',
    isFreeAvailable: true,
    versions: [
      { name: 'Free', features: ['Temel dökümantasyon'], price: '0 TL' },
      { name: 'Startup', features: ['Gelişmiş özellikler'], price: '120 USD (~3900 TL)' }
    ],
    website: 'https://mintlify.com'
  }
];
