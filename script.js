const projectData = {
    onkotakip: {
        title: "OnkoTakip+: Yapay Zeka Destekli Onkoloji Tedavi ve Sağlık Takip Uygulaması",
        desc: `
            <div class="modal-lead">
                <strong>OnkoTakip+</strong>, onkoloji tedavi sürecindeki hastaların tıbbi süreçlerini düzenli biçimde takip etmelerine, yapay zeka destekli duygusal destek almalarına ve günlük yaşamlarını kolaylaştırmalarına yardımcı olmak amacıyla <strong>Flutter</strong> ve <strong>Firebase</strong> ile geliştirilmiş bütüncül bir mobil sağlık uygulamasıdır.
            </div>
            <h4 class="modal-section-title">Temel Özellikler ve Modüller</h4>
            <ul class="modal-feature-list">
                <li><strong>Kimlik Doğrulama & Hesap Yönetimi:</strong> Karşılama, Giriş Yap, Kayıt Ol ve Şifre Sıfırlama akışları (Firebase Auth) ile 81 il destekli Cloud Firestore profil kaydı.</li>
                <li><strong>Ana Sayfa & Yapay Zeka Duygu Asistanı:</strong> <em>Gemini 2.5 Flash</em> entegrasyonuyla onkoloji hastalarına özel empatik Türkçe sohbet desteği, hızlı duygu seçimi, son 7 günlük Duygu Geçmişi arşivi, Günlük Notlarım ve Günün Enerjisi (animasyonlu nefes egzersizi, olumlama kartları, farkındalık görevleri).</li>
                <li><strong>Tedavi Takip Modülü:</strong> Kanser türü, hastalık evresi ve tedavi protokolü gibi klinik bilgiler; vücut ağırlığı, su tüketimi ve iştah gibi fiziksel parametreler ile zaman damgalı İlaç Rehberim ve Yan Etki/Semptom günlüğü.</li>
                <li><strong>Kemo & Radyo Takvimi:</strong> Kemoterapi kür ve radyoterapi seans hedefleri, yüzdelik ilerleme çubukları, sıradaki tedavi geri sayımı ve seans bazlı hasta/doktor notları.</li>
                <li><strong>Rapor & Belgeler (PDF + NLP Analiz Motoru):</strong> Cihazdan PDF tıbbi rapor yükleme, metin çıkarma ve kritik, metabolik veya iyileşme belirteçlerini tespit ederek doktora sorulabilecek otomatik soru önerileri üretme.</li>
                <li><strong>Aynı Yolculuktayız (Anonim Topluluk):</strong> Kullanıcıların tedavi yolculuğu hikayelerini "Anonim Savaşçı" rumuzuyla diğer hastalarla güvenli biçimde paylaşabilmesi.</li>
                <li><strong>Doktor Takvimi:</strong> Takvim üzerinden gün seçerek doktor adı, hastane ve saat bilgileriyle randevu planlama ve takip.</li>
                <li><strong>Mini & Bilişsel Oyunlar ("Eğlence Vakti"):</strong> Tedavi sürecinde odaklanmayı destekleyen 5 egzersiz: Hafıza Oyunu, Dikkat Testi, Kelime Egzersizi, Mit mi Gerçek mi? ve Hız Testi.</li>
                <li><strong>Sağlık Haritası (Google Maps & Places API):</strong> Türkiye'nin 81 ilini kapsayan harita görünümü, kayıtlı şehre otomatik odaklanma ve yakındaki Hastane, Doktor ve Eczaneler için tek dokunuşla filtreleme.</li>
                <li><strong>Profilim:</strong> Kişisel bilgilerin ve anonim yolculuk hikayesinin anlık güncellenmesi.</li>
            </ul>
            <h4 class="modal-section-title">Güvenlik ve Mimari</h4>
            <p class="modal-subtext">Tüm API anahtarları (<code>GEMINI_API_KEY</code>, <code>GOOGLE_MAPS_API_KEY</code>) ve Firebase yapılandırma dosyaları (<code>.env</code>, <code>google-services.json</code>, <code>GoogleService-Info.plist</code>) <code>.gitignore</code> ile sürüm kontrolü dışında tutulmuştur; kaynak kodda sabit (hardcoded) API anahtarı bulunmamaktadır.</p>
            <div class="modal-callout">
                <strong>Tıbbi Sorumluluk Reddi:</strong> OnkoTakip+ yalnızca bilgilendirme, kişisel takip ve duygusal destek amaçlıdır. Yapay zeka yanıtları ve NLP rapor özetleri tıbbi tanı veya tedavi tavsiyesi niteliği taşımaz; uzman hekim görüşünün yerine geçmez.
            </div>
        `,
        tech: "Flutter, Dart (3.8+), Material 3, Firebase Auth, Cloud Firestore, Firebase Storage, Google Gemini 2.5 Flash, Google Maps & Places API, Syncfusion Flutter PDF, NLP Analiz Motoru, flutter_dotenv, Provider, fl_chart, Lottie, Audioplayers",
        link: "onkotakip.html",
        github: "https://github.com/hndnacar/onto_takip_app"
    },
    kurumsalasistan: {
        title: "Kurumsal Agentic Asistan: LangGraph, FastMCP & Langfuse Platformu",
        desc: `
            <div class="modal-lead">
                <strong>Kurumsal Agentic Asistan</strong>, kurumsal <strong>Envanter/Depo</strong> ve <strong>İnsan Kaynakları (İK)</strong> operasyonlarını JWT/RBAC yetkilendirmesi, çift katmanlı yazma koruması (Human-in-the-Loop + rol denetimi), anlamsal politika araması (FAISS RAG), kalıcı konuşma hafızası ve uçtan uca izlenebilirlikle yöneten üretime hazır çoklu ajan yapay zekâ platformudur.
            </div>
            <h4 class="modal-section-title">Üç Aşamalı Mimari ve Temel Modüller</h4>
            <ul class="modal-feature-list">
                <li><strong>Faz 1 — FastMCP Sunucuları &amp; Veri Katmanı:</strong> Resmi Python MCP SDK (<em>FastMCP Streamable HTTP</em>) ile geliştirilen <strong>Envanter MCP (:8001)</strong> (240 deterministik kurgusal ürün, 5 depo: <code>IST-MERKEZ</code>, <code>ANK-LOJISTIK</code>, <code>IZM-EGE</code>, <code>BRS-URETIM</code>, <code>ADN-GUNEY</code>) ve <strong>İK MCP (:8002)</strong> (25 kurgusal çalışan); her istekte <code>JWTTokenVerifier</code> ile Bearer JWT doğrulaması ve iş kuralı korumaları (eksi stok ile tarih çakışması engelleme).</li>
                <li><strong>Faz 2 — LangGraph Çoklu Ajan Orkestrasyonu (8 Düğüm):</strong> <code>supervisor_router</code> (JSON sınıflandırma + anahtar kelime yedeği) üzerinden 3 uzman ajana (<code>envanter_agent</code>, <code>ik_agent</code>, <code>genel_agent</code>) yönlendirme; geçici araç/ağ hatalarında en fazla 2 kez <code>hata_yeniden_dene</code> + <code>hata_geri_donus</code> akışı, iş kuralı hatalarını gereksiz tekrar etmeden doğrudan ajana bildirme ve <code>AsyncSqliteSaver</code> (<code>checkpoints.db</code>) ile oturum hafızası.</li>
                <li><strong>FAISS + Ollama Embeddings RAG (<code>politika_ara</code>):</strong> <code>docs/</code> altındaki 6 kurgusal İK politikası dokümanını (Yıllık/Mazeret İzni, Hastalık Raporu, Fazla Mesai %50/%100 Katsayıları, Uzaktan/Hibrit Çalışma, Yan Haklar, Harcırah/Seyahat) <code>chunk_size=600</code> / <code>chunk_overlap=100</code> ile parçalayıp <code>nomic-embed-text</code> ve SHA-256 <code>.index_hash</code> önbelleklemesiyle anlamsal olarak arar.</li>
                <li><strong>İstemci Katmanı (Web UI, CLI &amp; FastAPI):</strong> Sıfır harici bağımlılıklı tek sayfalık Web Sohbet Arayüzü (JWT rol seçici, canlı <code>/health</code> göstergesi, <code>session_id</code> rozeti, ajan/araç etiketleri, etkileşimli Onayla/Reddet kartı), 180s timeout destekli CLI istemcisi (<code>agents/cli.py</code>) ve OpenAPI 3.1 (<code>/docs</code>) destekli FastAPI <code>/chat</code> &amp; <code>/health</code> servisi.</li>
                <li><strong>Faz 3 — Langfuse Gözlemlenebilirlik, Eval &amp; CI/CD:</strong> <code>session_id</code> bazlı <code>LangfuseCallbackHandler</code> ile Cloud veya yerel Docker (PostgreSQL 15-alpine) otomatik seçimi; 6 dengeli kategoriden oluşan <strong>40 soruluk benchmark</strong> (<code>eval/dataset.json</code>, <code>eval/run_eval.py</code>, anahtar bilgi + <code>--llm-judge</code>, Ollama vs. Gemini maliyet/gecikme karşılaştırması) ve <strong>35/35 pytest</strong> + <code>ruff</code> + Docker Compose build GitHub Actions CI/CD hattı.</li>
            </ul>
            <h4 class="modal-section-title">MCP ve RAG Araç Kataloğu (7 Araç)</h4>
            <ul class="modal-feature-list">
                <li><strong>Okuma Araçları (<code>standart</code> / <code>yetkili</code>):</strong> <code>stok_sorgula</code>, <code>kritik_stok_listele</code>, <code>depo_ozeti</code> (Envanter MCP), <code>izin_bakiyesi_sorgula</code> (İK MCP) ve <code>politika_ara</code> (FAISS RAG).</li>
                <li><strong>Yazma Araçları (Yalnızca <code>yetkili</code> Rolü + HITL Zorunlu):</strong> <code>stok_hareketi_ekle</code> (stok giriş/çıkış, eksi stok engeli) ve <code>izin_talebi_olustur</code> (bakiye ve tarih çakışması doğrulaması).</li>
            </ul>
            <h4 class="modal-section-title">Güvenlik, JWT/RBAC ve Human-in-the-Loop (HITL)</h4>
            <p class="modal-subtext">Sistem çift katmanlı <em>savunmada derinlik</em> prensibiyle çalışır: Veri değiştiren bir araç çağrıldığında LangGraph grafiği önce <code>interrupt()</code> düğümünde duraklatılarak araç adı ve JSON argümanları için insan onayı (<code>Command(resume=...)</code>) ister; ardından FastMCP sunucusu gelen JWT içindeki <code>rol</code> değerini <code>require_yetkili_role()</code> ile denetleyerek <code>standart</code> rolden gelen tüm yazma girişimlerini reddeder. <code>config.yaml</code> ve <code>.env</code> üzerinden yerel <code>Ollama (llama3.2)</code> ile <code>Gemini 2.5 Flash</code> arasında tek satırla geçiş yapılabilir.</p>
            <div class="modal-callout">
                <strong>Veri Gizliliği &amp; Benchmark Notu:</strong> Tüm ürün, çalışan ve İK politikası kayıtları <strong>%100 kurgusal/sentetiktir</strong> (<em>Anadolu Kuzey Teknoloji A.Ş.</em>). 5 servislik Docker Compose (<code>envanter</code>, <code>ik</code>, <code>agent-api</code>, <code>langfuse</code>, <code>langfuse-db</code>) mimarisi 35/35 pytest testi ve 40 soruluk değerlendirme paketiyle doğrulanmıştır.
            </div>
        `,
        tech: "Python 3.11+, FastMCP (MCP SDK), LangGraph, LangChain 1.x, langchain-mcp-adapters, FastAPI (OpenAPI 3.1), FAISS, Ollama (Llama 3.2 & nomic-embed-text), Gemini 2.5 Flash, JWT/RBAC, AsyncSqliteSaver, Langfuse, Docker Compose, Pytest (35/35), Ruff, GitHub Actions, HTML/CSS/JS",
        link: "agentic-asistan.html",
        github: "https://github.com/hndnacar/agentic_asistan"
    },
    tubitak: {
        title: "TÜBİTAK Destekli Burs Başvuru Uygulaması",
        desc: "<br><strong>Durum (Situation):</strong> Öğrenciler farklı platformlara dağılmış burs ilanlarına ulaşmakta ve kurumların güvenilirliğini teyit etmekte zorlanıyor; burs veren kurumlar ise uygun adaylara erişimde verimlilik sorunu yaşıyordu.<br><br><strong>Görev (Task):</strong> Kurum ve öğrenci verilerinin güvenliğini ön planda tutan, kurumların meşruiyetini web siteleri üzerinden doğrulayan ve tüm burs fırsatlarını tek bir mobil platformda toplayan bir uygulama geliştirmeyi hedefledim.<br><br><strong>Eylem (Action):</strong> TÜBİTAK desteği kapsamında Flutter, Dart ve Firebase kullanarak kurum doğrulama, güvenli veri yönetimi ve öğrenci-burs eşleştirme özelliklerine sahip uçtan uca bir mobil uygulama geliştirdim.<br><br><strong>Sonuç (Result):</strong> Öğrencilerin doğrulanmış burslara tek noktadan güvenle başvurabildiği ve kurumların doğru adaylarla eşleşebildiği fonksiyonel bir mobil çözüm tamamlandı.",
        tech: "Flutter, Dart, Firebase",
        link: ""
    },
    pedagog: {
        title: "Çocuk Resimlerinden Psikolojik Analiz",
        desc: "<br><strong>Durum (Situation):</strong> Çocukların çizdiği resimlerin manuel olarak değerlendirilmesi zaman alıcı olabiliyor; nesne konumu, ölçek ve çizim yoğunluğu gibi görsel ipuçlarını destekleyecek objektif bir analiz aracına ihtiyaç duyuluyordu.<br><br><strong>Görev (Task):</strong> Çocuk çizimlerindeki figürleri otomatik olarak algılayıp konumsal ve oransal ölçütler üzerinden ön psikolojik analiz sunabilen yerel bir web uygulaması geliştirmeyi amaçladım.<br><br><strong>Eylem (Action):</strong> YOLO tabanlı nesne tespiti ve görüntü işleme teknikleriyle çizimlerdeki nesne konumu, yoğunluk ve ölçek metriklerini çıkaran bir yapay zeka modeli geliştirip yerel web arayüzüne entegre ettim.<br><br><strong>Sonuç (Result):</strong> Değerlendirme süreçlerine hızlı ve veri odaklı ön analiz desteği sağlayan bir yapay zeka prototipi ortaya çıktı.",
        tech: "Python, YOLO, Görüntü İşleme, HTML, CSS, JavaScript",
        link: ""
    },
    ajan: {
        title: "Lokal Yapay Zeka Ajanı ve İş Zekası Otomasyonu",
        desc: "<br><strong>Durum (Situation):</strong> İş zekası süreçlerindeki tekrarlayan veri akışlarının manuel yürütülmesi zaman kaybına neden oluyor, bulut bağımlı yapay zeka servisleri ise maliyet ve gizlilik kısıtları doğuruyordu.<br><br><strong>Görev (Task):</strong> Tamamen yerel ortamda çalışan bir yapay zeka ajanı oluşturmak ve iş zekası modelinin tüm iş akışlarını otomatikleştirmek hedeflendi.<br><br><strong>Eylem (Action):</strong> ONNX ile lokalde çalışan yapay zeka ajanını geliştirdim ve n8n platformu üzerinden iş zekası modelinin veri işleme ve bildirim süreçlerini uçtan uca otomatikleştiren yerel bir web uygulaması tasarladım.<br><br><strong>Sonuç (Result):</strong> Dış servis bağımlılığı olmadan çalışan, iş zekası operasyonlarında manuel iş yükünü azaltan verimli bir yerel otomasyon sistemi elde edildi.",
        tech: "ONNX, n8n, HTML, CSS, JavaScript",
        link: ""
    },
    saga: {
        title: "Saga Orkestrasyonu Otel Sistemi",
        desc: "<br><strong>Durum (Situation):</strong> Dağıtık mikroservis mimarilerinde oda ayırma, ödeme ve onay gibi çok adımlı rezervasyon süreçlerinde herhangi bir servisin hata vermesi durumunda veri tutarsızlığı riski oluşuyordu.<br><br><strong>Görev (Task):</strong> Mikroservisler arasında veri tutarlılığını koruyan ve hata durumlarında geri alma (telafi) adımlarını yöneten bir otel rezervasyon sistemi simüle etmeyi amaçladım.<br><br><strong>Eylem (Action):</strong> Backend tarafında Node.js ve NestJS ile Saga orkestrasyon desenini kurguladım; frontend tarafında ise rezervasyon akışını yöneten Flutter tabanlı mobil uygulamayı geliştirdim.<br><br><strong>Sonuç (Result):</strong> Hata anlarında işlemleri tutarlı biçimde geri alabilen, sürdürülebilir ve mimari bütünlüğe sahip bir dağıtık sistem simülasyonu başarıyla tamamlandı.",
        tech: "Flutter, Node.js, NestJS, Mikroservis Mimarisi, Saga Pattern",
        link: ""
    },
    veritabani: {
        title: "Veritabanı Tasarımı ve Yönetim Projesi",
        desc: "<br><strong>Durum (Situation):</strong> İlişkisel verilerin tutarsızlık ve veri tekrarı olmadan saklanması, hızlı sorgulanması ve düzenli biçimde yönetilmesi için sağlam bir veritabanı yapısına ihtiyaç vardı.<br><br><strong>Görev (Task):</strong> Veritabanı tasarımı, yönetimi ve karmaşık sorgu işlemlerini kapsayan güvenilir bir masaüstü uygulaması geliştirmeyi hedefledim.<br><br><strong>Eylem (Action):</strong> İlişkisel şema ve tablo yapılarını tasarladım; karmaşık SQL sorguları, veri bütünlüğü kuralları ve kayıt yönetimi işlevlerini içeren masaüstü arayüzünü hayata geçirdim.<br><br><strong>Sonuç (Result):</strong> Yüksek veri tutarlılığı sunan, karmaşık sorguları verimli şekilde çalıştıran kapsamlı bir veritabanı yönetim projesi geliştirildi.",
        tech: "SQL, Veritabanı Tasarımı, Masaüstü Uygulama Geliştirme",
        link: ""
    },
    ml: {
        title: "ML Model Performans Analizi",
        desc: "<br><strong>Durum (Situation):</strong> Makine öğrenmesi problemlerinde farklı algoritmaların performansını tek bir doğruluk metriğiyle değerlendirmek, özellikle dengesiz veri setlerinde yanıltıcı olabiliyordu.<br><br><strong>Görev (Task):</strong> Birden fazla makine öğrenmesi modelini istatistiksel olarak güvenilir metriklerle kıyaslayarak en başarılı modeli bilimsel ölçütlerle belirlemeyi amaçladım.<br><br><strong>Eylem (Action):</strong> En az üç farklı makine öğrenmesi modelini çapraz doğrulama (cross-validation) yöntemiyle test ettim; F1 skoru, özgüllük (specificity) ve doğruluk metrikleri üzerinden kapsamlı performans analizleri gerçekleştirdim.<br><br><strong>Sonuç (Result):</strong> Modellerin güçlü ve zayıf yönlerini net biçimde ortaya koyan, en verimli algoritmanın objektif olarak seçilmesini sağlayan karşılaştırmalı bir performans analizi elde edildi.",
        tech: "Python, Machine Learning, Cross-Validation, F1 Skoru, Performans Analizi",
        link: ""
    },
    gorüntüisleme: {
        title: "Manuel ve Hazır Kütüphane Tabanlı Görüntü İşleme",
        desc: "<br><strong>Durum (Situation):</strong> Hazır görüntü işleme kütüphanelerinin arka plandaki algoritmik işleyişini derinlemesine kavramak ve sağladıkları performans optimizasyonunu somut verilerle ölçmek gerekiyordu.<br><br><strong>Görev (Task):</strong> Görüntü işleme algoritmalarını hem hiçbir hazır kütüphane kullanmadan hem de OpenCV ve NumPy ile geliştirerek hız ve optimizasyon farklarını kıyaslamayı hedefledim.<br><br><strong>Eylem (Action):</strong> Google Colab ortamında piksel tabanlı görüntü işleme algoritmalarını sıfırdan manuel olarak kodladım; ardından aynı işlemleri OpenCV ve NumPy kütüphaneleriyle uygulayarak çalışma sürelerini ve kaynak kullanımını karşılaştırdım.<br><br><strong>Sonuç (Result):</strong> Görüntü işleme algoritmalarının temel mantığı pekiştirildi ve vektörel kütüphane kullanımının performans üzerindeki belirgin optimizasyon katkısı ortaya konuldu.",
        tech: "Python, Google Colab, OpenCV, NumPy",
        link: ""
    },
    bulut: {
        title: "AWS: Ölçeklenebilir Bulut Mimarisi Tasarımı",
        desc: "<br><strong>Durum (Situation):</strong> Değişken trafik yoğunluğu altında kesintisiz hizmet verebilen, tek nokta arızasına karşı dayanıklı ve ağ güvenliği katmanlarıyla korunan bir bulut altyapısına ihtiyaç duyuluyordu.<br><br><strong>Görev (Task):</strong> AWS üzerinde yüksek kullanılabilirliğe sahip ve CPU yüküne göre kaynaklarını dinamik olarak ölçekleyebilen bir sistem mimarisi tasarlamayı amaçladım.<br><br><strong>Eylem (Action):</strong> İki farklı erişilebilirlik bölgesinde (AZ) çalışan VPC altyapısı ve ağ güvenliği katmanlarını yapılandırdım; Application Load Balancer (ALB) ve Auto Scaling entegrasyonu ile CPU yüküne bağlı otomatik ölçekleme kuralları oluşturdum.<br><br><strong>Sonuç (Result):</strong> Yüksek erişilebilirlik, arıza toleransı ve dinamik kaynak yönetimi sunan ölçeklenebilir bir AWS bulut mimarisi başarıyla hayata geçirildi.",
        tech: "AWS, VPC, Application Load Balancer (ALB), Auto Scaling, Bulut Güvenliği",
        link: ""
    },
    oyun: {
        title: "Unity-C# Tabanlı Oyun Programlama",
        desc: "<br><strong>Durum (Situation):</strong> Gerçek zamanlı etkileşim, oyun fiziği ve nesne yönelimli yazılım tasarımını uygulamalı olarak bir araya getiren bir oyun projesi geliştirmek hedefleniyordu.<br><br><strong>Görev (Task):</strong> Unity oyun motoru ve C# kullanarak temel oyun döngüsüne, akıcı karakter kontrollerine ve sahne yönetimine sahip oynanabilir bir oyun oluşturmayı amaçladım.<br><br><strong>Eylem (Action):</strong> C# ile modüler oyun scriptleri, karakter hareket ve çarpışma mekanikleri, oyun durumu yönetimi ve kullanıcı arayüzü bileşenlerini Unity ortamında geliştirdim.<br><br><strong>Sonuç (Result):</strong> Akıcı oynanış sunan ve temiz kod yapısıyla geliştirilebilir bir Unity-C# oyunu tamamlandı.",
        tech: "Unity, C#, Oyun Mekaniği, OOP",
        link: ""
    },
    digitaltwin: {
        title: "Martur Fompak | Üretim Hattının Hafızası & Zaman Makinesi (3D Sanal İkiz)",
        desc: `
            <div class="modal-lead">
                <strong>Martur Zaman Makinesi</strong>, otomotiv Tier-1 koltuk üretim hatlarını (JIS/JIT) arıza sonrası müdahale eden reaktif yapıdan çıkarıp <strong>48 saat sonrasını görebilen proaktif bir 3D Sanal İkiz ve Yönetim Karar Destek Kokpitine</strong> dönüştürmek için <strong>Three.js (WebGL)</strong>, <strong>Python Flask</strong>, <strong>Chart.js</strong> ve yerel <strong>Ollama LLM</strong> ile geliştirilmiştir.
            </div>
            <h4 class="modal-section-title">Temel Özellikler ve Modüller</h4>
            <ul class="modal-feature-list">
                <li><strong>Canlı 3D Fabrika Sanal İkizi (Three.js):</strong> 4 özgün üretim istasyonu (ST-01 Metal İskelet Kaynak + kıvılcım, ST-02 Isıtmalı Sünger Kürleme Tüneli, ST-03 Kılıf Dikim &amp; Giydirme + kumaş rulo ünitesi, ST-04 Optik Lazer Kalite Kapısı), animasyonlu fabrika operatörleri, devriye gezen vardiya mühendisi, arka koridorda hareket eden otonom AGV aracı, aşamalı dönüşen koltuklar (metal iskelet → sarı sünger → kılıflı koltuk) ve canlı 3D tavan Andon panosu.</li>
                <li><strong>48 Saatlik Zaman Makinesi &amp; Karşı-Olgusal Müdahale Kartları:</strong> Zaman sürgüsü ve <em>▶ Oynat</em> animasyonuyla T+0'dan T+48 saate kadar oluşacak darboğazlar önceden izlenir; risk eşiği geçildiğinde açılan 3 karar kartıyla (Önleyici Bakım, Dinamik Paralel Hücre Dengeleme ve yüksek rework riskli Hat Hızı +%10) gerçek hatta dokunmadan etki analizi yapılır.</li>
                <li><strong>Çoklu Tesis &amp; OEM Program Senaryoları:</strong> Bursa Ana Tesis (HAT A-01 · OEM-1 B-SUV Ön Koltuk JIS), Kütahya Sünger &amp; Montaj (HAT B-04 · OEM-2 C-Segment Arka Koltuk) ve Bursa Metal &amp; İskelet (HAT C-02 · OEM-3 Ticari Modüler) hatları arasında anlık geçiş.</li>
                <li><strong>Yönetim Karar Merkezi Çekmecesi (Finans &amp; 48s Grafik):</strong> 3D sahneyi kapatmadan açılan yan çekmecede Chart.js destekli 48 saatlik Müdahalesiz vs. Aktif OEE tahmin grafiği, ROI (%), CO₂ kazanımı (kg) ve 3 senaryolu Yönetici Karşılaştırma Matrisi.</li>
                <li><strong>90 Günlük Kurumsal Vardiya Hafızası &amp; Canlı What-If Simülatörü:</strong> Geçmiş benzer vardiya olaylarını (% eşleşme skoru ve kanıtlanmış çözümleriyle) sunar; Ortam Nemi, OEM Sipariş Yükü, Birim Koltuk Katkı Payı (€) ve OEM Gecikme Cezası (€) sürgüleriyle canlı duyarlılık analizi yapar.</li>
                <li><strong>Yönetici AI Danışmanı, Karar Onayı &amp; Kurul Raporu:</strong> Hazır kurul soruları/serbest Q&amp;A, rol bazlı karar onayıyla otomatik <code>MF-WO-YYYYMMDD-XXX</code> iş emri denetim izi (Audit Trail) ve tek tıkla yazdırılabilir HTML/PDF Yönetici Kurulu Raporu indirme.</li>
                <li><strong>Çift Modlu Çalışma:</strong> Hem <code>python app.py</code> (Flask + Ollama) üzerinden hem de kurulumsuz olarak doğrudan <code>index.html</code> (<code>file://</code>) açılışında dahili yerel motorla kesintisiz çalışır.</li>
            </ul>
            <h4 class="modal-section-title">Üretim &amp; Yönetim Metrikleri (OEE · OEM JIS SLA · Finans)</h4>
            <ul class="modal-feature-list">
                <li><strong>OEM JIS SLA (%):</strong> Otomobil üreticisinin (OEM) montaj bandındaki araç sırasına göre tam sıralı (Just-In-Sequence) ve sözleşmeye (SLA) uygun teslimat güvencesini ölçer; gecikme durumunda doğacak OEM hat duruş cezası riskini önceden hesaplar.</li>
                <li><strong>Hat Verimliliği (OEE) &amp; İstasyon Kuyruğu (WIP):</strong> Kullanılabilirlik × Performans × Kalite skoru ile her istasyonun çevrim süresi (sn) ve önünde bekleyen ara stok (kuyruk) yığılmasını canlı takip eder.</li>
                <li><strong>Net Finansal Etki (€) &amp; Yıllık Ölçek:</strong> Kayıp koltuk adedi, birim katkı payı (88 €) ve OEM gecikme cezası (45 €/koltuk) üzerinden müdahalesiz zararı ve önleyici kararların net € kazancını şeffaf biçimde sunar.</li>
            </ul>
            <h4 class="modal-section-title">Yapay Zeka Mimarisi ve Güvenlik</h4>
            <p class="modal-subtext">Sistem 3 kademeli hibrit AI mimarisiyle çalışır: öncelikli olarak on-premise yerel <code>Ollama</code> REST API'sine bağlanır, opsiyonel olarak <code>.env</code> üzerinden OpenAI-uyumlu kurumsal API destekler ve çevrimdışı modda deterministik alan-uzmanı motoruna geçer. Tüm yapılandırma <code>.env</code> ve <code>.gitignore</code> ile korunur; kaynak kodda sabit gizli anahtar bulunmaz ve HTTP güvenlik başlıkları ile XSS koruması aktiftir.</p>
            <div class="modal-callout">
                <strong>Kurumsal Entegrasyon Notu:</strong> Bu sürüm, NVIDIA Omniverse &amp; Isaac Sim yaklaşımlarının standart donanımlara taşınmış web tabanlı 3D Dijital İkiz prototipidir (sentetik/parametrik simülasyon verisi kullanır). Sonraki fazlarda PLC/OPC-UA sensör akışları ve MCP sunucuları üzerinden SAP PM/MES sistemlerine bağlanacak şekilde modüler tasarlanmıştır.
            </div>
        `,
        tech: "Three.js (WebGL), Python, Flask, Chart.js, Ollama (Qwen3), HTML5, CSS3, JavaScript, On-Premise AI, Digital Twin, What-If Simulation, NVIDIA Omniverse & Isaac Sim (Bilgi Birikimi)",
        link: "martur-zaman-makinesi.html",
        github: "https://github.com/hndnacar/martur-zaman-makinesi"
    },
    seatevo: {
        title: "Seat Evo: AI Vision ve Otomotiv Koltuk Simülasyonu",
        desc: "<br><strong>Durum (Situation):</strong> Martur Fompak International'daki stajım sırasında düzenlenen AI Days etkinliğinde, araç koltuğunun sürüş güvenliği ve konfor üzerindeki kritik rolünü ve üretimdeki yapay zeka uygulamalarını ziyaretçilerin doğrudan deneyimleyebileceği dikkat çekici bir projeye ihtiyaç vardı.<br><br><strong>Görev (Task):</strong> Otomobil koltuğunu odağa alarak ahşap tabureden akıllı VIP kabine kadar 4 aşamalı koltuk evrimini ve entegre yapay zeka modüllerini etkileşimli biçimde gösteren bir simülasyon geliştirmeyi hedefledim.<br><br><strong>Eylem (Action):</strong> Three.js ve JavaScript ile dinamik S-viraj fiziği, koltuk sarsıntı/yatma mekaniği ve 4 aşamalı 3D koltuk modelleri tasarladım. OSB 4-Köşe kaynak kontrolü (OK/NOK tespiti ve kalibrasyon), Akçalar sünger yan destek basınç haritası/başlık damga doğrulaması ve gece fırtınasında 37°C ısıtma ile ambiyansı otomatik yöneten Otonom Kabin AI modüllerini 3D-2D Computer Vision katmanıyla entegre ettim; ayrıca canlı sürüş telemetrisiyle çalışan yerel Ollama (Llama 3.2) destekli AI Başmühendis sohbet ajanını ve Ar-Ge karar quizlerini ekledim.<br><br><strong>Sonuç (Result):</strong> AI Days katılımcılarının sürüş sırasında koltuk mühendisliğinin farkını birebir hissetmesini sağlayan, görüntü işleme ve otonom kabin teknolojilerini tek bir interaktif deneyimde birleştiren dikkat çekici bir demo uygulaması ortaya çıktı.",
        tech: "Three.js, WebGL, HTML5, CSS3, Tailwind CSS, JavaScript, Ollama (Llama 3.2), 3D-2D Computer Vision",
        link: ""
    },
    smartdoc: {
        title: "SmartDoc: Kurumsal Dökümanlar İçin Yerel RAG Asistanı",
        desc: `
            <div class="modal-lead">
                <strong>SmartDoc</strong>, kurumsal PDF dökümanlarını (İnsan Kaynakları politikaları, etik ilkeler, teknik üretim kılavuzları, kalite ve İSG prosedürleri vb.) tamamen <strong>yerel dil modelleri (Ollama)</strong>, <strong>çok dilli Hugging Face gömme modelleri</strong> ve <strong>FAISS vektör veritabanı</strong> ile indeksleyip Türkçe soru-cevap yapabilen uçtan uca bir <strong>RAG (Retrieval-Augmented Generation)</strong> platformudur.
            </div>
            <h4 class="modal-section-title">Öne Çıkan Özellikler ve Modüller</h4>
            <ul class="modal-feature-list">
                <li><strong>%100 Yerel Çalışma &amp; Kurumsal Veri Gizliliği:</strong> PDF metin çıkarma (<code>PyPDFLoader</code>), parçalama (<code>chunk_size=1000</code>, <code>chunk_overlap=200</code>), çok dilli vektörleştirme (<code>paraphrase-multilingual-MiniLM-L12-v2</code>), FAISS araması (<code>k=3</code>) ve Ollama (<code>mistral</code> / <code>llama3.2</code>, <code>temperature=0.0</code>) çıkarımı tamamen yerel makinede çalışır; kurumsal belgeler dış sunuculara gönderilmez.</li>
                <li><strong>4 Sekmeli Kurumsal Web Paneli (<code>index.html</code>):</strong> Demo giriş doğrulamalı oturum ekranı, model/FAISS/sistem sağlığı kartlarını gösteren <em>Gösterge Paneli</em>, tek tıkla canlı PDF yükleme ve anlık FAISS indeksleme sunan <em>Döküman Yönetimi</em>, departman bazlı eğitim istatistiklerini gösteren <em>İK Raporları</em> ve tek tıkla hafıza sıfırlayan (<code>POST /clear_memory</code>) <em>Sistem Ayarları</em>.</li>
                <li><strong>Yüzen BI Asistanı &amp; Halüsinasyon Koruması:</strong> Hem sayfa içinden hem sohbet penceresindeki ataş ikonundan PDF yükleyebilir; bağlamda bilgisi bulunmayan sorularda uydurma yanıt yerine <em>"Bu konu hakkında dökümanlarda bilgi bulamadım"</em> reddetme yanıtı üreten sıkı Türkçe sistem istemi ve <em>Kaynaktan Teyitli</em> rozeti sunar.</li>
                <li><strong>Kullanıcı Geri Bildirimi &amp; Sürekli İyileştirme Döngüsü (SQLite):</strong> Her asistan yanıtının altında 👍/👎 değerlendirme butonları ve isteğe bağlı kısa yorum (300 karakter) alanı bulunur; kayıtlar soru, cevap, getirilen bağlam parçaları, model adı ve zaman damgasıyla yerel <code>feedback/feedback.db</code> dosyasına yazılır (<code>POST /feedback</code>, <code>PATCH /feedback/&lt;id&gt;</code>).</li>
                <li><strong>Raporlama ve Test Seti Besleme Araçları:</strong> <code>feedback/report.py</code> memnuniyet oranını, en çok 👎 alan soruları ve yorumları raporlar; <code>feedback/export_to_eval.py</code> seçilen olumsuz geri bildirimleri mükerrer kontrolü yaparak <code>category: "from_feedback"</code> etiketiyle doğrudan <code>eval/dataset.json</code> test setine aktarır.</li>
                <li><strong>Flask REST API &amp; LCEL Boru Hattı:</strong> <code>POST /ask</code>, <code>POST /upload</code>, <code>GET /list_docs</code>, <code>POST /clear_memory</code>, <code>POST /feedback</code> ve <code>PATCH /feedback/&lt;id&gt;</code> uç noktalarıyla tam uçtan uca orkestrasyon sağlar.</li>
            </ul>
            <h4 class="modal-section-title">RAGAS Baseline Değerlendirme Sonuçları (45 Soruluk Türkçe Test Seti)</h4>
            <ul class="modal-feature-list">
                <li><strong>Cevaplanabilir Sorular (n = 35 | 19 Direct, 16 Multi-hop):</strong> <strong>Context Recall: 0.9024</strong> (Direct: 0.9474, Multi-hop: 0.8490), <strong>Answer Relevancy: 0.8659</strong> (Direct: 0.8634, Multi-hop: 0.8689), <strong>Faithfulness: 0.6793</strong> (Direct: 0.6482, Multi-hop: 0.7162) ve <strong>Context Precision: 0.5048</strong> (Direct: 0.7544, Multi-hop: 0.2083).</li>
                <li><strong>Cevapsız Sorular — Unanswerable (n = 10):</strong> 7 soruda doğru reddetme (<code>%70.00</code>, Q36, Q38, Q39, Q41–Q44), 3 soruda halüsinasyon (<code>%30.00</code>, Q37, Q40, Q45).</li>
                <li><strong>Örnek Bilgi Bankası:</strong> <code>MarturFompak2.pdf</code> (İK ve Etik Politikaları, HR-2026-002) ve <code>MarturFompak3.pdf</code> (Teknik Kılavuzlar ve Üretim Süreçleri, TECH-2026-003) belgeleriyle kullanıma hazır FAISS indeksi içerir.</li>
            </ul>
            <h4 class="modal-section-title">Gizlilik ve Güvenlik</h4>
            <p class="modal-subtext">RAGAS yargıç (judge) puanlaması yalnızca isteğe bağlı değerlendirme aşamasında <code>.env</code> içindeki <code>GEMINI_API_KEY</code> ile çalışır. <code>.env</code>, yerel kullanıcı geri bildirimlerini tutan <code>feedback/feedback.db</code>, değerlendirme önbelleği <code>eval/.cache/</code> ve yerel gizli test belgeleri <code>.gitignore</code> ile sürüm kontrolü dışında tutulur; depoda yalnızca boş şablon <code>.env.example</code> paylaşılır.</p>
            <div class="modal-callout">
                <strong>Metrik Değerlendirme Notu:</strong> Cevapsız (unanswerable) sorularda <em>Answer Relevancy</em> doğru reddetme yanıtlarını <code>0.0000</code> ile cezalandırabildiği ve <em>Context Precision</em> doğası gereği <code>0.0000</code> döndürdüğü için, <code>eval/run_ragas.py</code> cevaplanabilir ve cevapsız soruları ayrı raporlayarak güvenilir baseline ölçümü sunar.
            </div>
        `,
        tech: "Python 3.10+, Flask, Flask-CORS, LangChain (LCEL), FAISS, Ollama (Mistral / Llama 3.2), Hugging Face Embeddings (MiniLM-L12-v2), PyPDF, SQLite, RAGAS, Gemini Judge, HTML5, CSS3, JavaScript",
        link: "smartdoc.html",
        github: "https://github.com/hndnacar/smartdoc_project"
    },
};

function openProject(id) {
    const project = projectData[id];
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('modal-body');

    const isStructuredDesc = project.desc.includes('modal-lead') || project.desc.includes('modal-feature-list');
    const descMarkup = isStructuredDesc
        ? `<div class="modal-desc-structured">${project.desc}</div>`
        : `<p class="modal-desc-plain"><strong>Açıklama:</strong> ${project.desc}</p>`;

    const isExternalLink = project.link && /^https?:\/\//i.test(project.link);
    const linkTarget = isExternalLink ? ' target="_blank" rel="noopener noreferrer"' : '';
    const primaryBtn = project.link !== "#"
        ? `<a href="${project.link || '#'}"${linkTarget} class="btn-main">Projeye Git</a>`
        : "";
    const githubBtn = project.github
        ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn-outline">GitHub Deposu</a>`
        : "";

    body.innerHTML = `
        <div class="project-details">
            <h2>${project.title}</h2>
            ${descMarkup}
            <div class="modal-tech-box">
                <strong>Kullanılan Teknolojiler:</strong>
                <span>${project.tech}</span>
            </div>
            <div class="modal-actions">
                ${primaryBtn}
                ${githubBtn}
            </div>
        </div>
    `;
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
    modal.scrollTop = 0;
    const modalContent = modal.querySelector('.modal-content');
    if (modalContent) modalContent.scrollTop = 0;
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('project-modal');
        if (modal && modal.style.display === 'block') {
            closeProject();
        }
    }
});

function closeProject() {
    document.getElementById('project-modal').style.display = "none";
    document.body.style.overflow = "";
}

// Modal dışına tıklayınca kapatma
window.onclick = function(event) {
    const modal = document.getElementById('project-modal');
    if (event.target == modal) {
        modal.style.display = "none";
        document.body.style.overflow = "";
    }
}// 1. Sayfa kaydırdıkça bölümlerin yumuşakça gelmesi
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// 2. Modern Halka İmleç
const cursor = document.querySelector("#cursor-outline");
window.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX - 15 + "px";
    cursor.style.top = e.clientY - 15 + "px";
});

// Linklere gelince imleç büyüsün
document.querySelectorAll('a, .card, .photo-frame').forEach(item => {
    item.addEventListener('mouseenter', () => { cursor.style.transform = "scale(1.8)"; cursor.style.background = "rgba(0, 209, 178, 0.1)"; });
    item.addEventListener('mouseleave', () => { cursor.style.transform = "scale(1)"; cursor.style.background = "transparent"; });
});

// 3. Giriş Sayfası Dinamik Yazı Efekti (Typer)
const typer = document.querySelector('.typer');
const words = typer.getAttribute('data-words').split(',');
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typer.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typer.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 1500; // Kelime bittiğinde bekleme süresi
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Efekti başlat
typeEffect();