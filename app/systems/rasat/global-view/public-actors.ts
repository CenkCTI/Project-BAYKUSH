export type ActorCategory = string;
export type PublicActor = {
  id: string;
  name: string;
  aliases: readonly string[];
  countryCode: string;
  category: ActorCategory;
  description: string;
  association: string;
  motivations: readonly string[];
  targets: readonly string[];
  sectors: readonly string[];
  activityStatus: string;
  lastObserved: string;
  lastOperation: string;
  techniques: readonly string[];
  reviewedOn: string;
  sources: readonly { title: string; url: string }[];
};

// Editorially selected CİTEM research snapshot, 2026-12-30. Source claims and uncertainty are preserved.
// XX means no country recorded; it is not a map country.
export const UNASSIGNED_COUNTRY_CODE = "XX";
export const publicActors: readonly PublicActor[] = [
  {
    "id": "ru-mummy-spider",
    "name": "MUMMY SPIDER",
    "aliases": [
      "TA542",
      "Mealybug"
    ],
    "countryCode": "RU",
    "category": "Siber suç / bildirilen küme",
    "description": "Kategori: Siber suç / bildirilen küme. Ülke bağlantısı: CISA Rusya yanlısı aktörler bağlamında listeler; fiziksel köken ve devlet sponsorluğu kesin değil.\nEmotet'i işleten TA542/Mealybug olarak bilinen finansal motivasyonlu küme; botnet 2014'ten beri belgelenir. Stratejik amaç finansal kazanç, taktik amaç veri hırsızlığı ve zararlı yazılım dağıtımıdır. ESET'in gözlemlediği 2022–2023 hedefler bölgesel örneklerdir; evrensel öncelik değildir. Daha yeni operatör faaliyeti bu incelemede güçlü kaynakla doğrulanmadı; veri boşluğu inaktifliği ispatlamaz.\nHedef coğrafya: Küresel, Japonya, İtalya, İspanya, Meksika, Güney Afrika. Sektörler: Kurumsal ve bireysel kullanıcılar. Motivasyonlar: Finansal kazanç; Zararlı yazılım dağıtımı.\nDurum (30.12.2026): GÜNCEL FAALİYET DOĞRULANMADI. Son gözlem / kaynak dönemi: Nisan 2023 (ESET telemetrisi). Son belgelenen faaliyet veya önemli gelişme: ESET 2022–2023 spam kampanyalarını ve Nisan 2023 başında gözlemlenen duraklamayı raporladı. Ocak 2021 kolluk operasyonu sonrası botnet Kasım 2021'de geri dönmüştü.\nGenel yöntemler: Zararlı e-posta, Emotet botnet ve üçüncü taraf zararlı yazılım dağıtımı (tarihsel).",
    "association": "CISA Rusya yanlısı aktörler bağlamında listeler; fiziksel köken ve devlet sponsorluğu kesin değil.",
    "motivations": [
      "Finansal kazanç",
      "Zararlı yazılım dağıtımı"
    ],
    "targets": [
      "Küresel",
      "Japonya",
      "İtalya",
      "İspanya",
      "Meksika",
      "Güney Afrika"
    ],
    "sectors": [
      "Kurumsal ve bireysel kullanıcılar"
    ],
    "activityStatus": "GÜNCEL FAALİYET DOĞRULANMADI",
    "lastObserved": "Nisan 2023 (ESET telemetrisi)",
    "lastOperation": "ESET 2022–2023 spam kampanyalarını ve Nisan 2023 başında gözlemlenen duraklamayı raporladı. Ocak 2021 kolluk operasyonu sonrası botnet Kasım 2021'de geri dönmüştü.",
    "techniques": [
      "Zararlı e-posta, Emotet botnet ve üçüncü taraf zararlı yazılım dağıtımı (tarihsel)."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "europol.europa.eu — world%E2%80%99s most dangerous malware emotet disrupted through global action",
        "url": "https://www.europol.europa.eu/media-press/newsroom/news/world%E2%80%99s-most-dangerous-malware-emotet-disrupted-through-global-action"
      },
      {
        "title": "eset.com — eset research follows the comeback of the infamous botnet emotet",
        "url": "https://www.eset.com/us/about/newsroom/press-releases/eset-research-follows-the-comeback-of-the-infamous-botnet-emotet/"
      },
      {
        "title": "feodotracker.abuse.ch — faq",
        "url": "https://feodotracker.abuse.ch/faq/"
      },
      {
        "title": "www.eset.com — whats up with emotet",
        "url": "https://www.eset.com/blog/en/research/whats-up-with-emotet/"
      }
    ]
  },
  {
    "id": "by-andromeda-spider",
    "name": "Andromeda Spider",
    "aliases": [
      "Andromeda botnet operators",
      "Gamarue botnet operators"
    ],
    "countryCode": "BY",
    "category": "siber suç altyapısı/operatör grubu",
    "description": "Kategori: siber suç altyapısı/operatör grubu; Andromeda ve Gamarue zararlı yazılım/botnet adlarıdır, aktörün tam kimliği değildir. Belarus bağlantısı: 2017'de Belarus'ta bir şüpheli tutuklandı; coğrafi bağlantı, devlet sponsorluğu veya tüm operatörlerin Belarus kökeni anlamına gelmez. Faaliyet başlangıcı: en az 2011 (botnet). Hedef coğrafya: küresel, fırsatçı kullanıcı ve kuruluşlar. Stratejik amaç: mali kazanç ve zararlı yazılım dağıtımı. Durum (29.12.2026): ORİJİNAL ALTYAPI 2017'DE DAĞITILDI; operatör devamlılığı veya yeniden faaliyet doğrulanmadı. Son belgelenen gelişme: 29 Kasım 2017 tarihli uluslararası operasyon Andromeda botnetini etkisizleştirdi ve Belarus'ta bir şüpheli tutuklandı; bu kolluk olayıdır, son saldırı tarihi bilinmiyor.",
    "association": "Belarus — 2017'de Belarus'ta bir şüpheli tutuklandı; coğrafi bağlantı, devlet sponsorluğu veya tüm operatörlerin Belarus kökeni anlamına gelmez",
    "motivations": [
      "Finansal kazanç",
      "Zararlı yazılım dağıtımı"
    ],
    "targets": [
      "küresel, fırsatçı kullanıcı ve kuruluşlar"
    ],
    "sectors": [],
    "activityStatus": "ORİJİNAL ALTYAPI 2017'DE DAĞITILDI; operatör devamlılığı veya yeniden faaliyet doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "29 Kasım 2017 tarihli uluslararası operasyon Andromeda botnetini etkisizleştirdi ve Belarus'ta bir şüpheli tutuklandı; bu kolluk olayıdır, son saldırı tarihi bilinmiyor",
    "techniques": [
      "Genel taktikler: botnet aracılığıyla zararlı yazılım dağıtımı, fırsatçı enfeksiyonlar ve finansal suç faaliyeti."
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "europol.europa.eu — andromeda botnet dismantled in international cyber operation",
        "url": "https://www.europol.europa.eu/media-press/newsroom/news/andromeda-botnet-dismantled-in-international-cyber-operation"
      },
      {
        "title": "apt.etda.or.th — listgroups.cgi",
        "url": "https://apt.etda.or.th/cgi-bin/listgroups.cgi?c=Belarus"
      }
    ]
  },
  {
    "id": "by-belarusian-cyber-partisans",
    "name": "Belarusian Cyber Partisans",
    "aliases": [
      "Cyber Partisans",
      "Cyber Partisans BY"
    ],
    "countryCode": "BY",
    "category": "muhalif hacktivist kolektif",
    "description": "Kategori: muhalif hacktivist kolektif; Belarus kökenli siyasi bağlantı, devlet destekli APT değildir; üyelerin önemli bölümü yurtdışında olabilir. Faaliyet başlangıcı: 2020. Hedefler: Belarus ve Rusya, kamu, ulaştırma, medya ve sanayi. Stratejik amaç: Lukaşenko yönetimine karşı baskı oluşturmak ve Rusya'nın savaş faaliyetlerine karşı siyasi eylem yürütmek (grup beyanı ve gözlemlenen hedefleme). Durum (29.12.2026): FAALİYET SİNYALİ 2026; saldırı olayı ve atıf güveni ayrı. Son saldırı: 29 Ekim–1 Kasım 2026 Rosstat saldırısını Silent Crow ile birlikte üstlendi; Rosstat olay ve veri yayımlama kesintisini kabul etti, aktörün tüm veri sızıntısı ve etki iddiaları bağımsız doğrulanmadı.",
    "association": "Belarus — reported association; see profile for attribution caveats.",
    "motivations": [
      "Muhalif hacktivizm",
      "Lukaşenko yönetimine karşı siyasi faaliyet",
      "Ukrayna dayanışması"
    ],
    "targets": [
      "Belarus ve Rusya, kamu, ulaştırma, medya ve sanayi"
    ],
    "sectors": [],
    "activityStatus": "FAALİYET SİNYALİ 2026; saldırı olayı ve atıf güveni ayrı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Genel taktikler: veri sızıntısı iddiaları, web sitesi tahrifi, hizmet kesintisi ve politik etki."
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "reuters.com — partisans who paralyzed russian airports have track record disruptive hacks 2025 07 28",
        "url": "https://www.reuters.com/world/partisans-who-paralyzed-russian-airports-have-track-record-disruptive-hacks-2025-07-28/"
      },
      {
        "title": "by.cpartisans.org — about",
        "url": "https://by.cpartisans.org/en/about"
      },
      {
        "title": "themoscowtimes.com — cyberattack hits rosstat as hackers claim huge data theft a94146",
        "url": "https://www.themoscowtimes.com/2026/11/01/cyberattack-hits-rosstat-as-hackers-claim-huge-data-theft-a94146"
      },
      {
        "title": "reuters.com — rosstat delays key economic data publication again after october cyberattack 2026 12 28",
        "url": "https://www.reuters.com/technology/rosstat-delays-key-economic-data-publication-again-after-october-cyberattack-2026-12-28/"
      }
    ]
  },
  {
    "id": "by-moustachedbouncer",
    "name": "MoustachedBouncer",
    "aliases": [],
    "countryCode": "BY",
    "category": "APT",
    "description": "Kategori: APT; MITRE G1019. Belarus bağlantısı: ESET çıkar uyumunu orta güvenle değerlendiriyor; devlet kontrolü ve operatör kökeni kesin değil. Country alanı coğrafi/analitik bağlantıdır. Faaliyet başlangıcı: en az 2014. Hedefler: Belarus'taki yabancı elçilikler; iki Avrupa, bir Güney Asya, bir Afrika ülkesi (isimleri açıklanmadı). Stratejik amaç: diplomatik ve siyasi istihbarat toplama. Durum (29.12.2026): BELİRSİZ; 2014–2022 faaliyetleri belgelenmiş, daha yeni operasyon bu taramada doğrulanmadı. Son belgelenen saldırı: 2022'ye kadar Belarus'taki yabancı diplomatik kuruluşlara yönelik casusluk, ESET'in 10.08.2023 araştırmasında raporlandı.",
    "association": "Belarus — ESET çıkar uyumunu orta güvenle değerlendiriyor; devlet kontrolü ve operatör kökeni kesin değil",
    "motivations": [
      "Diplomatik casusluk",
      "Stratejik bilgi toplama"
    ],
    "targets": [
      "Belarus'taki yabancı elçilikler; iki Avrupa, bir Güney Asya, bir Afrika ülkesi (isimleri açıklanmadı)"
    ],
    "sectors": [],
    "activityStatus": "BELİRSİZ; 2014–2022 faaliyetleri belgelenmiş, daha yeni operasyon bu taramada doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "2022'ye kadar Belarus'taki yabancı diplomatik kuruluşlara yönelik casusluk, ESET'in 10.08.2023 araştırmasında raporlandı",
    "techniques": [
      "Genel taktikler: seçici ağ trafiği müdahalesi, casus yazılım ve hassas veri toplama."
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "eset.com — moustachedbouncer espionage against foreign diplomats in belarus",
        "url": "https://www.eset.com/blog/en/research/moustachedbouncer-espionage-against-foreign-diplomats-in-belarus/"
      },
      {
        "title": "attack.mitre.org — G1019",
        "url": "https://attack.mitre.org/groups/G1019/"
      }
    ]
  },
  {
    "id": "by-unc1151-frostyneighbor",
    "name": "UNC1151 / FrostyNeighbor",
    "aliases": [
      "UNC1151",
      "FrostyNeighbor",
      "TA445",
      "PUSHCHA",
      "Storm-0257",
      "UAC-0057"
    ],
    "countryCode": "BY",
    "category": "devlet bağlantılı APT",
    "description": "Kategori: devlet bağlantılı APT. Belarus bağlantısı: Mandiant yüksek güven; ordu bağlantısı orta güven; Ghostwriter ayrı ama ilişkili etki kampanyası. Faaliyet başlangıcı: en az 2016. Hedef: Polonya, Ukrayna, Litvanya, Letonya; kamu, savunma, medya ve siyasi kuruluşlar. Stratejik amaç: Belarus'un siyasi ve askerî çıkarlarına yönelik istihbarat toplama ve etki faaliyetlerine destek. Durum (29.12.2026): FAAL (2026 dönemi, yüksek güven); kesin güncel operasyon kapsamı bilinmiyor. Son belgelenen saldırı: Mayıs 2026 sonunda Ukrayna'da ulaştırma sektörüyle ilişkili bir üretim şirketine yönelik yıkıcı saldırı ESET tarafından raporlandı. Nihai amaç (sabotaj veya iz silme) ve Rus emir-komutası kesinleşmedi.",
    "association": "Belarus — Mandiant yüksek güven; ordu bağlantısı orta güven; Ghostwriter ayrı ama ilişkili etki kampanyası",
    "motivations": [
      "Siber casusluk",
      "Siyasi ve askerî istihbarat",
      "Etki operasyonları"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "FAAL (2026 dönemi, yüksek güven); kesin güncel operasyon kapsamı bilinmiyor",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Mayıs 2026 sonunda Ukrayna'da ulaştırma sektörüyle ilişkili bir üretim şirketine yönelik yıkıcı saldırı ESET tarafından raporlandı",
    "techniques": [
      "Genel taktikler: hedefli kimlik avı, kimlik bilgisi hırsızlığı, casusluk amaçlı hassas veri toplama, etki operasyonlarına destek, gözlemlenen veri silme faaliyeti."
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "cloud.google.com — unc1151 linked to belarus government",
        "url": "https://cloud.google.com/blog/topics/threat-intelligence/unc1151-linked-to-belarus-government"
      },
      {
        "title": "cert.pl — UNC1151 gmail campaign",
        "url": "https://cert.pl/en/posts/2026/06/UNC1151-gmail-campaign/"
      },
      {
        "title": "cert.pl — Report CP 2025.pdf",
        "url": "https://cert.pl/en/uploads/docs/Report_CP_2025.pdf"
      },
      {
        "title": "welivesecurity.com — frostyneighbor fresh mischief digital shenanigans",
        "url": "https://www.welivesecurity.com/en/eset-research/frostyneighbor-fresh-mischief-digital-shenanigans/"
      },
      {
        "title": "eset.com — eset apt activity report q2 2026 q3 2026",
        "url": "https://www.eset.com/blog/en/research/eset-apt-activity-report-q2-2026-q3-2026/"
      },
      {
        "title": "web-assets.esetstatic.com — apt activity report q2 2026 q3 2026.pdf",
        "url": "https://web-assets.esetstatic.com/dsg/apt-activity-report-q2-2026-q3-2026.pdf#page=21"
      }
    ]
  },
  {
    "id": "by-winter-vivern",
    "name": "Winter Vivern",
    "aliases": [
      "TA473",
      "UAC-0114",
      "TAG-70"
    ],
    "countryCode": "BY",
    "category": "APT, MITRE G1035",
    "description": "Kategori: APT, MITRE G1035. Belarus ve Rusya çıkarlarıyla uyumlu; kesin devlet sponsorluğu ve fiziksel köken bilinmiyor. Country alanı yalnızca araştırma/harita bağlantısı, Rusya bağlantısını dışlamaz. Faaliyet başlangıcı: en az Aralık 2020. Hedefler: Polonya, Ukrayna, Gürcistan, Litvanya, İtalya, Slovakya, Özbekistan, ABD; kamu, savunma, diplomasi, telekomünikasyon ve kritik altyapı. Stratejik amaç: bölgesel siyasi ve askerî istihbarat toplamak. Durum (29.12.2026): BELİRSİZ; 2025–2026 operasyonu bu taramada doğrulanmadı. Son belgelenen saldırı: Ekim–Aralık 2023 döneminde başta Gürcistan, Polonya ve Ukrayna olmak üzere 80'den fazla kuruluşun e-posta sistemleri hedeflendi; 2024'te raporlandı. TAG-70, kaynakların örtüşen aktivite kümesi olarak ele alınmıştır.",
    "association": "Belarus — reported association; see profile for attribution caveats.",
    "motivations": [
      "Siyasi ve askerî casusluk",
      "Stratejik istihbarat toplama"
    ],
    "targets": [
      "Polonya, Ukrayna, Gürcistan, Litvanya, İtalya, Slovakya, Özbekistan, ABD; kamu, savunma, diplomasi, telekomünikasyon ve kritik altyapı"
    ],
    "sectors": [],
    "activityStatus": "BELİRSİZ; 2025–2026 operasyonu bu taramada doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Ekim–Aralık 2023 döneminde başta Gürcistan, Polonya ve Ukrayna olmak üzere 80'den fazla kuruluşun e-posta sistemleri hedeflendi; 2024'te raporlandı",
    "techniques": [
      "Genel taktikler: kimlik avı, internet erişimli e-posta sistemlerindeki açıkların istismarı, e-posta veri toplama."
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "sentinelone.com — winter vivern uncovering a wave of global espionage",
        "url": "https://www.sentinelone.com/labs/winter-vivern-uncovering-a-wave-of-global-espionage/"
      },
      {
        "title": "recordedfuture.com — russia aligned tag 70 targets european government and military mail",
        "url": "https://www.recordedfuture.com/research/russia-aligned-tag-70-targets-european-government-and-military-mail"
      },
      {
        "title": "attack.mitre.org — G1035",
        "url": "https://attack.mitre.org/groups/G1035/"
      }
    ]
  },
  {
    "id": "bg-bg-elves",
    "name": "BG Elves",
    "aliases": [
      "Bulgarian Elves",
      "Българските елфи"
    ],
    "countryCode": "BG",
    "category": "Sivil OSINT ve siber aktivizm topluluğu",
    "description": "Kategori: Sivil OSINT ve siber aktivizm topluluğu; saldırgan APT veya suç grubu değildir. AFP araştırmasına göre 2023 yılında Kremlin yanlısı dezenformasyona karşı kuruldu. Faaliyet bölgeleri: Bulgaristan ve Romanya. Stratejik amaç: bilgi manipülasyonunu açığa çıkarmak ve toplumsal etkisini azaltmak. Taktik amaç: dezenformasyon ağlarını araştırmak, bulguları yayımlamak ve gazetecilik çalışmalarına destek vermek. Aralık 2024 propaganda finansmanı açıklamaları grubun iddialarıdır; tutarlar bağımsız doğrulanmış kabul edilmez. Mart 2025 Romanya bağlantılı araştırmaya ve Bulgaristan hayvan istismarı soruşturmasına OSINT desteği AFP tarafından raporlandı. Haziran 2025 haberleri faaliyetlerine ilişkin kanıt sağlar; 2026 devamlılığı ve devlet sponsorluğu doğrulanmadı. Yetkisiz erişim veya saldırgan operasyon atfı yapılmadı.",
    "association": "Bulgaria — reported association; see profile for attribution caveats.",
    "motivations": [
      "Dezenformasyonla mücadele",
      "Sivil aktivizm"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "OSINT, bilgi analizi, ağ ilişkileri analizi, dezenformasyonla mücadele"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "taipeitimes.com — 2003837980",
        "url": "https://www.taipeitimes.com/News/world/archives/2025/06/03/2003837980"
      },
      {
        "title": "bnrnews.bg — bg elves russia has paid millions of euro for propaganda and interference in the internal affairs of",
        "url": "https://bnrnews.bg/en/post/120963/bg-elves-russia-has-paid-millions-of-euro-for-propaganda-and-interference-in-the-internal-affairs-of-bulgaria"
      },
      {
        "title": "aubg.edu — Bulgaria Working Group Report May 2025 Mapping Disinformation Narratives in Bulgaria.pdf",
        "url": "https://www.aubg.edu/wp-content/uploads/2025/07/Bulgaria-Working-Group-Report_May-2025_Mapping-Disinformation-Narratives-in-Bulgaria.pdf"
      }
    ]
  },
  {
    "id": "bg-bulgarian-cyber-defence-command",
    "name": "Bulgarian Cyber Defence Command",
    "aliases": [
      "ККИПКО",
      "Communications and Information Support and Cyber Defence Command",
      "Командване за комуникационно-информационна поддръжка и киберотбрана"
    ],
    "countryCode": "BG",
    "category": "Bulgaristan Silahlı Kuvvetleri bünyesinde askerî iletişim, bilgi desteği ve siber savunma komutanlığı",
    "description": "Kategori: Bulgaristan Silahlı Kuvvetleri bünyesinde askerî iletişim, bilgi desteği ve siber savunma komutanlığı; saldırgan APT değildir. Kuruluş: 2021 olarak raporlanmıştır. Stratejik amaç: askerî siber savunma kapasitesi ve güvenli komuta-kontrol altyapısı geliştirmek. Taktik amaç: askerî ağları korumak, tehditleri izlemek ve olaylara müdahale etmek. Operasyonel kapsam: askerî bilgi sistemleri, güvenli iletişim ve müttefiklerle koordinasyon. MilCERT ve olay müdahalesi kabiliyetleri önceki araştırmada raporlanmıştır. Kamuya açık spesifik taarruzi saldırı veya son operasyon tarihi doğrulanmadı. Kurumsal rol ile operasyonel aktiflik ayrı değerlendirilmelidir. Kaynaklar analist incelemesine tabidir.",
    "association": "Bulgaria — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Askerî savunma"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Askerî ağ savunması, tehdit izleme, olay müdahalesi, güvenli iletişim"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "mod.bg — str480",
        "url": "https://www.mod.bg/en/str480"
      },
      {
        "title": "ccdcoe.org — The evolution of cyber forces in NATO countries.pdf",
        "url": "https://ccdcoe.org/uploads/2025/07/The_evolution_of_cyber_forces_in_NATO_countries.pdf"
      }
    ]
  },
  {
    "id": "cz-anonymous-czech",
    "name": "Anonymous Czech",
    "aliases": [
      "Čeští Anonymous",
      "Czech Anonymous"
    ],
    "countryCode": "CZ",
    "category": "Siyasi motivasyonlu hacktivist oluşum",
    "description": "Kategori: Siyasi motivasyonlu hacktivist oluşum; uluslararası Anonymous hareketiyle ilişkili Çek kolektifi, merkezi örgütsel bağlılık ve devlet sponsorluğu doğrulanmadı. Faaliyet başlangıcı: en az Mayıs 2016; kuruluş tarihi bilinmiyor. Hedefler: Çekya; kamu kurumları, yasama, kolluk, siyasi partiler, tarım ve gıda sanayisi. Stratejik amaç: internet sitelerinin engellenmesine izin veren düzenlemelere karşı siyasi baskı oluşturmak. Taktik amaç: hedef kurumların çevrimiçi hizmetlerini aksatmak ve protestoya görünürlük kazandırmak. Son belgelenen saldırı: 1 Ağustos 2016 Agrofert ve Penam internet sitelerine yönelik DDoS; şirket sözcüsü kesintiyi doğruladı. Kasım 2016 BIS kaydı saldırı planlarına ilişkindir, gerçekleşmiş saldırı değildir. Durum (29.12.2026): BELİRSİZ; güncel operasyon veya örgütsel süreklilik doğrulanmadı. Country alanı araştırma ilişkisini ifade eder. Kaynaklar analist incelemesi bekliyor.",
    "association": "Czechia — reported association; see profile for attribution caveats.",
    "motivations": [
      "İnternet özgürlüğü",
      "Sansür karşıtlığı",
      "Siyasi aktivizm"
    ],
    "targets": [
      "Çekya; kamu kurumları, yasama, kolluk, siyasi partiler, tarım ve gıda sanayisi"
    ],
    "sectors": [],
    "activityStatus": "BELİRSİZ; güncel operasyon veya örgütsel süreklilik doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "1 Ağustos 2016 Agrofert ve Penam internet sitelerine yönelik DDoS; şirket sözcüsü kesintiyi doğruladı",
    "techniques": [
      "DDoS, web sitesi tahrifatı (defacement), dijital protesto"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "bis.cz — vyrocni zprava bezpecnostni informacni sluzby za rok 2016 1abbf6dc.html",
        "url": "https://www.bis.cz/aktuality/vyrocni-zprava-bezpecnostni-informacni-sluzby-za-rok-2016-1abbf6dc.html"
      },
      {
        "title": "finance.yahoo.com — hackers hit czech billionaire ministers 100629653.html",
        "url": "https://finance.yahoo.com/news/hackers-hit-czech-billionaire-ministers-100629653.html"
      },
      {
        "title": "ct24.ceskatelevize.cz — hackeri zautocili na stranky senatu policie i cssd 114553",
        "url": "https://ct24.ceskatelevize.cz/clanek/domaci/hackeri-zautocili-na-stranky-senatu-policie-i-cssd-114553"
      },
      {
        "title": "irozhlas.cz — hackeri z anonymous napadli weby babisovych firem zadaji zruseni eet a zakona o hazardu 201608012210",
        "url": "https://www.irozhlas.cz/ekonomika/hackeri-z-anonymous-napadli-weby-babisovych-firem-zadaji-zruseni-eet-a-zakona-o-hazardu_201608012210_akottova2"
      }
    ]
  },
  {
    "id": "cz-vojenske-zpravodajstvi-vz",
    "name": "Vojenské zpravodajství (VZ)",
    "aliases": [
      "VZ",
      "Military Intelligence of the Czech Republic"
    ],
    "countryCode": "CZ",
    "category": "Çekya devlet askerî istihbarat kurumu",
    "description": "Kategori: Çekya devlet askerî istihbarat kurumu; klasik APT veya suç grubu değildir. Devlet bağlantısı: resmî kurum. Siber operasyonel faaliyet başlangıcı: kesin tarih bu araştırmada belirlenmedi. Hedefler: Çekya ulusal güvenliğini tehdit eden yabancı siber operasyon altyapıları; genel hedef ülke veya sektör listesi kamuya açık kanıtla belirlenmedi. Stratejik amaç: ulusal güvenliği ve askerî savunmayı desteklemek, yabancı siber tehditleri engellemek. Taktik amaç: zararlı operasyon altyapısının etkisizleştirilmesine katkı sağlamak. Son belgelenen operasyon örneği: Ocak 2024 Operation Dying Ember; önceki araştırmada ABD liderliğinde APT28 bağlantılı ele geçirilmiş altyapıya yönelik uluslararası müdahaleye Çek katkısı raporlandı. VZ özelindeki icra rolü ve kapsamı birincil belge üzerinden yeniden teyit edilmelidir. Durum (29.12.2026): kurumsal varlık ile güncel operasyonel faaliyet ayrı değerlendirilir; daha yeni spesifik operasyon doğrulanmadı. Country alanı kurumsal ülke bağlantısını gösterir.",
    "association": "Czechia — resmî kurum",
    "motivations": [
      "Ulusal güvenlik",
      "Askerî istihbarat",
      "Siber savunma"
    ],
    "targets": [
      "Çekya ulusal güvenliğini tehdit eden yabancı siber operasyon altyapıları; genel hedef ülke veya sektör listesi kamuya açık kanıtla belirlenmedi"
    ],
    "sectors": [],
    "activityStatus": "kurumsal varlık ile güncel operasyonel faaliyet ayrı değerlendirilir; daha yeni spesifik operasyon doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Siber savunma, tehdit altyapısına karşı koordineli müdahale; ayrıntılı teknik yöntemler doğrulanmadı"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "vzcr.cz — vzcr.cz",
        "url": "https://vzcr.cz/"
      },
      {
        "title": "nukib.gov.cz — nukib.gov.cz",
        "url": "https://nukib.gov.cz/"
      },
      {
        "title": "mzv.gov.cz — mzv.gov.cz",
        "url": "https://mzv.gov.cz/"
      }
    ]
  },
  {
    "id": "ee-defence-league-cyber-defence-unit-kku",
    "name": "Defence League Cyber Defence Unit (KKÜ)",
    "aliases": [
      "Kaitseliidu küberkaitseüksus",
      "KKÜ",
      "CDU"
    ],
    "countryCode": "EE",
    "category": "Estonya Defence League bünyesindeki gönüllü siber savunma birimi",
    "description": "Kategori: Estonya Defence League bünyesindeki gönüllü siber savunma birimi; bağımsız hacktivist veya APT değildir. 2007 saldırıları sonrasında gelişen gayriresmî iş birliği ağından doğmuş, 20 Ocak 2011 tarihli hükümet kararıyla kurumsallaştırılmıştır. Stratejik amaç: kamu, özel sektör ve sivil toplum uzmanlığını ulusal savunmaya kazandırmak. Taktik amaç: teknik danışmanlık, eğitim, tatbikat ve uzman desteği. Operasyonel kapsam: Estonya ulusal siber dayanıklılığı ve Defence League güvenliği. 2011 kuruluş açıklaması saldırı halinde danışmanlık rolünü vurgular; güncel taarruzi yetki veya saldırı geçmişi çıkarılamaz. Savunma Bakanlığı güncel profilinde birimin varlığı doğrulanır. Son gerçek operasyon tarihi bilinmiyor.",
    "association": "Estonia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Toplumsal dayanıklılık"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Teknik danışmanlık, siber savunma eğitimi, tatbikat, gönüllü uzman koordinasyonu"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "kaitseministeerium.ee — government formed cyber defence unit defence league",
        "url": "https://kaitseministeerium.ee/en/news/government-formed-cyber-defence-unit-defence-league"
      },
      {
        "title": "kaitseministeerium.ee — cyber security",
        "url": "https://kaitseministeerium.ee/en/estonian-national-defence/structure-and-principles/cyber-security"
      }
    ]
  },
  {
    "id": "ee-efis",
    "name": "EFIS",
    "aliases": [
      "Estonian Foreign Intelligence Service",
      "Välisluureamet",
      "Estonian Information Board"
    ],
    "countryCode": "EE",
    "category": "Estonya Savunma Bakanlığına bağlı dış istihbarat servisi",
    "description": "Kategori: Estonya Savunma Bakanlığına bağlı dış istihbarat servisi; saldırgan APT olarak sınıflandırılmaz. Kurumsal kökeni 1992 yılına uzanır. 2001 yılında Estonian Information Board oluşturulmuş ve eski Government Communications Agency sinyal istihbaratı birimiyle birleştirilmiştir. 1 Temmuz 2017 tarihinde mevcut adını almıştır. Stratejik amaç: dış tehditlere ilişkin istihbarat ve karar desteği. Operasyonel kapsam: dış istihbarat, gizli haberleşme ve bilgi sistemlerinin güvenliği, yurt dışı diplomatik temsilciliklerde gizli bilgilerin korunması. SIGINT kurumsal geçmişi teknik istihbarat bağlantısını destekler ancak bilgisayar ağlarına saldırı kanıtı değildir. Belirli yabancı siber hedefler, taarruzi kampanyalar ve son operasyon tarihi doğrulanmadı.",
    "association": "Estonia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Dış istihbarat"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Dış istihbarat, SIGINT kurumsal geçmişi, gizli iletişim güvenliği, bilgi güvencesi"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "valisluureamet.ee — en.html",
        "url": "https://valisluureamet.ee/en.html"
      }
    ]
  },
  {
    "id": "ee-estonian-cyber-command",
    "name": "Estonian Cyber Command",
    "aliases": [
      "Küberväejuhatus",
      "CyberCmd",
      "KüVJ"
    ],
    "countryCode": "EE",
    "category": "Estonya Silahlı Kuvvetleri bünyesindeki askerî siber operasyon komutanlığı",
    "description": "Kategori: Estonya Silahlı Kuvvetleri bünyesindeki askerî siber operasyon komutanlığı; klasik APT değildir. 1 Ağustos 2018 tarihinde kurulmuş, doğrudan silahlı kuvvetler komutanına bağlanmıştır. Stratejik amaç: askerî siber operasyon kapasitesi ve bilgi ortamında güvenli faaliyet. Taktik amaç: askerî bilgi sistemlerinin korunması, durumsal farkındalık, güvenli iletişim ve operasyon planlaması. ICT, Cyber and INFOOPS ve STRATCOM merkezleri üzerinden teknik ve bilgi operasyonu görevleri yürütür. Personel ve rezerv birlik eğitimi sağlar. 2026 resmî kurum profili görevlerin devam ettiğini destekler. Yabancı hedeflere yönelik belirli taarruzi operasyon ve son saldırı tarihi doğrulanmadı.",
    "association": "Estonia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Askerî savunma"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Siber savunma, durumsal farkındalık, siber ve bilgi operasyonu planlaması, stratejik iletişim"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "mil.ee — cyber command",
        "url": "https://mil.ee/en/landforces/cyber-command/"
      },
      {
        "title": "kaitseministeerium.ee — cyber security",
        "url": "https://kaitseministeerium.ee/en/estonian-national-defence/structure-and-principles/cyber-security"
      },
      {
        "title": "mil.ee — kaitsevae kubervaejuhatus alustas tegevust",
        "url": "https://mil.ee/uudised/kaitsevae-kubervaejuhatus-alustas-tegevust/"
      }
    ]
  },
  {
    "id": "ee-rove-digital-criminal-network",
    "name": "Rove Digital Criminal Network",
    "aliases": [],
    "countryCode": "EE",
    "category": "Estonya bağlantılı tarihsel çok uluslu organize siber suç ağı",
    "description": "Kategori: Estonya bağlantılı tarihsel çok uluslu organize siber suç ağı; kayıt adı analitik tanımdır. Rove Digital ilişkili şirket, DNSChanger ilişkili zararlı yazılımdır; ikisi de kesin aktör aliası değildir. 2007–2011 döneminde küresel reklam dolandırıcılığı ve trafik yönlendirme faaliyetleriyle ilişkilendirilmiştir. Hedefler: kamu, eğitim, ticari işletmeler ve bireyler; 100'den fazla ülkede dört milyondan fazla bilgisayar etkilenmiştir. Stratejik amaç yasa dışı reklam geliri, taktik amaç DNS manipülasyonu ile trafiği yönlendirmektir. ABD Adalet Bakanlığı 14 milyon doları aşan gelir bildirmiştir. 2011 soruşturmasında altı Estonya ve bir Rus vatandaşı suçlanmıştır. Lider Vladimir Tsastsin 2015 yılında suçunu kabul etmiş ve 2016 yılında 87 ay hapse mahkûm edilmiştir. Devlet sponsorluğu doğrulanmadı. 2011 sonrası ağın yeniden faaliyete geçtiği doğrulanmadı.",
    "association": "Estonia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç",
      "Reklam dolandırıcılığı"
    ],
    "targets": [
      "kamu, eğitim, ticari işletmeler ve bireyler; 100'den fazla ülkede dört milyondan fazla bilgisayar etkilenmiştir"
    ],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "DNS manipülasyonu, zararlı yazılım dağıtımı, trafik yönlendirme, reklam dolandırıcılığı"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "justice.gov — estonian cybercriminal sentenced infecting 4 million computers 100 countries malware",
        "url": "https://www.justice.gov/usao-sdny/pr/estonian-cybercriminal-sentenced-infecting-4-million-computers-100-countries-malware"
      },
      {
        "title": "justice.gov — tsastsinetalindictmentpr.pdf",
        "url": "https://www.justice.gov/archive/usao/nys/pressreleases/November11/tsastsinetalindictmentpr.pdf"
      }
    ]
  },
  {
    "id": "hu-anonymous-hungary",
    "name": "Anonymous Hungary",
    "aliases": [
      "Anonymous Operation Hungary"
    ],
    "countryCode": "HU",
    "category": "Tarihsel hacktivist oluşum",
    "description": "Kategori: Tarihsel hacktivist oluşum; klasik APT değildir. Macaristan bağlantısı 2012 polis soruşturması ve dönemin basın kayıtlarına dayanır; devlet sponsorluğu doğrulanmadı. Faaliyet başlangıcı: en az 2012. Hedefler: Macaristan; kamu kurumları, siyasi oluşumlar ve özel şirketler. Stratejik amaç: siyasi protestoya görünürlük kazandırmak ve hedeflere baskı uygulamak. Taktik amaç: çevrimiçi hizmetleri aksatmak ve protesto mesajları yayımlamak. Son belgelenen faaliyet: Ağustos 2012 Közgép şirketini hedef alan OpOligarcha kampanyası olarak raporlandı; Eylül 2012 polis soruşturması yeni saldırı değildir. Tüm olayların aynı üyelerce gerçekleştirildiği kesin değildir. Durum (29.12.2026): BELİRSİZ; güncel operasyonel süreklilik doğrulanmadı. Referanslar analist incelemesi bekliyor.",
    "association": "Hungary — reported association; see profile for attribution caveats.",
    "motivations": [
      "Siyasi protesto",
      "Aşırı sağ karşıtlığı"
    ],
    "targets": [
      "Macaristan; kamu kurumları, siyasi oluşumlar ve özel şirketler"
    ],
    "sectors": [],
    "activityStatus": "BELİRSİZ; güncel operasyonel süreklilik doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Ağustos 2012 Közgép şirketini hedef alan OpOligarcha kampanyası olarak raporlandı; Eylül 2012 polis soruşturması yeni saldırı değildir",
    "techniques": [
      "DDoS, web sitesi tahrifatı, dijital protesto"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "index.hu — elfogtak a magyar anonymus tagjait",
        "url": "https://index.hu/belfold/2012/09/08/elfogtak_a_magyar_anonymus_tagjait/"
      },
      {
        "title": "hvg.hu — 20120823 anonymous betyarsereg tango down",
        "url": "https://hvg.hu/tudomany/20120823_anonymous_betyarsereg_tango_down"
      }
    ]
  },
  {
    "id": "hu-nbsz",
    "name": "NBSZ",
    "aliases": [
      "Nemzetbiztonsági Szakszolgálat",
      "Special Service of National Security"
    ],
    "countryCode": "HU",
    "category": "Macaristan devlet teknik istihbarat ve gözetim kurumu",
    "description": "Kategori: Macaristan devlet teknik istihbarat ve gözetim kurumu; klasik APT veya suç grubu değildir. Ülke bağlantısı resmî kurumsal kimliğe dayanır. Siber gözetim faaliyetleri en az 2021 yılında kamuoyuna yansıdı; başlangıç tarihi kesinleştirilmedi. Hedefler: Macaristan bağlamında raporlanan gazeteciler, siyasi figürler, iş insanları ve diğer kişiler; her hedefin NBSZ tarafından izlendiği ayrı ayrı doğrulanmadı. Stratejik amaç: ulusal güvenlik ve istihbarat toplama; münferit gözetim vakalarının siyasi amacı kesinleştirilmedi. Taktik amaç: yetkilendirilmiş teknik gözetim ve dijital bilgi toplama. NAIH 2022 Pegasus soruşturması NBSZ kullanımına ilişkin temel kaynaktır. Mart 2026 Webloc tedarikine ilişkin araştırma yeni saldırı kanıtı değildir. Son spesifik saldırı tarihi belirlenmedi. Durum (29.12.2026): kurumsal varlık ile operasyonel aktiflik ayrı değerlendirilir. Referanslar analist incelemesi bekliyor.",
    "association": "Hungary — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "İstihbarat toplama",
      "Teknik gözetim"
    ],
    "targets": [
      "Macaristan bağlamında raporlanan gazeteciler, siyasi figürler, iş insanları ve diğer kişiler; her hedefin NBSZ tarafından izlendiği ayrı ayrı doğrulanmadı"
    ],
    "sectors": [],
    "activityStatus": "kurumsal varlık ile operasyonel aktiflik ayrı değerlendirilir",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Ticari casus yazılım kullanımı, teknik gözetim, dijital konum verisi analizi; spesifik teknikler ayrıca doğrulanmalı"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "naih.hu — data protection reports",
        "url": "https://naih.hu/data-protection/data-protection-reports?download=492%3Afindings-of-the-investigation-of-the-nemzeti-adatvedelmi-es-informacioszabadsag-hatosag-hungarian-national-authority-for-data-protection-and-freedom-of-information-launched-ex-officio-concerning-the-application-of-the-pegasus-spyware-in-hungary"
      },
      {
        "title": "europarl.europa.eu — EPRS BRI%282024%29766262",
        "url": "https://www.europarl.europa.eu/thinktank/en/academic/EPRS_BRI%282024%29766262"
      },
      {
        "title": "citizenlab.ca — analysis of penlinks ad based geolocation surveillance tech",
        "url": "https://citizenlab.ca/research/analysis-of-penlinks-ad-based-geolocation-surveillance-tech/"
      }
    ]
  },
  {
    "id": "lv-midd",
    "name": "MIDD",
    "aliases": [
      "Defence Intelligence and Security Service",
      "Militārās izlūkošanas un drošības dienests"
    ],
    "countryCode": "LV",
    "category": "Letonya Savunma Bakanına bağlı devlet askerî istihbarat ve karşı istihbarat kurumu",
    "description": "Kategori: Letonya Savunma Bakanına bağlı devlet askerî istihbarat ve karşı istihbarat kurumu; klasik APT değildir. Kurumsal tarihçesi 1919'a uzanır; modern istihbarat birimi 12 Haziran 1992'de oluşturulmuş, Nisan 2004'te mevcut MIDD statüsüne geçmiştir. Stratejik amaç: ulusal savunma kararlarına istihbarat desteği ve yabancı istihbarat faaliyetlerine karşı güvenlik. Taktik amaç: askerî istihbarat toplama, karşı istihbarat, devlet sırlarının korunması ve sinyal istihbaratı. Resmî görev tanımına göre Letonya'nın ulusal SIGINT otoritesidir ve NATO, AB ve ortak ülkelerle bilgi paylaşır. Operasyonel kapsam: savunma bakanlığı, bağlı kurumlar ve silahlı kuvvetler. SIGINT yetkisi bilgisayar sistemlerine sızma kanıtı değildir. Belirli yabancı siber hedefler, taarruzi kampanyalar ve son siber operasyon tarihi doğrulanmadı.",
    "association": "Latvia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Askerî istihbarat"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Askerî istihbarat, SIGINT, karşı istihbarat, bilgi güvenliği, istihbarat paylaşımı"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "midd.gov.lv — en",
        "url": "https://www.midd.gov.lv/en"
      },
      {
        "title": "midd.gov.lv — lv",
        "url": "https://www.midd.gov.lv/lv"
      }
    ]
  },
  {
    "id": "lv-national-guard-cyber-defence-and-electromagnetic-warfare-battalion",
    "name": "National Guard Cyber Defence and Electromagnetic Warfare Battalion",
    "aliases": [
      "Zemessardzes Kiberaizsardzības un elektromagnētiskās karadarbības bataljons",
      "Cyber Defence Unit",
      "CDU"
    ],
    "countryCode": "LV",
    "category": "Letonya Ulusal Muhafızları bünyesinde askerî siber savunma ve elektromanyetik harp taburu",
    "description": "Kategori: Letonya Ulusal Muhafızları bünyesinde askerî siber savunma ve elektromanyetik harp taburu; saldırgan APT değildir. 30 Temmuz 2013 tarihinde Cyber Defence Unit olarak kurulmuş, Ocak 2025 itibarıyla tabur statüsüne geçmiştir. Özel sektör uzmanlarının gönüllü katılımıyla ulusal savunma kapasitesini destekler. Stratejik amaç: krizlerde siber dayanıklılık ve askerî teknik kapasite. Taktik amaç: olay müdahalesi, tehdit tespiti, güvenlik testi ve CERT.LV ile silahlı kuvvetlere uzman desteği. Temmuz 2025'te uluslararası tehdit avcılığı çalışmasına katılmıştır. Son belgelenen savunma görevi: 10 Haziran 2026'da tamamlanan AB CRRT Ermenistan destek misyonu; hükümet ağlarının güvenliği ve seçim dönemi izleme çalışmaları. Bu görev taarruzi saldırı değildir. Yabancı hedeflere yönelik taarruzi operasyon doğrulanmadı.",
    "association": "Latvia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Askerî savunma"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Tehdit avcılığı, olay müdahalesi, yetkili güvenlik testi, OSINT, siber savunma"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "cert.lv — kiberaizsardzibas vieniba",
        "url": "https://cert.lv/lv/iniciativas-un-aktivitates/kiberaizsardzibas-vieniba"
      },
      {
        "title": "cert.lv — CERT Report 2024 Q4 ENG.pdf",
        "url": "https://cert.lv/uploads/eng/CERT_Report_2024_Q4_ENG.pdf#page=17"
      },
      {
        "title": "cert.lv — seventh threat hunting surge is concluded",
        "url": "https://www.cert.lv/en/2025/07/seventh-threat-hunting-surge-is-concluded"
      },
      {
        "title": "cert.lv — eu cyber rapid response team crrt concludes deployment in support of the republic of armenia s cyber",
        "url": "https://cert.lv/en/2026/06/eu-cyber-rapid-response-team-crrt-concludes-deployment-in-support-of-the-republic-of-armenia-s-cybersecurity"
      }
    ]
  },
  {
    "id": "lv-peteris-sahurovs",
    "name": "Peteris Sahurovs",
    "aliases": [
      "Piotrek",
      "Sagade"
    ],
    "countryCode": "LV",
    "category": "Letonya vatandaşı bireysel suç altyapısı operatörü",
    "description": "Kategori: Letonya vatandaşı bireysel suç altyapısı operatörü; grup veya APT değildir. ABD Adalet Bakanlığının suç kabulü ve mahkeme sonucuna ilişkin açıklamalarına göre Mayıs 2009–Haziran 2011 arasında Letonya'da suç faaliyetlerine dayanıklı barındırma hizmeti işletmiştir. Stratejik amaç yasa dışı barındırma gelirleri, taktik amaç suç altyapısının kesintiye uğramasını önlemektir. Müşterilerinin zararlı yazılım, botnet, spam ve sahte antivirüs dağıtımından haberdar olduğunu kabul etmiştir. Şubat–Eylül 2010 arasında Minneapolis Star Tribune ziyaretçilerini hedefleyen scareware dolandırıcılığına teknik destek sağlamıştır. Haziran 2011'de Letonya'da yakalanmış, Kasım 2016'da Polonya'da tekrar yakalanarak 2017'de ABD'ye iade edilmiştir. 2018'de suçunu kabul etmiş ve 12 Eylül 2018'de 33 ay hapse mahkûm edilmiştir. 2011 sonrası yeni suç faaliyeti veya devlet bağlantısı doğrulanmadı.",
    "association": "Latvia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Bulletproof hosting, suç altyapısı sağlama, scareware dolandırıcılığına teknik destek"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "justice.gov — latvian national sentenced prison scareware hacking scheme targeted minneapolis star tribune",
        "url": "https://www.justice.gov/archives/opa/pr/latvian-national-sentenced-prison-scareware-hacking-scheme-targeted-minneapolis-star-tribune"
      },
      {
        "title": "justice.gov — latvian national pleads guilty scareware hacking scheme targeted minneapolis star tribune",
        "url": "https://www.justice.gov/usao-mn/pr/latvian-national-pleads-guilty-scareware-hacking-scheme-targeted-minneapolis-star-tribune"
      }
    ]
  },
  {
    "id": "lv-simcartel-criminal-network",
    "name": "SIMCARTEL Criminal Network",
    "aliases": [],
    "countryCode": "LV",
    "category": "Letonya bağlantılı organize suç altyapı ağı (Cybercrime-as-a-Service)",
    "description": "Kategori: Letonya bağlantılı organize suç altyapı ağı (Cybercrime-as-a-Service). SIMCARTEL kolluk operasyonunun kod adıdır; grubun kendi adı değildir. Faaliyet başlangıcı bilinmiyor. Europol'ün 17 Ekim 2025 açıklamasına göre ağ Avrupa çapında dijital dolandırıcılıklara altyapı sağlamıştır. Hedef ülkeler arasında Avusturya ve Letonya bulunur; stratejik amaç yasa dışı gelir, taktik amaç dolandırıcılık altyapısı sağlamaktır. Soruşturmacılar Avusturya'da 1700'den, Letonya'da 1500'den fazla vakayı ağla ilişkilendirmiş; yaklaşık 4,92 milyon avro toplam zarar bildirmiştir. 10 Ekim 2025 Letonya operasyonunda beş Letonya vatandaşı tutuklanmış, operasyon kapsamında toplam yedi şüpheli yakalanmıştır. Altyapı etkisizleştirilmiştir. Bulgular soruşturma iddialarıdır, kesinleşmiş mahkeme kararı değildir. Son saldırı tarihi, ağın devamlılığı ve devlet sponsorluğu doğrulanmadı.",
    "association": "Latvia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Suç altyapısı sağlama, telekomünikasyon hizmetlerinin kötüye kullanımı, çevrimiçi dolandırıcılık"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "europol.europa.eu — cybercrime service takedown 7 arrested",
        "url": "https://www.europol.europa.eu/media-press/newsroom/news/cybercrime-service-takedown-7-arrested"
      }
    ]
  },
  {
    "id": "lt-aotd",
    "name": "AOTD",
    "aliases": [
      "Antrasis operatyvinių tarnybų departamentas",
      "Second Investigation Department"
    ],
    "countryCode": "LT",
    "category": "Litvanya Savunma Bakanına doğrudan bağlı askerî istihbarat ve karşı istihbarat kurumu",
    "description": "Kategori: Litvanya Savunma Bakanına doğrudan bağlı askerî istihbarat ve karşı istihbarat kurumu; APT değildir. Kuruluş tarihi incelenen resmî profilde belirtilmemiştir. Bakanlığın 7 Mart 2024 güncellemeli görev tanımı askerî, siyasi-askerî, ekonomik, teknolojik ve askerî bilgi ortamına ilişkin istihbarat ve karşı istihbarat faaliyetlerini doğrular. Stratejik amaç: ulusal savunmayı ve karar mekanizmalarını istihbaratla desteklemek. Taktik amaç: tehditlerin tespiti ve savunma sistemi ile diplomatik kurumların bilgi güvenliğini sağlamak. Yıllık ulusal tehdit değerlendirmeleri yayımlar. Bilgi güvenliği sorumluluğu taarruzi ağ erişim kabiliyetinin kanıtı değildir. Yabancı siber hedefler, belirli saldırı kampanyaları ve son operasyon tarihi incelenen kaynakta doğrulanmamıştır.",
    "association": "Lithuania — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Askerî istihbarat"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Askerî istihbarat, karşı istihbarat, tehdit değerlendirmesi, bilgi güvenliği"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "kam.lt — antrasis operatyviniu tarnybu departamentas",
        "url": "https://kam.lt/en/antrasis-operatyviniu-tarnybu-departamentas/"
      }
    ]
  },
  {
    "id": "lt-lithuanian-carding-criminal-network",
    "name": "Lithuanian Carding Criminal Network",
    "aliases": [],
    "countryCode": "LT",
    "category": "Litvanya ve Rusya bağlantılı çok uluslu organize siber suç ağı",
    "description": "Kategori: Litvanya ve Rusya bağlantılı çok uluslu organize siber suç ağı; kayıt adı analitik tanımdır. Litvanya Başsavcılığı ve polisinin 27 Temmuz 2018 ortak açıklamasına göre şüpheli üyelerin çoğu Litvanya vatandaşı, organizatör Rusya vatandaşıdır. 2012'den itibaren internet dolandırıcılığı, kart verisi suistimali, banka hesabı ihlalleri ve botnet kullanımı iddiaları belgelenmiştir. Hedefler Almanya başta olmak üzere Batı Avrupa e-ticaret ve finans sektörüdür. Stratejik amaç yasa dışı gelir, taktik amaç finansal dolandırıcılık ve suç gelirlerinin aklanmasıdır. Soruşturmada 35000'den fazla vaka ve yaklaşık 18 milyon avro tahmini zarar bildirilmiştir. Haziran 2018'de dokuz ülkede kolluk operasyonu gerçekleştirilmiştir. Bulgular kesinleşmiş mahkeme kararı değildir. Son saldırı tarihi, 2018 sonrası devamlılık ve devlet sponsorluğu doğrulanmadı.",
    "association": "Lithuania — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Carding, botnet kullanımı, finansal dolandırıcılık, kara para aklama (soruşturma iddiaları)"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "prokuraturos.lt — 6021",
        "url": "https://www.prokuraturos.lt/lt/lietuvoje-atliekamas-tyrimas-demaskavo-tarptautini-nusikalstama-susivienijima-aktyviai-veikusi-ir-elektronineje-erdveje/6021"
      }
    ]
  },
  {
    "id": "lt-lithuanian-cyber-defence-command-ltcybercom",
    "name": "Lithuanian Cyber Defence Command (LTCYBERCOM)",
    "aliases": [
      "LTCYBERCOM",
      "Lithuanian Cyber Command"
    ],
    "countryCode": "LT",
    "category": "Litvanya Silahlı Kuvvetleri bünyesindeki askerî siber operasyon komutanlığı",
    "description": "Kategori: Litvanya Silahlı Kuvvetleri bünyesindeki askerî siber operasyon komutanlığı; APT değildir. Temmuz 2024'te yasal kuruluşu gerçekleşmiş, 1 Ocak 2025'te faaliyete geçmiştir. Savunma Bakanlığının 3 Ocak 2025 açıklamasına göre siber uzaydaki operasyonların planlanması ve yürütülmesi ile stratejik ve operasyonel haberleşme sistemlerinin kurulmasından sorumludur. Stratejik amaç: askerî siber kapasite ve NATO ile birlikte çalışabilirlik. Taktik amaç: askerî bilgi sistemlerinin entegrasyonu, siber savunma ve olay yönetimi. Komuta merkezi, CIS taburu ve IT Service birimlerinden oluşur. Operasyonel kapsam Litvanya savunma sistemi ve müttefik sistemleriyle koordinasyondur. Belirli yabancı hedeflere yönelik taarruzi kampanya veya son saldırı tarihi incelenen kaynakta belgelenmemiştir.",
    "association": "Lithuania — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Askerî savunma"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Siber operasyon planlaması, askerî haberleşme, bilgi sistemleri entegrasyonu, olay yönetimi"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "kam.lt — lithuanian cyber defence command opened",
        "url": "https://kam.lt/en/lithuanian-cyber-defence-command-opened/"
      }
    ]
  },
  {
    "id": "lt-lithuanian-elves",
    "name": "Lithuanian Elves",
    "aliases": [],
    "countryCode": "LT",
    "category": "Litvanya bağlantılı sivil gönüllü dezenformasyonla mücadele ağı",
    "description": "Kategori: Litvanya bağlantılı sivil gönüllü dezenformasyonla mücadele ağı; APT veya saldırgan hacktivist grup değildir. Debunk.org anlatımına göre 2014'te Ukrayna'daki gelişmeler sonrasında yaklaşık 40 gönüllüyle ortaya çıkmıştır. Stratejik amaç: Litvanya toplumunun bilgi ortamındaki manipülasyona karşı dayanıklılığı. Taktik amaç: Kremlin yanlısı dezenformasyonun izlenmesi, şüpheli içeriklerin kontrolü ve yanlış anlatıların kamuya açıklanması. Faaliyet alanı haber siteleri ve sosyal medya platformlarıdır. Debunk.org yaklaşık 5000 gönüllüden ve kendi ekibiyle çalışan 50 aktif gönüllüden söz eder; sayılar bağımsız olarak doğrulanmamış, güncel sayım tarihi belirsizdir. Hareket kendisini savunmacı olarak tanımlar. Devlet kontrolü, yetkisiz sistem erişimi ve belirli saldırı kampanyaları doğrulanmamıştır.",
    "association": "Lithuania — reported association; see profile for attribution caveats.",
    "motivations": [
      "Dezenformasyonla mücadele",
      "Toplumsal dayanıklılık"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "OSINT, doğruluk kontrolü, sosyal medya izleme, dezenformasyon analizi"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "debunk.org — about elves",
        "url": "https://www.debunk.org/about-elves"
      }
    ]
  },
  {
    "id": "lt-lizdeika",
    "name": "Lizdeika",
    "aliases": [
      "Lithuanian Riflemen's Union Cybersecurity Unit"
    ],
    "countryCode": "LT",
    "category": "Lithuanian Riflemen's Union bünyesinde gönüllü siber güvenlik ve teknoloji birimi",
    "description": "Kategori: Lithuanian Riflemen's Union bünyesinde gönüllü siber güvenlik ve teknoloji birimi; saldırgan APT veya bağımsız hacktivist değildir. Kendi resmî tanıtımına göre 2022'de kurulmuş, bilişim, siber güvenlik, web geliştirme, drone ve akıllı sistem uzmanlarından oluşmaktadır. Stratejik amaç: sivil uzmanlığı ulusal savunmaya kazandırmak ve teknolojik dayanıklılığı artırmak. Taktik amaç: teknik eğitim, savunma teknolojisi geliştirme ve tatbikatlar. Litvanya Silahlı Kuvvetleri ve gönüllü savunma kuvvetleriyle eğitimlere katıldığını, Flaming Shield 2023 etkinliğinde ve Amber Mist tatbikatlarında başarı elde ettiğini bildirir. Bunlar kurumun öz beyanlarıdır; bağımsız doğrulama yapılmamıştır. Yabancı saldırı hedefleri, gerçek taarruzi operasyonlar ve son operasyon tarihi bilinmiyor.",
    "association": "Lithuania — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Teknolojik savunma"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Siber savunma, teknik eğitim, teknoloji geliştirme, tatbikat"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "lizdeika.education — en",
        "url": "https://lizdeika.education/en/"
      }
    ]
  },
  {
    "id": "md-alipako",
    "name": "Alipako",
    "aliases": [
      "Alexander Lefterov",
      "Uptime",
      "Alipatime"
    ],
    "countryCode": "MD",
    "category": "Bireysel şüpheli botnet operatörü",
    "description": "Kategori: Bireysel şüpheli botnet operatörü; APT veya organize grup olarak sınıflandırılmaz. Moldova bağlantısı ABD Adalet Bakanlığının iddianame duyurusuna dayanır. Hedef ülke: ABD. İddia edilen stratejik amaç: finansal kazanç; taktik amaç: ele geçirilmiş bilgisayarlara yetkisiz erişim ve botnet yönetimi. İddianamede Mart–Kasım 2021 dönemindeki faaliyetler ileri sürülmektedir. 16 Nisan 2024 tarihli duyuru yeni saldırı değildir. İddianame suçluluğun kesinleştiğini göstermez; mahkûmiyet ve güncel operasyonel faaliyet doğrulanmadı. Devlet sponsorluğu kanıtı yok. Durum: belirsiz. Referans analist incelemesi bekliyor.",
    "association": "Moldova, Republic of — reported association; see profile for attribution caveats.",
    "motivations": [
      "İddia edilen finansal kazanç"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "belirsiz",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "İddia edilen botnet yönetimi ve yetkisiz erişim"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "justice.gov — moldovan botnet operator indicted role conspiracy unlawfully access thousands infected",
        "url": "https://www.justice.gov/usao-wdpa/pr/moldovan-botnet-operator-indicted-role-conspiracy-unlawfully-access-thousands-infected"
      }
    ]
  },
  {
    "id": "md-ipstorm",
    "name": "IPStorm",
    "aliases": [
      "IPStorm botnet"
    ],
    "countryCode": "MD",
    "category": "Botnet ve suç altyapısı",
    "description": "Kategori: Botnet ve suç altyapısı; bağımsız APT grubu değildir. Moldova ve Rusya bağlantısı operatör Sergei Makinin'in vatandaşlığına dayanır; fiziksel operasyon merkezi veya devlet sponsorluğu anlamına gelmez. Hedef bölgeler: Avrupa, Asya ve Amerika kıtaları. Stratejik amaç: yasa dışı proxy hizmetlerinden gelir elde etmek. Taktik amaç: ele geçirilen cihazları proxy altyapısına dönüştürmek. ABD Adalet Bakanlığına göre operatör Eylül 2023'te suçlamaları kabul etti; FBI altyapının dağıtılmasını Kasım 2023'te duyurdu. Son spesifik saldırı tarihi belirlenmedi; dağıtılma tarihi saldırı tarihi değildir. Durum: belgelenen altyapı dağıtılmıştır; yeniden yapılanma veya güncel faaliyet doğrulanmadı. Referans analist incelemesi bekliyor.",
    "association": "Moldova, Republic of — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "belgelenen altyapı dağıtılmıştır; yeniden yapılanma veya güncel faaliyet doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Zararlı yazılım dağıtımı, botnet yönetimi, proxy altyapısı"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "justice.gov — russian and moldovan national pleads guilty operating illegal botnet proxy service",
        "url": "https://www.justice.gov/usao-pr/pr/russian-and-moldovan-national-pleads-guilty-operating-illegal-botnet-proxy-service"
      }
    ]
  },
  {
    "id": "md-stark-industries-solutions-neculiti-network",
    "name": "Stark Industries Solutions / Neculiti Network",
    "aliases": [
      "Stark Industries Solutions",
      "Neculiti Network"
    ],
    "countryCode": "MD",
    "category": "Siber operasyon altyapısı sağlayıcısı",
    "description": "Kategori: Siber operasyon altyapısı sağlayıcısı; APT değildir. Moldova bağlantısı sahipleri Ivan ve Iurie Neculiti üzerinden kurulmaktadır; şirket Birleşik Krallık kayıtlıdır. Kuruluş: Şubat 2022. PQ Hosting ile ilişkili altyapı ağı, Avrupa ve diğer bölgelerde Rusya bağlantılı siber operasyonlar ve bilgi manipülasyonu faaliyetlerine destek sağlamakla ilişkilendirilmiştir. Stratejik rol: operasyonların altyapı sürekliliğine katkı; ticari motivasyon ile siyasi niyet ayrı değerlendirilmelidir. Taktik rol: barındırma hizmeti ve operasyon altyapısı sağlama. AB Mayıs 2025 yaptırımları temel kanıttır. Son raporlanan gelişme: 2025 altyapı transferi; 2026 belgelerinde yer aldığı bildirilen bu gelişme doğrudan saldırı değildir. Moldova devlet sponsorluğu doğrulanmadı. Güncel operasyon hacmi belirsiz. Referanslar analist incelemesi bekliyor.",
    "association": "Moldova, Republic of — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ticari gelir",
      "Rusya bağlantılı operasyonlara altyapı desteği"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Barındırma ve operasyon altyapısı sağlama"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "eur-lex.europa.eu — eng",
        "url": "https://eur-lex.europa.eu/eli/dec/2025/966/oj/eng"
      },
      {
        "title": "correctiv.org — hacks and propaganda meet the two brothers bringing russias cyber war to europe",
        "url": "https://correctiv.org/en/fact-checking-en/2024/05/31/hacks-and-propaganda-meet-the-two-brothers-bringing-russias-cyber-war-to-europe/"
      },
      {
        "title": "eur-lex.europa.eu — Source",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32026R2257"
      }
    ]
  },
  {
    "id": "md-tyupkin-criminal-network",
    "name": "Tyupkin Criminal Network",
    "aliases": [],
    "countryCode": "MD",
    "category": "Tarihsel çok uluslu organize siber suç ağı",
    "description": "Kategori: Tarihsel çok uluslu organize siber suç ağı. Kayıt adı analitik tanımlamadır; Tyupkin zararlı yazılım adıdır, doğrulanmış grup takma adı değildir. Moldova ve Romanya bağlantısı Europol tarafından raporlanan şüphelilerin vatandaşlığına dayanır. Hedef bölge: Avrupa; sektör: bankacılık ve finans, özellikle ATM sistemleri. Stratejik amaç: yasa dışı finansal kazanç. Taktik amaç: ATM sistemlerini manipüle ederek yetkisiz nakit çekimi. Europol 7 Ocak 2016 tarihinde uluslararası kolluk operasyonu ve sekiz kişinin yakalanmasını duyurdu. Faaliyet başlangıcı ve son spesifik saldırı tarihi kesinleştirilmedi. Durum: belgelenen ağ 2016 operasyonuyla hedef alındı; güncel devamlılık doğrulanmadı. Moldova veya Romanya devlet sponsorluğu kanıtı yok. Referans analist incelemesi bekliyor.",
    "association": "Moldova, Republic of — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "belgelenen ağ 2016 operasyonuyla hedef alındı; güncel devamlılık doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "ATM zararlı yazılımı, fiziksel erişim, sistem manipülasyonu"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "europol.europa.eu — international criminal group behind atm malware attacks dismantled",
        "url": "https://www.europol.europa.eu/media-press/newsroom/news/international-criminal-group-behind-atm-malware-attacks-dismantled"
      }
    ]
  },
  {
    "id": "pl-squad303",
    "name": "Squad303",
    "aliases": [
      "Squad 303",
      "Dywizjon 303"
    ],
    "countryCode": "PL",
    "category": "Uluslararası hacktivist ve bilgi operasyonu grubu",
    "description": "Kategori: Uluslararası hacktivist ve bilgi operasyonu grubu; klasik APT değildir. Polonya üzerinden koordinasyon grup beyanları ve basın kaynaklarında raporlanmıştır; devlet sponsorluğu, üyelerin tamamının kökeni ve Anonymous ile resmî örgütsel ilişki doğrulanmamıştır. Faaliyet başlangıcı: Mart 2022. Hedefler: Rusya; Rus kamuoyu ve dijital iletişim kanalları. Stratejik amaç: savaş hakkındaki bilgi kısıtlamalarını aşmak ve Ukrayna lehine kamuoyu farkındalığı oluşturmak. Taktik amaç: gönüllüler aracılığıyla Rus vatandaşlarına doğrudan mesaj ulaştırmak. Son belgelenen kampanya: 6 Mart 2022 tarihinde başlatıldığı bildirilen 1920.in girişimi; 24 Ağustos 2022 tarihli röportajda grup 110 milyondan fazla mesaj gönderildiğini iddia etmiştir, sayı bağımsız doğrulanmamıştır. Son saldırı: doğrulanmış sistem ihlali bu taramada belirlenmedi. Durum (29.12.2026): BELİRSİZ; 2026 operasyonu doğrulanmadı. Country alanı araştırma ve harita ilişkisini gösterir, devlet sponsorluğu hükmü değildir. Kaynaklar analist incelemesi bekliyor.",
    "association": "Poland — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ukrayna ile siyasi dayanışma",
      "Savaş karşıtlığı",
      "Bilgi operasyonları"
    ],
    "targets": [
      "Rusya; Rus kamuoyu ve dijital iletişim kanalları"
    ],
    "sectors": [],
    "activityStatus": "BELİRSİZ; 2026 operasyonu doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Kitlesel mesajlaşma, dijital aktivizm, gönüllü koordinasyonu, iletişim verilerinden yararlanma"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "sekoia.com — one year after the cyber implications of the russo ukrainian war",
        "url": "https://www.sekoia.com/blog/one-year-after-the-cyber-implications-of-the-russo-ukrainian-war"
      },
      {
        "title": "komputerswiat.pl — synt1qd",
        "url": "https://www.komputerswiat.pl/nauka-i-technika/bezpieczenstwo/squad303-hakerzy-powiazani-z-anonymous-oraz-polska-co-o-nich-wiemy/synt1qd"
      },
      {
        "title": "dobreprogramy.pl — squad 303 polacy wspolpracujacy z anonymous cichymi bohaterami wojny%2C6804833917057760a",
        "url": "https://www.dobreprogramy.pl/squad-303-polacy-wspolpracujacy-z-anonymous-cichymi-bohaterami-wojny%2C6804833917057760a"
      }
    ]
  },
  {
    "id": "ro-outlaw",
    "name": "Outlaw",
    "aliases": [],
    "countryCode": "RO",
    "category": "Finansal motivasyonlu siber suç grubu ve botnet",
    "description": "Kategori: Finansal motivasyonlu siber suç grubu ve botnet. Dota ilişkili botnet adıdır. En az 2018'den beri belgelenmiştir. Romanya bağlantısı muhtemeldir; IBM X-Force Romence konuşan ShellBot operatörleri ve Outlaw ile teknik örtüşmeler bildirmiştir, ancak ortak araçlar kesin kimlik kanıtı değildir. Hedefler: ABD, Almanya, İtalya, Tayland, Singapur, Tayvan, Kanada, Brezilya; Linux sunucuları ve ağ bağlantılı sistemler. Stratejik amaç: sürdürülebilir yasa dışı gelir; taktik amaç: sistem kaynaklarının madencilik için kullanılması. Kaspersky Mart 2025 mağdur artışını ve Nisan 2025 raporunda Brezilya vakasını belgeledi. 2026 devamlılığı ve devlet sponsorluğu doğrulanmadı. RUBYCARP ile birleştirilmedi.",
    "association": "Romania — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [
      "ABD, Almanya, İtalya, Tayland, Singapur, Tayvan, Kanada, Brezilya; Linux sunucuları ve ağ bağlantılı sistemler"
    ],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Brute force, cryptojacking, botnet, persistence"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "ibm.com — fly on shellbots wall risk of publicly available cryptocurrency miners",
        "url": "https://www.ibm.com/think/x-force/fly-on-shellbots-wall-risk-of-publicly-available-cryptocurrency-miners"
      },
      {
        "title": "securelist.com — 116444",
        "url": "https://securelist.com/outlaw-botnet/116444/"
      },
      {
        "title": "elastic.co — outlaw linux malware",
        "url": "https://www.elastic.co/security-labs/threat-command/outlaw-linux-malware"
      }
    ]
  },
  {
    "id": "ro-romanian-cyber-defense-command",
    "name": "Romanian Cyber Defense Command",
    "aliases": [
      "Comandamentul Apărării Cibernetice"
    ],
    "countryCode": "RO",
    "category": "Romanya askerî siber savunma komutanlığı",
    "description": "Kategori: Romanya askerî siber savunma komutanlığı; APT veya suç grubu değildir. Ülke bağlantısı 58/2023 sayılı kanunun 30. maddesinde tanımlanan kurumsal görevlere dayanır. Stratejik amaç: ulusal askerî siber savunma ve operasyon kabiliyeti geliştirmek. Taktik amaç: askerî ağların korunması, barış zamanında savunma operasyonları ve tehditlere karşı koyma. Kanun Savunma Bakanlığına taarruzi karşılık kabiliyeti geliştirme görevi de verir; bu yetki gerçekleştirilmiş saldırı kanıtı değildir. Hedef kapsamı: askerî sistemler ve ulusal savunmaya yönelik tehditler. Son spesifik operasyon ve kuruluş tarihi bu kaynakla kesinleştirilmedi. Kurumsal rol doğrulanmış; kamuya açık saldırı atfı belirlenmedi.",
    "association": "Romania — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal savunma",
      "Siber caydırıcılık"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Askerî ağ savunması, savunma operasyonları, kabiliyet geliştirme"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "sri.ro — the Law No 58.pdf",
        "url": "https://sri.ro/assets/files/legislatie/2024-eng/the_Law_No_58.pdf"
      }
    ]
  },
  {
    "id": "ro-rubycarp",
    "name": "RUBYCARP",
    "aliases": [],
    "countryCode": "RO",
    "category": "Finansal motivasyonlu botnet grubu",
    "description": "Kategori: Finansal motivasyonlu botnet grubu. Sysdig 9 Nisan 2024 raporunda Romanya bağlantısını muhtemel olarak değerlendirir; vatandaşlık, fiziksel merkez ve devlet sponsorluğu doğrulanmadı. Tahmini faaliyet başlangıcı 2014 veya öncesi. Küresel hedefler: Linux sunucuları, web uygulamaları ve bulut altyapıları; phishing faaliyetlerinde kredi kartı verileri. Stratejik amaç: çeşitlendirilmiş yasa dışı gelir. Taktik amaç: sistem kaynaklarının ve finansal verilerin ele geçirilmesi. ShellBot kullanımı ve Outlaw ile teknik benzerlikler aynı aktör olduklarını kanıtlamaz. Son belgelenen faaliyet dönemi 2024 araştırması; 2026 devamlılığı belirsiz. Ülke etiketi muhtemel ilişkiyi gösterir.",
    "association": "Romania — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [
      "Linux sunucuları, web uygulamaları ve bulut altyapıları; phishing faaliyetlerinde kredi kartı verileri"
    ],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Brute force, exploitation, cryptojacking, phishing, DDoS, botnet"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "sysdig.com — rubycarp romanian botnet group",
        "url": "https://www.sysdig.com/blog/rubycarp-romanian-botnet-group"
      }
    ]
  },
  {
    "id": "ro-sri-national-cyberint-center",
    "name": "SRI — National Cyberint Center",
    "aliases": [
      "Serviciul Român de Informații",
      "Centrul Național Cyberint"
    ],
    "countryCode": "RO",
    "category": "Romanya devlet istihbarat kurumu bünyesindeki siber istihbarat merkezi",
    "description": "Kategori: Romanya devlet istihbarat kurumu bünyesindeki siber istihbarat merkezi; saldırgan APT değildir. Ülke bağlantısı resmî kurumsal kimliğe dayanır. 58/2023 sayılı kanun kapsamında ulusal siber istihbarat, tehdit analizi, önleme ve karşı koyma görevleri yürütür. Stratejik amaç: ulusal güvenliği ve kritik sistemleri korumak. Taktik amaç: tehdit tespiti, analiz ve etkisizleştirme. SRI 8 Nisan 2026 açıklamasında uluslararası Operation Masquerade kapsamında GRU bağlantılı APT28 saldırı altyapısının etkisizleştirilmesine katıldığını bildirdi. Bu savunma operasyonudur; açıklama tarihi kesin icra tarihi değildir. Kurumsal olarak faal; bağımsız saldırgan kampanya atfı yok.",
    "association": "Romania — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Karşı istihbarat"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Siber istihbarat, tehdit analizi, savunma ve altyapı etkisizleştirme"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "sri.ro — SRI worked alongside the international community to put a stop to the cyber attacks attributed to th",
        "url": "https://www.sri.ro/articole/SRI-worked-alongside-the-international-community-to-put-a-stop-to-the-cyber-attacks-attributed-to-the-GRU.html"
      },
      {
        "title": "sri.ro — cyberintelligence",
        "url": "https://sri.ro/cyberintelligence"
      }
    ]
  },
  {
    "id": "ru-apt28-gru-85-ana-ozel-hizmet-merkezi",
    "name": "APT28 / GRU, 85. Ana Özel Hizmet Merkezi",
    "aliases": [
      "APT28",
      "FANCY BEAR",
      "Group 74",
      "IRON TWILIGHT",
      "PawnStorm",
      "Sednit",
      "SNAKEMACKEREL",
      "Sofacy",
      "STRONTIUM",
      "Swallowtail",
      "TG-4127",
      "Forest Blizzard",
      "FROZENLAKE",
      "Tsar Team",
      "Threat Group-4127"
    ],
    "countryCode": "RU",
    "category": "APT, MITRE G0007",
    "description": "Kategori: APT, MITRE G0007. Ülke bağlantısı: Rusya GRU Birim 26165 (GTsSS); resmî atıf, yüksek güven.\nEn az 2004'ten beri faaliyet gösteren Rus askerî istihbaratı bağlantılı APT. Stratejik amacı askerî ve siyasi kararları desteklemek, rakiplerin niyetleri ile Ukrayna'ya sağlanan desteği anlamak; bazı tarihsel operasyonlar siyasi etkiyle ilişkilidir. Taktik odak hassas bilgiye yetkisiz erişim ve istihbarat toplamadır. 2026 telemetrisi faaliyeti destekliyor; her operasyonun sonuçları kamuya açık değil.\nHedef coğrafya: Ukrayna, NATO ülkeleri, Avrupa, ABD. Sektörler: Kamu, Savunma, Lojistik, Ulaştırma, Teknoloji, Araştırma, Sivil toplum. Motivasyonlar: Siber casusluk; Askerî istihbarat; Etki operasyonları.\nDurum (30.12.2026): FAAL — 2026 dönemi. Son gözlem / kaynak dönemi: Nisan–Eylül 2026. Son belgelenen faaliyet veya önemli gelişme: ESET'in 2026 Nisan–Eylül raporu Sednit faaliyetini gözlemledi; NSA'nın Mayıs 2025 duyurusunda Ukrayna'ya destek veren Batılı lojistik ve teknoloji kuruluşlarına yönelik casusluk kampanyası belgelenmiştir.\nGenel yöntemler: Hedefli kimlik avı, kimlik bilgisi hırsızlığı, ağ erişimi ve casusluk amaçlı veri toplama.",
    "association": "Rusya GRU Birim 26165 (GTsSS); resmî atıf, yüksek güven.",
    "motivations": [
      "Siber casusluk",
      "Askerî istihbarat",
      "Etki operasyonları"
    ],
    "targets": [
      "Ukrayna",
      "NATO ülkeleri",
      "Avrupa",
      "ABD"
    ],
    "sectors": [
      "Kamu",
      "Savunma",
      "Lojistik",
      "Ulaştırma",
      "Teknoloji",
      "Araştırma",
      "Sivil toplum"
    ],
    "activityStatus": "FAAL — 2026 dönemi",
    "lastObserved": "Nisan–Eylül 2026",
    "lastOperation": "ESET'in 2026 Nisan–Eylül raporu Sednit faaliyetini gözlemledi; NSA'nın Mayıs 2025 duyurusunda Ukrayna'ya destek veren Batılı lojistik ve teknoloji kuruluşlarına yönelik casusluk kampanyası belgelenmiştir.",
    "techniques": [
      "Hedefli kimlik avı, kimlik bilgisi hırsızlığı, ağ erişimi ve casusluk amaçlı veri toplama."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "attack.mitre.org — G0007",
        "url": "https://attack.mitre.org/groups/G0007/"
      },
      {
        "title": "www.cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "www.nsa.gov — nsa and others publish advisory warning of russian state sponsored cyber campai",
        "url": "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/article/4193749/nsa-and-others-publish-advisory-warning-of-russian-state-sponsored-cyber-campai/"
      },
      {
        "title": "web-assets.esetstatic.com — apt activity report q2 2026 q3 2026.pdf#page=21",
        "url": "https://web-assets.esetstatic.com/dsg/apt-activity-report-q2-2026-q3-2026.pdf#page=21"
      }
    ]
  },
  {
    "id": "ru-apt29-dis-istihbarat-servisi",
    "name": "APT29 / Dış İstihbarat Servisi",
    "aliases": [
      "APT29",
      "COZY BEAR",
      "CozyDuke",
      "Dark Halo",
      "The Dukes",
      "NOBELIUM",
      "NobleBaron",
      "StellarParticle",
      "UNC2452",
      "YTTRIUM",
      "Midnight Blizzard"
    ],
    "countryCode": "RU",
    "category": "APT, MITRE G0016",
    "description": "Kategori: APT, MITRE G0016. Ülke bağlantısı: Rusya Dış İstihbarat Servisi (SVR); ABD ve Birleşik Krallık resmî atfı.\nEn az 2008'den beri belgelenen devlet bağlantılı APT. Stratejik amacı dış politika, diplomatik ilişkiler, savunma ve teknoloji alanlarında uzun vadeli istihbarat edinmektir; kısa vadeli taktik amaç hassas ağ ve hesaplara erişimdir. Bu incelemede 2026 için bağımsız yeni olay teyit edilmedi; bu inaktiflik kanıtı değildir.\nHedef coğrafya: Avrupa, NATO ülkeleri, ABD. Sektörler: Kamu, Diplomasi, Araştırma, Düşünce kuruluşları, Teknoloji. Motivasyonlar: Siber casusluk; Dış istihbarat; Stratejik istihbarat toplama.\nDurum (30.12.2026): 2025 faaliyet doğrulandı; 2026 durumu belirsiz. Son gözlem / kaynak dönemi: Nisan 2025 (rapor). Son belgelenen faaliyet veya önemli gelişme: Check Point 15 Nisan 2025'te Avrupa diplomatik kuruluşlarını hedefleyen yenilenen kimlik avı kampanyasını raporladı. 2020 SolarWinds ihlali 2021'de SVR'ye resmen atfedildi.\nGenel yöntemler: Hedefli kimlik avı, tedarik zinciri ihlali, bulut kimliği kötüye kullanımı ve casusluk.",
    "association": "Rusya Dış İstihbarat Servisi (SVR); ABD ve Birleşik Krallık resmî atfı.",
    "motivations": [
      "Siber casusluk",
      "Dış istihbarat",
      "Stratejik istihbarat toplama"
    ],
    "targets": [
      "Avrupa",
      "NATO ülkeleri",
      "ABD"
    ],
    "sectors": [
      "Kamu",
      "Diplomasi",
      "Araştırma",
      "Düşünce kuruluşları",
      "Teknoloji"
    ],
    "activityStatus": "2025 faaliyet doğrulandı; 2026 durumu belirsiz",
    "lastObserved": "Nisan 2025 (rapor)",
    "lastOperation": "Check Point 15 Nisan 2025'te Avrupa diplomatik kuruluşlarını hedefleyen yenilenen kimlik avı kampanyasını raporladı. 2020 SolarWinds ihlali 2021'de SVR'ye resmen atfedildi.",
    "techniques": [
      "Hedefli kimlik avı, tedarik zinciri ihlali, bulut kimliği kötüye kullanımı ve casusluk."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "attack.mitre.org — G0016",
        "url": "https://attack.mitre.org/groups/G0016/"
      },
      {
        "title": "www.cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "research.checkpoint.com — apt29 phishing campaign",
        "url": "https://research.checkpoint.com/2025/apt29-phishing-campaign/"
      }
    ]
  },
  {
    "id": "ru-apt44-gru-ana-ozel-teknolojiler-merkezi",
    "name": "APT44 / GRU Ana Özel Teknolojiler Merkezi",
    "aliases": [
      "ELECTRUM",
      "IRON VIKING",
      "Quedagh",
      "Sandworm Team",
      "Telebots",
      "VOODOO BEAR",
      "APT44",
      "Seashell Blizzard",
      "FROZENBARENTS"
    ],
    "countryCode": "RU",
    "category": "APT, MITRE G0034",
    "description": "Kategori: APT, MITRE G0034. Ülke bağlantısı: Rusya GRU Birim 74455 (GTsST); resmî atıf.\nEn az 2009'dan beri izlenen, askerî amaçlı casusluk, sabotaj ve etki yeteneklerini birleştiren APT. Stratejik amacı Rusya'nın savaş ve güvenlik hedeflerini desteklemek, rakiplerin operasyonel kapasitesini zayıflatmak; taktik amacı bilgi edinme ve operasyonel kesinti olabilir. 2015–2016 Ukrayna elektrik sektörü ve NotPetya önemli tarihsel vakalardır. Alt kümelerin tüm eylemleri otomatik olarak bütün APT44'e atfedilmemelidir.\nHedef coğrafya: Ukrayna, NATO ülkeleri, Gürcistan, Küresel (dolaylı etkiler). Sektörler: Enerji, Kamu, Savunma, Lojistik, Kritik altyapı. Motivasyonlar: Siber casusluk; Askerî istihbarat; Siber sabotaj; Etki operasyonları.\nDurum (30.12.2026): FAAL — 2026 dönemi. Son gözlem / kaynak dönemi: 12.08.2026 (resmî duyuru). Son belgelenen faaliyet veya önemli gelişme: Ukrayna SSSCIP 12 Ağustos 2026'da Sandworm alt kümesi UAC-0145'in BT uzmanlarına yönelik sosyal mühendisliğini raporladı. 2017 NotPetya, küresel ticari ve lojistik kesintilerin tarihsel örneğidir.\nGenel yöntemler: Casusluk, hizmet kesintisi, veri silici zararlı yazılımlar ve bilgi operasyonları.",
    "association": "Rusya GRU Birim 74455 (GTsST); resmî atıf.",
    "motivations": [
      "Siber casusluk",
      "Askerî istihbarat",
      "Siber sabotaj",
      "Etki operasyonları"
    ],
    "targets": [
      "Ukrayna",
      "NATO ülkeleri",
      "Gürcistan",
      "Küresel (dolaylı etkiler)"
    ],
    "sectors": [
      "Enerji",
      "Kamu",
      "Savunma",
      "Lojistik",
      "Kritik altyapı"
    ],
    "activityStatus": "FAAL — 2026 dönemi",
    "lastObserved": "12.08.2026 (resmî duyuru)",
    "lastOperation": "Ukrayna SSSCIP 12 Ağustos 2026'da Sandworm alt kümesi UAC-0145'in BT uzmanlarına yönelik sosyal mühendisliğini raporladı. 2017 NotPetya, küresel ticari ve lojistik kesintilerin tarihsel örneğidir.",
    "techniques": [
      "Casusluk, hizmet kesintisi, veri silici zararlı yazılımlar ve bilgi operasyonları."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "attack.mitre.org — G0034",
        "url": "https://attack.mitre.org/groups/G0034/"
      },
      {
        "title": "www.cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "cloud.google.com — apt44 unearthing sandworm",
        "url": "https://cloud.google.com/blog/topics/threat-intelligence/apt44-unearthing-sandworm?linkId=9627235"
      },
      {
        "title": "www.kmu.gov.ua — derzhspetszviazku zasterihaie pro khakerske uhrupovannia iake zastosovuie prosunuti metody sotsialnoi inzhenerii pid zah",
        "url": "https://www.kmu.gov.ua/news/derzhspetszviazku-zasterihaie-pro-khakerske-uhrupovannia-iake-zastosovuie-prosunuti-metody-sotsialnoi-inzhenerii-pid-zahrozoiu-fakhivtsi-it-sfery"
      }
    ]
  },
  {
    "id": "ru-berserk-bear-federal-guvenlik-servisi",
    "name": "Berserk Bear / Federal Güvenlik Servisi",
    "aliases": [
      "Dragonfly (ilişkili küme)",
      "Energetic Bear",
      "Crouching Yeti",
      "TEMP.Isotope"
    ],
    "countryCode": "RU",
    "category": "APT, MITRE G0035 (ilişkili küme)",
    "description": "Kategori: APT, MITRE G0035 (ilişkili küme). Ülke bağlantısı: FSB Merkez 16; Berserk Bear ve Dragonfly adları tam eşanlamlı kabul edilmemelidir.\nDragonfly ile ilişkili faaliyetler en az 2010'a uzanır. Stratejik amaç kritik sektörler ve hükümetlere ilişkin istihbarat edinmek, ileride kullanılabilecek erişim elde etmektir. Taktik odak ağ erişimi ve veri toplamadır; erişim, sabotajın gerçekleştiğinin kanıtı değildir. 2026'da bu belirli kümenin yeni operasyonu doğrulanmadı.\nHedef coğrafya: ABD, Birleşik Krallık, Batı Avrupa, Kuzey Amerika. Sektörler: Enerji, Su ve atık su, Ulaştırma, Havacılık, Savunma, Kamu. Motivasyonlar: Siber casusluk; Stratejik istihbarat toplama; Kritik altyapı erişimi.\nDurum (30.12.2026): 2025 ilişkili FSB faaliyeti; 2026 küme durumu belirsiz. Son gözlem / kaynak dönemi: 20.08.2025 (FSB Merkez 16 uyarısı). Son belgelenen faaliyet veya önemli gelişme: FBI 20 Ağustos 2025'te FSB Merkez 16'nın ağ cihazları ve kritik altyapıya yönelik faaliyetleri hakkında uyardı; Berserk Bear ve Dragonfly ayrı ama ilişkili kümeler olarak belirtilmiştir.\nGenel yöntemler: Ağ altyapısı kompromizesi, tedarik zinciri ihlali, hedefli kimlik avı ve casusluk.",
    "association": "FSB Merkez 16; Berserk Bear ve Dragonfly adları tam eşanlamlı kabul edilmemelidir.",
    "motivations": [
      "Siber casusluk",
      "Stratejik istihbarat toplama",
      "Kritik altyapı erişimi"
    ],
    "targets": [
      "ABD",
      "Birleşik Krallık",
      "Batı Avrupa",
      "Kuzey Amerika"
    ],
    "sectors": [
      "Enerji",
      "Su ve atık su",
      "Ulaştırma",
      "Havacılık",
      "Savunma",
      "Kamu"
    ],
    "activityStatus": "2025 ilişkili FSB faaliyeti; 2026 küme durumu belirsiz",
    "lastObserved": "20.08.2025 (FSB Merkez 16 uyarısı)",
    "lastOperation": "FBI 20 Ağustos 2025'te FSB Merkez 16'nın ağ cihazları ve kritik altyapıya yönelik faaliyetleri hakkında uyardı; Berserk Bear ve Dragonfly ayrı ama ilişkili kümeler olarak belirtilmiştir.",
    "techniques": [
      "Ağ altyapısı kompromizesi, tedarik zinciri ihlali, hedefli kimlik avı ve casusluk."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "attack.mitre.org — G0035",
        "url": "https://attack.mitre.org/groups/G0035/"
      },
      {
        "title": "www.cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "www.fbi.gov — russian government cyber actors targeting networking devices critical infrastructure",
        "url": "https://www.fbi.gov/investigate/cyber/alerts/2025/russian-government-cyber-actors-targeting-networking-devices-critical-infrastructure"
      },
      {
        "title": "www.justice.gov — four russian government employees charged two historical hacking campaigns targeting critical",
        "url": "https://www.justice.gov/archives/opa/pr/four-russian-government-employees-charged-two-historical-hacking-campaigns-targeting-critical"
      }
    ]
  },
  {
    "id": "ru-gamaredon-group-aqua-blizzard",
    "name": "Gamaredon Group / Aqua Blizzard",
    "aliases": [
      "Gamaredon",
      "Aqua Blizzard",
      "IRON TILDEN",
      "Primitive Bear",
      "ACTINIUM",
      "Armageddon",
      "Shuckworm",
      "DEV-0157",
      "NastyShrew"
    ],
    "countryCode": "RU",
    "category": "APT, MITRE G0047",
    "description": "Kategori: APT, MITRE G0047. Ülke bağlantısı: Ukrayna tarafından Rusya FSB Merkez 18'e atfedildi; işgal altındaki Kırım'dan faaliyet değerlendirmesi siyasi statü iddiası değildir.\nEn az 2013'ten beri belgelenen APT. Stratejik amacı Ukrayna'nın askerî, siyasi ve güvenlik faaliyetlerine ilişkin istihbarat toplamak; taktik amacı hassas dosya ve kurumsal bilgiye erişmektir. 2026 ESET gözlemi yüksek güvenli dönemsel faaliyet kanıtıdır; hacim düşüşünün nedeni kesinleşmedi.\nHedef coğrafya: Ukrayna. Sektörler: Kamu, Savunma, Kolluk, Yargı, Sivil toplum. Motivasyonlar: Siber casusluk; Ukrayna savaşıyla ilişkili istihbarat toplama.\nDurum (30.12.2026): FAAL — 2026 döneminde hacim düşüşü. Son gözlem / kaynak dönemi: Mayıs ortası–Eylül 2026. Son belgelenen faaliyet veya önemli gelişme: ESET'in bu dönemdeki telemetrisi Gamaredon faaliyetinde düşüşe rağmen Turla ile işbirliğini ve yeni araç kullanımını belgeledi.\nGenel yöntemler: Hedefli kimlik avı, casus yazılım ve hassas veri toplama.",
    "association": "Ukrayna tarafından Rusya FSB Merkez 18'e atfedildi; işgal altındaki Kırım'dan faaliyet değerlendirmesi siyasi statü iddiası değildir.",
    "motivations": [
      "Siber casusluk",
      "Ukrayna savaşıyla ilişkili istihbarat toplama"
    ],
    "targets": [
      "Ukrayna"
    ],
    "sectors": [
      "Kamu",
      "Savunma",
      "Kolluk",
      "Yargı",
      "Sivil toplum"
    ],
    "activityStatus": "FAAL — 2026 döneminde hacim düşüşü",
    "lastObserved": "Mayıs ortası–Eylül 2026",
    "lastOperation": "ESET'in bu dönemdeki telemetrisi Gamaredon faaliyetinde düşüşe rağmen Turla ile işbirliğini ve yeni araç kullanımını belgeledi.",
    "techniques": [
      "Hedefli kimlik avı, casus yazılım ve hassas veri toplama."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "attack.mitre.org — G0047",
        "url": "https://attack.mitre.org/groups/G0047/"
      },
      {
        "title": "eset.com — gamaredon 2025 leveraging tunnels workers dead drops new alliances",
        "url": "https://www.eset.com/blog/en/research/gamaredon-2025-leveraging-tunnels-workers-dead-drops-new-alliances/"
      },
      {
        "title": "eset.com — eset apt activity report q2 2026 q3 2026",
        "url": "https://www.eset.com/blog/en/research/eset-apt-activity-report-q2-2026-q3-2026/"
      },
      {
        "title": "web-assets.esetstatic.com — apt activity report q2 2026 q3 2026.pdf",
        "url": "https://web-assets.esetstatic.com/dsg/apt-activity-report-q2-2026-q3-2026.pdf#page=21"
      }
    ]
  },
  {
    "id": "ru-scully-spider",
    "name": "SCULLY SPIDER",
    "aliases": [],
    "countryCode": "RU",
    "category": "Siber suç / bildirilen küme",
    "description": "Kategori: Siber suç / bildirilen küme. Ülke bağlantısı: DOJ, Rusya merkezli suç örgütü iddiası; yargı süreci, mahkûmiyet veya devlet sponsorluğu kanıtı değildir.\nDanaBot ile ilişkilendirilen finansal motivasyonlu suç kümesi. Stratejik amaç dolandırıcılık ve suç altyapısından gelir elde etmek; taktik amaç kimlik ve finansal bilgileri ele geçirmek. Küresel mağdurların olduğu DOJ tarafından bildirildi. 2026 yeni operasyon başarısı ve örgütsel devamlılık bu incelemede doğrulanmadı.\nHedef coğrafya: Küresel. Sektörler: Finansal hizmetler, Kurumsal ve bireysel kullanıcılar. Motivasyonlar: Finansal kazanç.\nDurum (30.12.2026): 2025 malware dönüşü bildirildi; operatör devamlılığı belirsiz. Son gözlem / kaynak dönemi: Kasım 2025 (DanaBot dönüşü; kayıtlı Lumen raporu). Son belgelenen faaliyet veya önemli gelişme: ABD DOJ 22 Mayıs 2025'te Rusya merkezli olduğu iddia edilen DanaBot suç örgütüne ilişkin suçlamaları açıkladı. CİTEM'deki Lumen raporu Kasım 2025 dönüşünü kaydediyor; aynı operatörler doğrulanmadı.\nGenel yöntemler: Finansal zararlı yazılım, bilgi hırsızlığı ve suç amaçlı botnet erişimi (tarihsel).",
    "association": "DOJ, Rusya merkezli suç örgütü iddiası; yargı süreci, mahkûmiyet veya devlet sponsorluğu kanıtı değildir.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [
      "Küresel"
    ],
    "sectors": [
      "Finansal hizmetler",
      "Kurumsal ve bireysel kullanıcılar"
    ],
    "activityStatus": "2025 malware dönüşü bildirildi; operatör devamlılığı belirsiz",
    "lastObserved": "Kasım 2025 (DanaBot dönüşü; kayıtlı Lumen raporu)",
    "lastOperation": "ABD DOJ 22 Mayıs 2025'te Rusya merkezli olduğu iddia edilen DanaBot suç örgütüne ilişkin suçlamaları açıkladı. CİTEM'deki Lumen raporu Kasım 2025 dönüşünü kaydediyor; aynı operatörler doğrulanmadı.",
    "techniques": [
      "Finansal zararlı yazılım, bilgi hırsızlığı ve suç amaçlı botnet erişimi (tarihsel)."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "crowdstrike.com — crowdstrike partners with doj disrupt danabot malware operators",
        "url": "https://www.crowdstrike.com/en-us/blog/crowdstrike-partners-with-doj-disrupt-danabot-malware-operators/"
      },
      {
        "title": "justice.gov — 16 defendants federally charged connection danabot malware scheme infected computers",
        "url": "https://www.justice.gov/usao-cdca/pr/16-defendants-federally-charged-connection-danabot-malware-scheme-infected-computers"
      },
      {
        "title": "assets.lumen.com — Lumen Threatscape FinancialServices%20Report 2026",
        "url": "https://assets.lumen.com/is/content/Lumen/Lumen_Threatscape_FinancialServices%20Report_2026?%24PDF%24=&Creativeid=b6e31cf3-ffd5-4a3f-8407-43c37c6f41b3#page=8"
      }
    ]
  },
  {
    "id": "ru-star-blizzard-coldriver",
    "name": "Star Blizzard / COLDRIVER",
    "aliases": [
      "Star Blizzard",
      "COLDRIVER",
      "COLD RELIC",
      "UNC4057",
      "SEABORGIUM",
      "Callisto Group",
      "TA446",
      "Gossamer Bear"
    ],
    "countryCode": "RU",
    "category": "APT, MITRE G1033",
    "description": "Kategori: APT, MITRE G1033. Ülke bağlantısı: UK NCSC ve ortakları FSB Merkez 18 ile bağlantısını neredeyse kesin olarak değerlendirir.\nGTIG en az 2015'ten beri kimlik avı faaliyetini takip ediyor; MITRE başlangıcı en az 2019 olarak verir. Stratejik amaç Rus hükümeti için siyasi ve stratejik öneme sahip bilgi edinmek, seçilmiş bilgi ifşalarıyla etkiye zemin hazırlamak; taktik odak bireylerin ve kuruluşların hesaplarından istihbarat toplamaktır. 2026 Mandiant olay incelemesi yüksek güvenli faaliyet kanıtıdır; tüm etki sonuçları bilinmiyor.\nHedef coğrafya: ABD, Birleşik Krallık, NATO ülkeleri, Rusya'ya komşu ülkeler. Sektörler: Kamu, Savunma, Akademi, Düşünce kuruluşları, Sivil toplum. Motivasyonlar: Siber casusluk; Bilgi toplama; Etki faaliyetleri.\nDurum (30.12.2026): FAAL — 2026 dönemi. Son gözlem / kaynak dönemi: 2026 (17.11.2026 raporu). Son belgelenen faaliyet veya önemli gelişme: Mandiant, 2025 sonu ve 2026'da ayrı ABD kuruluşlarında gerçekleşen bağlantılı bulut kompromizelerini raporladı; kesin olay günü açıklanmadı.\nGenel yöntemler: Hedefli kimlik avı, kurumsal kimlik taklidi, hesap kompromizesi ve casusluk.",
    "association": "UK NCSC ve ortakları FSB Merkez 18 ile bağlantısını neredeyse kesin olarak değerlendirir.",
    "motivations": [
      "Siber casusluk",
      "Bilgi toplama",
      "Etki faaliyetleri"
    ],
    "targets": [
      "ABD",
      "Birleşik Krallık",
      "NATO ülkeleri",
      "Rusya'ya komşu ülkeler"
    ],
    "sectors": [
      "Kamu",
      "Savunma",
      "Akademi",
      "Düşünce kuruluşları",
      "Sivil toplum"
    ],
    "activityStatus": "FAAL — 2026 dönemi",
    "lastObserved": "2026 (17.11.2026 raporu)",
    "lastOperation": "Mandiant, 2025 sonu ve 2026'da ayrı ABD kuruluşlarında gerçekleşen bağlantılı bulut kompromizelerini raporladı; kesin olay günü açıklanmadı.",
    "techniques": [
      "Hedefli kimlik avı, kurumsal kimlik taklidi, hesap kompromizesi ve casusluk."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "attack.mitre.org — G1033",
        "url": "https://attack.mitre.org/groups/G1033/"
      },
      {
        "title": "ncsc.gov.uk — star blizzard continues spear phishing campaigns",
        "url": "https://www.ncsc.gov.uk/news/star-blizzard-continues-spear-phishing-campaigns?adhoc_referrer=5614939905"
      },
      {
        "title": "cloud.google.com — cold relic a case study in impersonation and compromise",
        "url": "https://cloud.google.com/blog/topics/threat-intelligence/cold-relic-a-case-study-in-impersonation-and-compromise"
      }
    ]
  },
  {
    "id": "ru-temp-veles-rusya-savunma-bakanligi-kimya-ve-mekanik-merkezi-bilimsel-arastirma-enstitusu",
    "name": "Temp.Veles / Rusya Savunma Bakanlığı, Kimya ve Mekanik Merkezi Bilimsel Araştırma Enstitüsü",
    "aliases": [
      "XENOTIME"
    ],
    "countryCode": "RU",
    "category": "APT / ICS, MITRE G0088",
    "description": "Kategori: APT / ICS, MITRE G0088. Ülke bağlantısı: Rusya Savunma Bakanlığına bağlı TsNIIKhM ile ilişkilendirildi; XENOTIME örtüşen sağlayıcı adlandırmasıdır.\nTRITON vakasıyla 2017'den itibaren kamuya açık belgelerde izlenen kritik altyapı odaklı küme. Stratejik amacı endüstriyel tesislerin kontrol ve güvenlik işlevlerine yönelik zarar verme kabiliyeti elde etmek olarak değerlendirilir; amaç ve gerçekleşen etki ayrı değerlendirilmelidir. DOJ 2022'de enstitü çalışanı hakkında suçlama açıkladı; bu mahkûmiyet değildir. Daha yeni saldırı veya güncel operatör durumu doğrulanmadı.\nHedef coğrafya: Orta Doğu, ABD. Sektörler: Petrol ve gaz, Enerji, Endüstriyel kontrol sistemleri. Motivasyonlar: Siber sabotaj; Kritik altyapı erişimi.\nDurum (30.12.2026): BELİRSİZ — yeni faaliyet doğrulanmadı. Son gözlem / kaynak dönemi: 2019 (şüpheli ilişkili kampanya). Son belgelenen faaliyet veya önemli gelişme: 2017'de Orta Doğu'daki bir petrol rafinerisinin endüstriyel güvenlik sistemleri TRITON ile hedeflendi. MITRE 2019'da ilişkili olabileceği değerlendirilen ayrı bir IT erişim kampanyasını kaydeder. 2022 iddianamesi tarihsel olaylara ilişkindir.\nGenel yöntemler: Endüstriyel kontrol sistemlerine yetkisiz erişim ve güvenlik sistemi manipülasyonu (tarihsel).",
    "association": "Rusya Savunma Bakanlığına bağlı TsNIIKhM ile ilişkilendirildi; XENOTIME örtüşen sağlayıcı adlandırmasıdır.",
    "motivations": [
      "Siber sabotaj",
      "Kritik altyapı erişimi"
    ],
    "targets": [
      "Orta Doğu",
      "ABD"
    ],
    "sectors": [
      "Petrol ve gaz",
      "Enerji",
      "Endüstriyel kontrol sistemleri"
    ],
    "activityStatus": "BELİRSİZ — yeni faaliyet doğrulanmadı",
    "lastObserved": "2019 (şüpheli ilişkili kampanya)",
    "lastOperation": "2017'de Orta Doğu'daki bir petrol rafinerisinin endüstriyel güvenlik sistemleri TRITON ile hedeflendi. MITRE 2019'da ilişkili olabileceği değerlendirilen ayrı bir IT erişim kampanyasını kaydeder. 2022 iddianamesi tarihsel olaylara ilişkindir.",
    "techniques": [
      "Endüstriyel kontrol sistemlerine yetkisiz erişim ve güvenlik sistemi manipülasyonu (tarihsel)."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "attack.mitre.org — G0088",
        "url": "https://attack.mitre.org/groups/G0088/"
      },
      {
        "title": "attack.mitre.org — C0032",
        "url": "https://attack.mitre.org/campaigns/C0032/"
      },
      {
        "title": "www.cisa.gov — AA22 083A TTPs of Indicted State Sponsored Russian Cyber Actors Targeting the Energy Sector.pdf",
        "url": "https://www.cisa.gov/sites/default/files/publications/AA22-083A_TTPs_of_Indicted_State-Sponsored_Russian_Cyber_Actors_Targeting_the_Energy_Sector.pdf"
      },
      {
        "title": "www.justice.gov — four russian government employees charged two historical hacking campaigns targeting critical",
        "url": "https://www.justice.gov/archives/opa/pr/four-russian-government-employees-charged-two-historical-hacking-campaigns-targeting-critical"
      }
    ]
  },
  {
    "id": "ru-the-coomingproject",
    "name": "The CoomingProject",
    "aliases": [],
    "countryCode": "RU",
    "category": "Siber suç / veri şantajı",
    "description": "Kategori: Siber suç / veri şantajı. Ülke bağlantısı: CISA Rusya yanlısı bağlamında listeler; operatör kökeni ve devlet bağı doğrulanmadı.\n2021 Ağustos'ta veri sızıntısı sitesi açılan suç grubu. Stratejik amacı finansal kazanç, taktik amacı ifşa tehdidiyle mağdurlardan ödeme almaktır. Hedef ülke ve sektör dağılımını belirleyecek yeterli doğrulanmış veri yoktur. Daha yeni güçlü faaliyet kanıtı bulunmadı; inaktiflik kesin değildir.\nHedef coğrafya: Doğrulanmış dağılım bilinmiyor. Sektörler: Doğrulanmış dağılım bilinmiyor. Motivasyonlar: Finansal kazanç; Veri şantajı.\nDurum (30.12.2026): MUHTEMELEN İNAKTİF — düşük/orta güven. Son gözlem / kaynak dönemi: 2023 (kanal durumu raporu). Son belgelenen faaliyet veya önemli gelişme: Recorded Future Şubat 2023'te iletişim kanalının artık etkin olmadığını bildirdi; bu bir saldırı tarihi değildir. Son doğrulanmış saldırı günü bilinmiyor.\nGenel yöntemler: Veri sızıntısı ve sızdırma tehdidiyle şantaj (tarihsel).",
    "association": "CISA Rusya yanlısı bağlamında listeler; operatör kökeni ve devlet bağı doğrulanmadı.",
    "motivations": [
      "Finansal kazanç",
      "Veri şantajı"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "MUHTEMELEN İNAKTİF — düşük/orta güven",
    "lastObserved": "2023 (kanal durumu raporu)",
    "lastOperation": "Recorded Future Şubat 2023'te iletişim kanalının artık etkin olmadığını bildirdi; bu bir saldırı tarihi değildir. Son doğrulanmış saldırı günü bilinmiyor.",
    "techniques": [
      "Veri sızıntısı ve sızdırma tehdidiyle şantaj (tarihsel)."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "nsarchive.gwu.edu — 2023 02 24 Recorded Future Russia%27s War against Ukraine Disrupts Cybercriminal Ecosystem via websi",
        "url": "https://nsarchive.gwu.edu/sites/default/files/documents/s9zfme-rssdn/2023-02-24-Recorded-Future-Russia%27s-War-against-Ukraine-Disrupts-Cybercriminal-Ecosystem-via-website.pdf"
      },
      {
        "title": "cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      }
    ]
  },
  {
    "id": "ru-the-xaknet-team",
    "name": "The XakNet Team",
    "aliases": [
      "XakNet"
    ],
    "countryCode": "RU",
    "category": "Hacktivizm / ilişkili persona",
    "description": "Kategori: Hacktivizm / ilişkili persona. Ülke bağlantısı: Rusya yanlısı persona; Mandiant APT44 ile koordinasyonu orta güvenle değerlendirdi; fiziksel köken ve tüm olayların atfı belirsiz.\n2022'de Ukrayna savaşı bağlamında belgelenen persona. Stratejik amaç Rusya yanlısı bilgi etkisini ve savaş bağlamında baskıyı desteklemek olarak değerlendirilir; taktik amaç sızdırılan verileri yayımlamak ve operasyonları sahiplenmektir. 2026 yeni saldırı kanıtı bu incelemede doğrulanmadı; kanal iddiaları tek başına başarı ispatı değildir.\nHedef coğrafya: Ukrayna. Sektörler: Kamu, Kritik altyapı. Motivasyonlar: Rusya yanlısı etki faaliyetleri; Hacktivizm.\nDurum (30.12.2026): GÜNCEL FAALİYET BELİRSİZ. Son gözlem / kaynak dönemi: 2024 Aralık (ikincil atıf). Son belgelenen faaliyet veya önemli gelişme: Mandiant 2022 araştırması ve 2024 güncellemesi APT44 ile koordinasyona ilişkin kanıt sundu. LevelBlue Aralık 2024 Ukrayna olayını XakNet ile ilişkilendirdi; SBU Rus istihbaratı bağlantısı bildirdi ancak XakNet'i adlandırmadı.\nGenel yöntemler: Veri sızıntısı, kamuya açık saldırı sahiplenmeleri ve bilgi etkisi (tarihsel).",
    "association": "Rusya yanlısı persona; Mandiant APT44 ile koordinasyonu orta güvenle değerlendirdi; fiziksel köken ve tüm olayların atfı belirsiz.",
    "motivations": [
      "Rusya yanlısı etki faaliyetleri",
      "Hacktivizm"
    ],
    "targets": [
      "Ukrayna"
    ],
    "sectors": [
      "Kamu",
      "Kritik altyapı"
    ],
    "activityStatus": "GÜNCEL FAALİYET BELİRSİZ",
    "lastObserved": "2024 Aralık (ikincil atıf)",
    "lastOperation": "Mandiant 2022 araştırması ve 2024 güncellemesi APT44 ile koordinasyona ilişkin kanıt sundu. LevelBlue Aralık 2024 Ukrayna olayını XakNet ile ilişkilendirdi; SBU Rus istihbaratı bağlantısı bildirdi ancak XakNet'i adlandırmadı.",
    "techniques": [
      "Veri sızıntısı, kamuya açık saldırı sahiplenmeleri ve bilgi etkisi (tarihsel)."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "cloud.google.com — gru rise telegram minions",
        "url": "https://cloud.google.com/blog/topics/threat-intelligence/gru-rise-telegram-minions"
      },
      {
        "title": "levelblue.com — attacks against government entities defense sector and human targets",
        "url": "https://www.levelblue.com/blogs/spiderlabs-blog/attacks-against-government-entities-defense-sector-and-human-targets"
      },
      {
        "title": "ssu.gov.ua — do kiberataky na derzhavni reiestry miniustu prychetni rosiiski spetssluzhby departament kiberbezpek",
        "url": "https://ssu.gov.ua/en/novyny/do-kiberataky-na-derzhavni-reiestry-miniustu-prychetni-rosiiski-spetssluzhby-departament-kiberbezpeky-sbu"
      },
      {
        "title": "cloud.google.com — pro russia influence ecosystem",
        "url": "https://cloud.google.com/blog/topics/threat-intelligence/pro-russia-influence-ecosystem"
      }
    ]
  },
  {
    "id": "ru-turla-secret-blizzard",
    "name": "Turla / Secret Blizzard",
    "aliases": [
      "Turla",
      "Secret Blizzard",
      "IRON HUNTER",
      "Group 88",
      "Waterbug",
      "WhiteBear",
      "Snake",
      "Krypton",
      "Venomous Bear",
      "BELUGASTURGEON"
    ],
    "countryCode": "RU",
    "category": "APT, MITRE G0010",
    "description": "Kategori: APT, MITRE G0010. Ülke bağlantısı: Rusya FSB Merkez 16 ile ilişkili; diplomatik kurumların bulunduğu konum ile aidiyeti ayrıdır.\nEn az 2004'ten beri belgelenen APT. Stratejik amacı yabancı hükümet ve diplomatik ilişkiler hakkında uzun süreli istihbarat edinmek; taktik odak hassas ağlara kalıcı erişim ve veri toplamadır. 2026 ESET telemetrisi dönemsel faaliyet için yüksek güven sağlıyor; her hedefin etkilenme sonucu bilinmiyor.\nHedef coğrafya: Küresel, NATO ülkeleri, Ukrayna, Moskova'daki yabancı diplomatik kuruluşlar. Sektörler: Kamu, Diplomasi, Savunma, Araştırma, Eğitim. Motivasyonlar: Siber casusluk; Stratejik istihbarat toplama.\nDurum (30.12.2026): FAAL — 2026 dönemi. Son gözlem / kaynak dönemi: Nisan–Eylül 2026. Son belgelenen faaliyet veya önemli gelişme: ESET Nisan–Eylül 2026'da Gamaredon ile operasyonel işbirliğini raporladı. Microsoft'un 11 Aralık 2026 teknik araştırması yeni saldırı tarihi olarak alınmamalıdır.\nGenel yöntemler: Hedefli kimlik avı, casus yazılım, uzun süreli ağ erişimi ve bilgi toplama.",
    "association": "Rusya FSB Merkez 16 ile ilişkili; diplomatik kurumların bulunduğu konum ile aidiyeti ayrıdır.",
    "motivations": [
      "Siber casusluk",
      "Stratejik istihbarat toplama"
    ],
    "targets": [
      "Küresel",
      "NATO ülkeleri",
      "Ukrayna",
      "Moskova'daki yabancı diplomatik kuruluşlar"
    ],
    "sectors": [
      "Kamu",
      "Diplomasi",
      "Savunma",
      "Araştırma",
      "Eğitim"
    ],
    "activityStatus": "FAAL — 2026 dönemi",
    "lastObserved": "Nisan–Eylül 2026",
    "lastOperation": "ESET Nisan–Eylül 2026'da Gamaredon ile operasyonel işbirliğini raporladı. Microsoft'un 11 Aralık 2026 teknik araştırması yeni saldırı tarihi olarak alınmamalıdır.",
    "techniques": [
      "Hedefli kimlik avı, casus yazılım, uzun süreli ağ erişimi ve bilgi toplama."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "attack.mitre.org — G0010",
        "url": "https://attack.mitre.org/groups/G0010/"
      },
      {
        "title": "nsa.gov — us agencies and allies partner to identify russian snake malware infrastructure",
        "url": "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/3389044/us-agencies-and-allies-partner-to-identify-russian-snake-malware-infrastructure/"
      },
      {
        "title": "microsoft.com — frozen in transit secret blizzards aitm campaign against diplomats",
        "url": "https://www.microsoft.com/en-us/security/blog/2025/07/31/frozen-in-transit-secret-blizzards-aitm-campaign-against-diplomats/"
      },
      {
        "title": "microsoft.com — shadowwraith frostymorph reverse engineering secret blizzards net arsenal",
        "url": "https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/"
      },
      {
        "title": "eset.com — eset apt activity report q2 2026 q3 2026",
        "url": "https://www.eset.com/blog/en/research/eset-apt-activity-report-q2-2026-q3-2026/"
      },
      {
        "title": "web-assets.esetstatic.com — apt activity report q2 2026 q3 2026.pdf",
        "url": "https://web-assets.esetstatic.com/dsg/apt-activity-report-q2-2026-q3-2026.pdf#page=21"
      }
    ]
  },
  {
    "id": "ru-wizard-spider",
    "name": "WIZARD SPIDER",
    "aliases": [
      "TrickBot group"
    ],
    "countryCode": "RU",
    "category": "Siber suç / fidye yazılımı ekosistemi",
    "description": "Kategori: Siber suç / fidye yazılımı ekosistemi. Ülke bağlantısı: Tarihsel Rusya bağlantılı suç ekosistemi; halef gruplar otomatik olarak WIZARD SPIDER değildir.\nTrickBot/Conti ile ilişkili finansal motivasyonlu yapı 2016'dan itibaren belgelenmiştir. Stratejik amaç haksız finansal kazanç, taktik amaç veri ve sistem erişimi yoluyla dolandırıcılık veya şantajdır. 2022 sonrası yapılanma parçalanmıştır; eski üyelerin devam eden faaliyetleri özgün grubun bütünlüğünü kanıtlamaz. 2026 için yeni özgün grup operasyonu doğrulanmadı.\nHedef coğrafya: Küresel, Ukrayna. Sektörler: Finansal hizmetler, Kamu, Özel sektör. Motivasyonlar: Finansal kazanç; Veri şantajı.\nDurum (30.12.2026): PARÇALANMIŞ — örgütsel devamlılık belirsiz. Son gözlem / kaynak dönemi: 2023 (IBM örgütsel değerlendirmesi; 2026 yaptırım kaydı ayrı). Son belgelenen faaliyet veya önemli gelişme: IBM 2023'te Conti sonrası parçalanmayı ve üyelerin farklı yapılarda etkinliğini belgeledi. CİTEM'deki 11 Mayıs 2026 AB yaptırım kaydı yeni bir saldırı tarihi değildir.\nGenel yöntemler: TrickBot botnet, fidye yazılımı, bilgi hırsızlığı ve şantaj (tarihsel).",
    "association": "Tarihsel Rusya bağlantılı suç ekosistemi; halef gruplar otomatik olarak WIZARD SPIDER değildir.",
    "motivations": [
      "Finansal kazanç",
      "Veri şantajı"
    ],
    "targets": [
      "Küresel",
      "Ukrayna"
    ],
    "sectors": [
      "Finansal hizmetler",
      "Kamu",
      "Özel sektör"
    ],
    "activityStatus": "PARÇALANMIŞ — örgütsel devamlılık belirsiz",
    "lastObserved": "2023 (IBM örgütsel değerlendirmesi; 2026 yaptırım kaydı ayrı)",
    "lastOperation": "IBM 2023'te Conti sonrası parçalanmayı ve üyelerin farklı yapılarda etkinliğini belgeledi. CİTEM'deki 11 Mayıs 2026 AB yaptırım kaydı yeni bir saldırı tarihi değildir.",
    "techniques": [
      "TrickBot botnet, fidye yazılımı, bilgi hırsızlığı ve şantaj (tarihsel)."
    ],
    "reviewedOn": "30.12.2026",
    "sources": [
      {
        "title": "cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "ibm.com — trickbot conti crypters where are they now",
        "url": "https://www.ibm.com/think/x-force/trickbot-conti-crypters-where-are-they-now"
      },
      {
        "title": "ibm.com — jcr%3Acontent",
        "url": "https://www.ibm.com/think/x-force/trickbot-group-systematically-attacking-ukraine/jcr%3Acontent"
      },
      {
        "title": "eur-lex.europa.eu — pdf",
        "url": "https://eur-lex.europa.eu/eli/dec/2026/1079/oj/eng/pdf#page=5"
      }
    ]
  },
  {
    "id": "rs-bia",
    "name": "BIA",
    "aliases": [
      "Security Information Agency",
      "Bezbednosno-informativna agencija"
    ],
    "countryCode": "RS",
    "category": "2002 yılında kurulan Sırbistan sivil istihbarat ve güvenlik kurumu",
    "description": "Kategori: 2002 yılında kurulan Sırbistan sivil istihbarat ve güvenlik kurumu; klasik APT değildir. Resmî görevi anayasal düzenin korunması ve güvenlik istihbaratının toplanmasıdır. Amnesty Security Lab 16 Aralık 2024 tarihli araştırmasında NoviSpy Android casus yazılımı kampanyasını BIA ve Sırp makamlarına yüksek güvenle atfetmiştir. Kanıtlar cihazların adli bilişim incelemeleri, yazılım örnekleri, BIA bağlantılı altyapı ve görüşmeler sırasında gerçekleşen enfeksiyonlardır. Hedefler Sırbistan'daki gazeteciler ve sivil toplum aktivistleridir. Amnesty'ye göre stratejik amaç gözetim ve toplumsal kontrol; taktik amaç kişisel iletişim verilerinin toplanmasıdır. Belgelenmiş örnek Ekim 2024 Krokodil aktivistinin cihazındaki enfeksiyondur. Atıf Amnesty değerlendirmesidir, kesinleşmiş mahkeme kararı değildir. Daha yeni operasyon ve güncel kampanya devamlılığı doğrulanmadı.",
    "association": "Serbia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "İstihbarat",
      "Sivil toplum gözetimi (Amnesty değerlendirmesi)"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Mobil casus yazılım, dijital gözetim, mobil veri toplama"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "securitylab.amnesty.org — a digital prison surveillance and the suppression of civil society in serbia",
        "url": "https://securitylab.amnesty.org/latest/2024/12/a-digital-prison-surveillance-and-the-suppression-of-civil-society-in-serbia/"
      },
      {
        "title": "mod.gov.rs — ministar gasic prisustvovao obelezavanju dana bezbednosno informativne agencije",
        "url": "https://www.mod.gov.rs/eng/22753/ministar-gasic-prisustvovao-obelezavanju-dana-bezbednosno-informativne-agencije"
      }
    ]
  },
  {
    "id": "rs-information-security-centre-isc",
    "name": "Information Security Centre (ISC)",
    "aliases": [
      "ISC",
      "Centar za informacionu bezbednost"
    ],
    "countryCode": "RS",
    "category": "Sırbistan Genelkurmayının Telekomünikasyon ve Bilişim Başkanlığı (J-6) bünyesinde askerî bilgi güvenliği birimi",
    "description": "Kategori: Sırbistan Genelkurmayının Telekomünikasyon ve Bilişim Başkanlığı (J-6) bünyesinde askerî bilgi güvenliği birimi; APT değildir. 25 Şubat 2026 tarihinde açılışı Savunma Bakanlığı tarafından duyurulmuştur. Stratejik amaç savunma sisteminin siber dayanıklılığını ve askerî operasyonel kapasitesini artırmaktır. Taktik görevleri Savunma Bakanlığı ve silahlı kuvvetlerin bilgi ve haberleşme sistemlerinin sürekli izlenmesi, güvenlik analizi, erken uyarı ve aktif/pasif koruma tedbirleridir. J-6 başkanı açılışta merkezi gelecekteki taarruzi siber kabiliyetlerin çekirdeği olarak tanımlamıştır. Bu beyan stratejik niyeti gösterir; mevcut taarruzi kapasitenin veya gerçekleşmiş saldırının kanıtı değildir. Yabancı hedefler ve son taarruzi operasyon tarihi bilinmiyor. 2026 açılışı kurumsal faaliyet kanıtıdır, saldırı değildir.",
    "association": "Serbia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Askerî savunma"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Güvenlik izleme, tehdit analizi, erken uyarı, askerî bilgi sistemlerinin korunması"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "mod.gov.rs — formiran centar za informacionu bezbednost",
        "url": "https://www.mod.gov.rs/eng/23068/formiran-centar-za-informacionu-bezbednost"
      }
    ]
  },
  {
    "id": "rs-operation-operator-criminal-network",
    "name": "Operation Operator Criminal Network",
    "aliases": [],
    "countryCode": "RS",
    "category": "Sırbistan, Bulgaristan ve Kıbrıs bağlantılı çok uluslu organize finansal siber suç ağı",
    "description": "Kategori: Sırbistan, Bulgaristan ve Kıbrıs bağlantılı çok uluslu organize finansal siber suç ağı; kayıt adı kolluk operasyonuna dayalı analitik tanımdır. Eurojust 2023 yıllık raporuna göre Almanya'daki soruşturma 2021'de başlamıştır; kesin faaliyet başlangıcı bilinmiyor. Sırbistan'daki çağrı merkezleri ve Bulgaristan'daki teknolojik altyapı üzerinden yatırım dolandırıcılığı yürütüldüğü, Kıbrıs'ın suç gelirlerinin aklanmasında kullanıldığı ileri sürülmüştür. Hedefler Almanya, İsviçre, Avusturya, Avustralya ve Kanada'daki bireysel yatırımcılardır. Stratejik amaç yasa dışı finansal kazançtır. Eurojust onlarca milyon avro düzeyinde zarar bildirmiştir. Ocak 2023 operasyonunda 14'ü Sırbistan'da toplam 15 kişi, Şubat 2023 ikinci operasyonda 16 ek şüpheli tutuklanmıştır. Bunlar soruşturma bulgularıdır, kesinleşmiş mahkeme kararı değildir. Son saldırı tarihi, devlet sponsorluğu ve güncel devamlılık bilinmiyor.",
    "association": "Serbia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Çevrimiçi yatırım dolandırıcılığı, sosyal mühendislik, kripto varlık dolandırıcılığı, kara para aklama iddiaları"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "eurojust.europa.eu — takedown fraudulent cryptocurrency network bulgaria cyprus and serbia",
        "url": "https://www.eurojust.europa.eu/news/takedown-fraudulent-cryptocurrency-network-bulgaria-cyprus-and-serbia"
      },
      {
        "title": "eurojust.europa.eu — economic crime",
        "url": "https://www.eurojust.europa.eu/annual-report-2023/economic-crime"
      }
    ]
  },
  {
    "id": "rs-webstresser-serbian-operational-cell",
    "name": "Webstresser — Serbian Operational Cell",
    "aliases": [],
    "countryCode": "RS",
    "category": "Webstresser ücretli DDoS hizmetiyle ilişkilendirilen tarihsel Sırbistan bağlantılı şüpheli hücre",
    "description": "Kategori: Webstresser ücretli DDoS hizmetiyle ilişkilendirilen tarihsel Sırbistan bağlantılı şüpheli hücre; kayıt adı analitik tanımdır, bağımsız grup adı değildir. Avrupa Konseyi T-CY 2018 derlemesindeki Sırbistan resmî bildirimine göre Nisan 2018 Power Off operasyonunda Webstresser hizmeti hedef alınmış, iki Sırbistan vatandaşı şüpheli yakalanmış ve suçlamaları içeren bildirimler sunulmuştur. Ülke bağlantısı bu iki şüphelinin vatandaşlığına dayanır; bütün organizasyonun Sırbistan kökenli olduğunu göstermez. Hizmetin niteliğinden çıkarılan stratejik amaç ücretli hizmet kesintisi saldırılarından finansal kazançtır. Hücrenin kesin kuruluş tarihi, özel hedef ülkeleri ve sektörleri, üyelerin görev dağılımı, son saldırı tarihi ve kesinleşmiş mahkeme sonuçları bu belgede doğrulanmamıştır. Nisan 2018 kolluk operasyonu saldırı tarihi değildir. Devlet sponsorluğu ve güncel devamlılık bilinmiyor.",
    "association": "Serbia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Finansal kazanç (analitik değerlendirme)"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "DDoS-for-hire, suç altyapısı (ilişkili hizmet düzeyinde)"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "rm.coe.int — 16808f1f74",
        "url": "https://rm.coe.int/t-cy-2018-36-item5-compilation-of-replies/16808f1f74#page=10"
      }
    ]
  },
  {
    "id": "sk-cko-sr",
    "name": "CKO SR",
    "aliases": [
      "Cyber Defence Centre of the Slovak Republic",
      "Centrum pre kybernetickú obranu Slovenskej republiky"
    ],
    "countryCode": "SK",
    "category": "Slovak askerî istihbaratı (Vojenské spravodajstvo) bünyesindeki siber savunma kurumu",
    "description": "Kategori: Slovak askerî istihbaratı (Vojenské spravodajstvo) bünyesindeki siber savunma kurumu; klasik saldırgan APT değildir. Kuruluş: 1 Nisan 2018 olarak raporlanmıştır. Stratejik amaç: ulusal ve askerî siber savunma kapasitesini geliştirmek. Taktik amaç: askerî bilgi sistemlerini korumak, tehditleri tespit etmek ve olaylara müdahale etmek. Operasyonel kapsam: Savunma Bakanlığı ve silahlı kuvvetlerin bilgi sistemleri. 2022 ulusal siber savunma stratejisi savunma, taarruz, destek ve istihbarat amaçlı siber operasyon kabiliyetlerinin geliştirilmesini hedefler; bu hedef fiilî taarruzi kapasite veya saldırı kanıtı değildir. Locked Shields 2024 tatbikatına katılımı savunma kabiliyetine ilişkin belgelenmiş örnektir, gerçek saldırı değildir. Kamuya açık atfedilmiş taarruzi kampanya, yabancı hedef ve son gerçek operasyon tarihi doğrulanmadı.",
    "association": "Slovakia — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal güvenlik",
      "Askerî savunma"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "Not specified separately in CİTEM",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Askerî ağ savunması, tehdit izleme, olay müdahalesi, siber savunma tatbikatları"
    ],
    "reviewedOn": "Not specified separately in CİTEM",
    "sources": [
      {
        "title": "ckosr.sk — centrum pre kyberneticku obranu slovenskej republiky",
        "url": "https://www.ckosr.sk/centrum-pre-kyberneticku-obranu-slovenskej-republiky/"
      },
      {
        "title": "mosr.sk — locked shields 2024 spolupraca je nasa ochrana",
        "url": "https://mosr.sk/53974-en/locked-shields-2024-spolupraca-je-nasa-ochrana/"
      },
      {
        "title": "ccdcoe.org — The evolution of cyber forces in NATO countries.pdf",
        "url": "https://ccdcoe.org/uploads/2025/07/The_evolution_of_cyber_forces_in_NATO_countries.pdf"
      },
      {
        "title": "mosr.sk — 4978 2022 strategia kybernetickej obrany sr.pdf",
        "url": "https://www.mosr.sk/data/files/4978_2022-strategia-kybernetickej-obrany-sr.pdf"
      }
    ]
  },
  {
    "id": "ua-blackjack",
    "name": "Blackjack",
    "aliases": [
      "BlackJack"
    ],
    "countryCode": "UA",
    "category": "Ukrayna bağlantılı siber gönüllü grubu",
    "description": "Kategori: Ukrayna bağlantılı siber gönüllü grubu; HUR tarafından operasyonu tanınmıştır, SBU bağlantısı medya kaynaklarında iddia edilmiştir. Faaliyet başlangıcı: en az Ocak 2024 kamuya açık kayıt. Hedefler: Rusya ve işgal altındaki Ukrayna topraklarıyla ilgili Rus askerî tesis verileri; askerî inşaat ve telekomünikasyon. Stratejik amaç: askerî planlama bilgisi elde etmek ve Rus altyapısına baskı. Taktik amaç: veri toplama ve silme. Durum (29.12.2026): BELİRSİZ; 2025–2026 operasyonu bu taramada doğrulanmadı. Son kesin tarihli kamu açıklaması: 19 Ocak 2024 HUR, Rus askerî inşaat kuruluşundan 1,2 TB veri ve 500'den fazla tesise ilişkin doküman elde edildiğini, ardından verilerin silindiğini bildirdi; miktar ve etki bağımsız teyit edilmedi. 9 Ocak 2024 M9com saldırısı misilleme olarak bildirildi. Twelve ile teknik ilişki ayrı hipotezdir. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Askerî istihbarat",
      "Misilleme",
      "Sabotaj"
    ],
    "targets": [
      "Rusya ve işgal altındaki Ukrayna topraklarıyla ilgili Rus askerî tesis verileri; askerî inşaat ve telekomünikasyon"
    ],
    "sectors": [],
    "activityStatus": "BELİRSİZ; 2025–2026 operasyonu bu taramada doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Veri toplama, veri silme, hizmet kesintisi"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "gur.gov.ua — blackjack zirvav kush detali uspishnoi operatsii ukrainskykh kibervolonteriv.html",
        "url": "https://gur.gov.ua/content/blackjack-zirvav-kush-detali-uspishnoi-operatsii-ukrainskykh-kibervolonteriv.html"
      },
      {
        "title": "english.nv.ua — ukraine hackers delete 20 terabytes of data from moscow internet service provider 50382627.html",
        "url": "https://english.nv.ua/nation/ukraine-hackers-delete-20-terabytes-of-data-from-moscow-internet-service-provider-50382627.html"
      },
      {
        "title": "securelist.ru — 111136",
        "url": "https://securelist.ru/malware-report-q3-2024/111136/"
      }
    ]
  },
  {
    "id": "ua-bo-team",
    "name": "BO Team",
    "aliases": [
      "Black Owl",
      "Black Owl Team",
      "Lifting Zmiy"
    ],
    "countryCode": "UA",
    "category": "Ukrayna yanlısı gelişmiş saldırı grubu",
    "description": "Kategori: Ukrayna yanlısı gelişmiş saldırı grubu; HUR ile operasyonel iş birliği bildirilmiştir, sürekli devlet komutası kesinleşmemiştir. Faaliyet başlangıcı: en az 2024 başı. Hedefler: Rusya ve Belarus; petrol ve gaz, imalat, telekomünikasyon, savunma tedariki ve yazılım. Stratejik amaç: Rus ekonomik ve askerî kapasitesini zayıflatmak ve istihbarat toplamak. Taktik amaç: kalıcı erişim, veri toplama ve gerektiğinde kesinti. Durum (29.12.2026): AKTİF faaliyet sinyali; Kaspersky 17 Aralık 2026 tarihli Q3 raporunda grubu izlemeye devam ediyor. Son gözlem: 2026 üçüncü çeyrek raporlama dönemi; kesin saldırı günü belirtilmedi. 2026 ilk çeyreğinde 20 kuruluş hedeflendi; Haziran 2025 yazılım geliştiricisi ihlali Kasım 2026'da ayrıntılandırıldı. Head Mare ile teknik örtüşme iş birliği göstergesidir, özdeşlik kanıtı değildir. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Siyasi ve askerî istihbarat",
      "Sabotaj"
    ],
    "targets": [
      "Rusya ve Belarus; petrol ve gaz, imalat, telekomünikasyon, savunma tedariki ve yazılım"
    ],
    "sectors": [],
    "activityStatus": "AKTİF faaliyet sinyali; Kaspersky 17 Aralık 2026 tarihli Q3 raporunda grubu izlemeye devam ediyor",
    "lastObserved": "2026 üçüncü çeyrek raporlama dönemi; kesin saldırı günü belirtilmedi. 2026 ilk çeyreğinde 20 kuruluş hedeflendi; Haziran 2025 yazılım geliştiricisi ihlali Kasım 2026'da ayrıntılandırıldı",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Hedefli kimlik avı, arka kapılar, kalıcılık, veri toplama, tedarik zinciri ihlali"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "ics-cert.kaspersky.com — apt and financial attacks on industrial organizations in q3 2026",
        "url": "https://ics-cert.kaspersky.com/publications/reports/2026/12/17/apt-and-financial-attacks-on-industrial-organizations-in-q3-2026/"
      },
      {
        "title": "ics-cert.kaspersky.com — apt and financial attacks on industrial organizations in q2 2026",
        "url": "https://ics-cert.kaspersky.com/publications/reports/2026/08/03/apt-and-financial-attacks-on-industrial-organizations-in-q2-2026/"
      },
      {
        "title": "ics-cert.kaspersky.com — supply chain attack bo team in a software developers infrastructure",
        "url": "https://ics-cert.kaspersky.com/publications/reports/2026/11/05/supply-chain-attack-bo-team-in-a-software-developers-infrastructure/"
      },
      {
        "title": "therecord.media — ukraine bo team head mare hacktivists team up kaspersky",
        "url": "https://therecord.media/ukraine-bo-team-head-mare-hacktivists-team-up-kaspersky"
      }
    ]
  },
  {
    "id": "ua-cyber-corps",
    "name": "Cyber Corps",
    "aliases": [
      "Кіберкорпус"
    ],
    "countryCode": "UA",
    "category": "Ukrayna yanlısı gönüllü siber oluşum",
    "description": "Kategori: Ukrayna yanlısı gönüllü siber oluşum; HUR tarafından operasyonel olarak tanınmıştır, kuruluş ve komuta ilişkisi kesinleşmemiştir. Faaliyet başlangıcı: 1 Temmuz 2024 kamuya açık ortaya çıkış. Hedefler: Rusya; savunma kurumları, bankalar, internet sağlayıcıları, e-ticaret ve lojistik. Stratejik amaç: Ukrayna savunma faaliyetlerini desteklemek ve Rus ekonomik kapasitesini aksatmak. Taktik amaç: hizmet kesintisi ve hassas bilgi toplama. Durum (29.12.2026): 2026 faaliyet sinyali mevcut. Son belgelenen operasyon: 10–11 Ağustos 2026 Wildberries müşteri hizmetleri ve ödeme altyapısına yönelik saldırı; HUR 15 Ağustos'ta duyurdu, etki kapsamı bağımsız doğrulanmadı. 2026 ilkbaharında IT Army üyelerinin bir kısmının gruba geçtiği raporlandı. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Askerî destek",
      "Siyasi ve ekonomik baskı",
      "İstihbarat toplama"
    ],
    "targets": [
      "Rusya; savunma kurumları, bankalar, internet sağlayıcıları, e-ticaret ve lojistik"
    ],
    "sectors": [],
    "activityStatus": "2026 faaliyet sinyali mevcut",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "10–11 Ağustos 2026 Wildberries müşteri hizmetleri ve ödeme altyapısına yönelik saldırı; HUR 15 Ağustos'ta duyurdu, etki kapsamı bağımsız doğrulanmadı. 2026 ilkbaharında IT Army üyelerinin bir kısmının gruba geçtiği raporlandı",
    "techniques": [
      "DDoS, veri toplama, hizmet kesintisi"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "lawfaremedia.org — the cyber corps  ukraine s least understood cyber actor",
        "url": "https://www.lawfaremedia.org/article/the-cyber-corps--ukraine-s-least-understood-cyber-actor"
      },
      {
        "title": "therecord.media — russia wildberries cyberattack ukraine",
        "url": "https://therecord.media/russia-wildberries-cyberattack-ukraine"
      }
    ]
  },
  {
    "id": "ua-cyber-resistance",
    "name": "Cyber Resistance",
    "aliases": [
      "Kyber Sprotyv",
      "Кібер Спротив"
    ],
    "countryCode": "UA",
    "category": "Ukrayna yanlısı, muhtemelen devlet koordinasyonlu siber grup",
    "description": "Kategori: Ukrayna yanlısı, muhtemelen devlet koordinasyonlu siber grup; ETH Zurich araştırmacıları Ukrayna istihbaratı ve özel operasyon kuvvetleriyle ilişki değerlendiriyor, doğrudan komuta kesinleşmemiştir. Faaliyet başlangıcı: en az Şubat 2023 kamuya açık ortaya çıkış. Hedefler: Rus askerî subayları, yakınları, siyasetçiler ve istihbarat değeri taşıyan kişiler. Stratejik amaç: askerî istihbarat toplamak ve bilgi operasyonlarını desteklemek. Taktik amaç: özel e-posta hesaplarından bilgi elde etmek ve ilgili ağlarla paylaşmak. Durum (29.12.2026): BELİRSİZ; 2025–2026 saldırısı bu taramada doğrulanmadı. Son kaynak: 2024 Lawfare araştırması hedefli hesap ihlallerini belgeliyor; son operasyonun kesin tarihi bu taramada belirlenmedi. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Askerî ve siyasi casusluk",
      "Bilgi operasyonları"
    ],
    "targets": [
      "Rus askerî subayları, yakınları, siyasetçiler ve istihbarat değeri taşıyan kişiler"
    ],
    "sectors": [],
    "activityStatus": "BELİRSİZ; 2025–2026 saldırısı bu taramada doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Hesap ihlali, e-posta verisi toplama, bilgi paylaşımı"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "lawfaremedia.org — kyber sprotyv ukraine s spec ops in cyberspace",
        "url": "https://www.lawfaremedia.org/article/kyber-sprotyv-ukraine-s-spec-ops-in-cyberspace"
      },
      {
        "title": "css.ethz.ch — details.html",
        "url": "https://css.ethz.ch/en/publications/external-publications/details.html?id=%2Fk%2Fy%2Fb%2Fe%2Fkyber_sprotyv_ukraines_spec_ops_in_cyber"
      }
    ]
  },
  {
    "id": "ua-gur-hur-cyber-operations",
    "name": "GUR / HUR Cyber Operations",
    "aliases": [
      "GUR",
      "HUR",
      "DIU"
    ],
    "countryCode": "UA",
    "category": "Ukrayna Savunma Bakanlığı askerî istihbarat kurumu",
    "description": "Kategori: Ukrayna Savunma Bakanlığı askerî istihbarat kurumu; bağımsız APT kümesi değildir. Siber faaliyet başlangıcı: bu taramada kesinleştirilmedi; en az 2024 itibarıyla açık operasyon açıklamaları mevcut. Hedefler: Rusya; askerî sanayi, savunma tedarikçileri, lojistik ve dijital ticaret. Stratejik amaç: askerî karar desteği için bilgi toplamak ve Rus savaş kapasitesini aksatmak. Taktik amaç: teknik belgeleri ele geçirmek ve hedef hizmetlerin kullanılabilirliğini azaltmak. Durum (29.12.2026): 2026 faaliyet sinyali mevcut. Son belgelenen operasyon: 10–11 Ağustos 2026 Wildberries hizmetlerine Cyber Corps tarafından yapılan saldırıyı HUR 15 Ağustos'ta duyurdu; doğrudan icra ve hasar kapsamı bağımsız olarak kesinleştirilmedi. Temmuz 2025 Gaskar operasyonunda HUR, BO Team ve UCA iş birliği bildirildi. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Askerî casusluk",
      "Stratejik istihbarat",
      "Savaş zamanı sabotaj"
    ],
    "targets": [
      "Rusya; askerî sanayi, savunma tedarikçileri, lojistik ve dijital ticaret"
    ],
    "sectors": [],
    "activityStatus": "2026 faaliyet sinyali mevcut",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "10–11 Ağustos 2026 Wildberries hizmetlerine Cyber Corps tarafından yapılan saldırıyı HUR 15 Ağustos'ta duyurdu; doğrudan icra ve hasar kapsamı bağımsız olarak kesinleştirilmedi",
    "techniques": [
      "Veri toplama, veri silme, hizmet kesintisi; ortak operasyonlar"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "lawfaremedia.org — the cyber corps  ukraine s least understood cyber actor",
        "url": "https://www.lawfaremedia.org/article/the-cyber-corps--ukraine-s-least-understood-cyber-actor"
      },
      {
        "title": "therecord.media — russia wildberries cyberattack ukraine",
        "url": "https://therecord.media/russia-wildberries-cyberattack-ukraine"
      },
      {
        "title": "therecord.media — ukraine hackers claim attack russia gaskar group drone maker",
        "url": "https://therecord.media/ukraine-hackers-claim-attack-russia-gaskar-group-drone-maker"
      }
    ]
  },
  {
    "id": "ua-head-mare",
    "name": "Head Mare",
    "aliases": [
      "PhantomCore"
    ],
    "countryCode": "UA",
    "category": "Ukrayna yanlısı hacktivist saldırı kümesi",
    "description": "Kategori: Ukrayna yanlısı hacktivist saldırı kümesi; kesin fiziksel köken ve devlet sponsorluğu bilinmiyor. Faaliyet başlangıcı: 2023. Hedefler: Rusya ve Belarus; kamu, imalat, teknoloji, enerji, ulaştırma ve eğlence. Stratejik amaç: ekonomik ve operasyonel zarar; bazı fidye faaliyetleri finansal motivasyon ihtimalini de destekler. Taktik amaç: ağ erişimi, veri ele geçirme, şifreleme ve iş süreçlerini aksatma. Durum (29.12.2026): 2026 faaliyet sinyali mevcut. Son somut gözlem: 8 Nisan 2026 Rus sanayi kuruluşuna hedefli kimlik avı, F6 bulguları Kaspersky Q2 raporunda aktarıldı. Mayıs 2026 BO Team ile teknik örtüşme raporlandı; ortak komuta kanıtlanmadı. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Siyasi sabotaj",
      "Muhtemel finansal kazanç"
    ],
    "targets": [
      "Rusya ve Belarus; kamu, imalat, teknoloji, enerji, ulaştırma ve eğlence"
    ],
    "sectors": [],
    "activityStatus": "2026 faaliyet sinyali mevcut",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Hedefli kimlik avı, arka kapılar, kimlik bilgisi hırsızlığı, fidye yazılımı"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "securelist.com — 113555",
        "url": "https://securelist.com/head-mare-hacktivists/113555/"
      },
      {
        "title": "ics-cert.kaspersky.com — apt and financial attacks on industrial organizations in q2 2026",
        "url": "https://ics-cert.kaspersky.com/publications/reports/2026/08/03/apt-and-financial-attacks-on-industrial-organizations-in-q2-2026/"
      },
      {
        "title": "therecord.media — ukraine bo team head mare hacktivists team up kaspersky",
        "url": "https://therecord.media/ukraine-bo-team-head-mare-hacktivists-team-up-kaspersky"
      }
    ]
  },
  {
    "id": "ua-it-army-of-ukraine",
    "name": "IT Army of Ukraine",
    "aliases": [
      "IT Army",
      "ITUA"
    ],
    "countryCode": "UA",
    "category": "Devlet girişimiyle kurulan uluslararası gönüllü siber ağ",
    "description": "Kategori: Devlet girişimiyle kurulan uluslararası gönüllü siber ağ; klasik APT değildir. Faaliyet başlangıcı: 26 Şubat 2022. Avustralya Ordu Araştırma Merkezi 2026 raporuna göre bakanlığın rolü operasyon dışı desteğe dönüşmüş, yönetim üyelerde kalmıştır. Hedefler: Rusya; kamu, medya, bankacılık, internet sağlayıcıları, enerji ve lojistik. Stratejik amaç: Rus savaş ekonomisine baskı ve Ukrayna savunmasına destek. Taktik amaç: çevrimiçi hizmetlerin kullanılabilirliğini azaltmak. Durum (29.12.2026): 2026 organizasyonel faaliyet mevcut; güncel saldırı temposu belirsiz. Son somut operasyon örneği: Eylül 2024 Moskova ve St Petersburg internet sağlayıcılarına yönelik kesinti iddiası; HUR ortaklığı grup beyanıdır. Nisan–Mayıs 2026 iç kriz ve Cyber Corps'a üye geçişi raporlandı; bu saldırı tarihi değildir. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Siyasi dayanışma",
      "Askerî destek",
      "Ekonomik baskı"
    ],
    "targets": [
      "Rusya; kamu, medya, bankacılık, internet sağlayıcıları, enerji ve lojistik"
    ],
    "sectors": [],
    "activityStatus": "2026 organizasyonel faaliyet mevcut; güncel saldırı temposu belirsiz",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "DDoS, koordineli hizmet kesintisi"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "csis.org — it army ukraine",
        "url": "https://www.csis.org/blogs/strategic-technologies-blog/it-army-ukraine"
      },
      {
        "title": "researchcentre.army.gov.au — it army ukraine release op 35",
        "url": "https://researchcentre.army.gov.au/library/land-power-forum/it-army-ukraine-release-op-35"
      },
      {
        "title": "lawfaremedia.org — the cyber corps  ukraine s least understood cyber actor",
        "url": "https://www.lawfaremedia.org/article/the-cyber-corps--ukraine-s-least-understood-cyber-actor"
      }
    ]
  },
  {
    "id": "ua-laska",
    "name": "Laska",
    "aliases": [],
    "countryCode": "UA",
    "category": "Ukrayna sivil siber aktivist grubu",
    "description": "Kategori: Ukrayna sivil siber aktivist grubu; HUR ile iş birliği resmen tanınmıştır, askerî birim veya klasik APT olarak sınıflandırılmamalıdır. Faaliyet başlangıcı: HUR beyanına göre 24 Şubat 2022'den itibaren iş birliği. Hedef ülkeler ve sektörler: belirli operasyonlara ilişkin yeterli kamuya açık kanıt bu taramada bulunmadı. Stratejik amaç: Ukrayna ulusal güvenliği ve savunmasına destek. Taktik amaç ve yöntemler: kamuya açık ayrıntı yetersiz. Durum (29.12.2026): BELİRSİZ; 2026 operasyonu doğrulanmadı. Son belgelenen faaliyet göstergesi: 5 Mart 2025 tarihli haberde HUR tarafından Bohdan Khmelnytsky nişanıyla ödüllendirildiği bildirildi; bu bir saldırı tarihi değildir. Son saldırı: bilinmiyor. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Ulusal savunma desteği",
      "Askerî istihbarat desteği"
    ],
    "targets": [],
    "sectors": [
      "belirli operasyonlara ilişkin yeterli kamuya açık kanıt bu taramada bulunmadı"
    ],
    "activityStatus": "BELİRSİZ; 2026 operasyonu doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Operasyonel yöntemler kamuya açık kaynaklarda bu taramada belirlenemedi"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "therecord.media — ukraine intel service honors civilian hackers with military award",
        "url": "https://therecord.media/ukraine-intel-service-honors-civilian-hackers-with-military-award"
      }
    ]
  },
  {
    "id": "ua-twelve",
    "name": "Twelve",
    "aliases": [
      "Shadow",
      "Comet",
      "Darkstar"
    ],
    "countryCode": "UA",
    "category": "Ukrayna yanlısı olduğu değerlendirilen yıkıcı saldırı kümesi",
    "description": "Kategori: Ukrayna yanlısı olduğu değerlendirilen yıkıcı saldırı kümesi; fiziksel köken ve devlet sponsorluğu bilinmiyor. Shadow/Comet/Darkstar Kaspersky tarafından ilişkili adlar olarak ele alınır; kesin özdeşlik değerlendirmesi değildir. Faaliyet başlangıcı: Nisan 2023. Hedefler: Rusya; kamu, imalat ve enerji. Stratejik amaç: ekonomik ve operasyonel zarar; bazı ilişkili faaliyetlerde finansal motivasyon ihtimali mevcut. Taktik amaç: veri ele geçirme, şifreleme ve kurtarmayı zorlaştıracak veri silme. Durum (29.12.2026): BELİRSİZ; 2026 bağımsız saldırısı bu taramada doğrulanmadı. Son somut gözlem: Haziran 2024 sonlarında Kaspersky tarafından Twelve ile ilişkilendirilen saldırı. 2025 araştırmasında Head Mare ile teknik örtüşme bildirildi; 2026 ilişki raporu yeni Twelve saldırısı sayılmaz. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Siyasi sabotaj",
      "Muhtemel finansal motivasyon"
    ],
    "targets": [
      "Rusya; kamu, imalat ve enerji"
    ],
    "sectors": [],
    "activityStatus": "BELİRSİZ; 2026 bağımsız saldırısı bu taramada doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Geçerli hesapların kötüye kullanımı, veri toplama, fidye yazılımı, veri silme"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "securelist.com — 113877",
        "url": "https://securelist.com/twelve-group-unified-kill-chain/113877/"
      },
      {
        "title": "ics-cert.kaspersky.com — apt and financial attackson industrial organizations in q1 2025",
        "url": "https://ics-cert.kaspersky.com/publications/reports/2025/06/19/apt-and-financial-attackson-industrial-organizations-in-q1-2025/"
      },
      {
        "title": "akamai.com — ransomware trends 2025.pdf",
        "url": "https://www.akamai.com/site/en/documents/state-of-the-internet/2025/ransomware-trends-2025.pdf"
      }
    ]
  },
  {
    "id": "ua-ukrainian-cyber-alliance",
    "name": "Ukrainian Cyber Alliance",
    "aliases": [
      "UCA"
    ],
    "countryCode": "UA",
    "category": "Ukrayna yanlısı hacktivist ittifakı",
    "description": "Kategori: Ukrayna yanlısı hacktivist ittifakı; HUR ile ortak operasyon bildirilmiştir, sürekli devlet kontrolü kesin değildir. Faaliyet başlangıcı: 2016; Falcons Flame, Trinity, RUH8 ve Cyber Hunta birleşimi olarak raporlanmıştır. Hedefler: Rusya; savunma sanayii, uydu iletişimi ve kamu kurumları. Stratejik amaç: Ukrayna savunmasına istihbarat sağlamak ve Rus askerî kapasitesini aksatmak. Taktik amaç: teknik veri elde etmek ve hedef sistemleri işlevsiz bırakmak. Durum (29.12.2026): BELİRSİZ; 2026 operasyonu bu taramada doğrulanmadı. Son belgelenen saldırı: Temmuz 2025 Gaskar drone üreticisi operasyonu; BO Team ve HUR ile ortaklık bildirildi, veri kaybının kapsamı bağımsız kesinleşmedi. Ağustos 2025'te 2023 Dozor-Teleport saldırısını üstlendi; bu yeni saldırı değildir. Country alanı araştırma/harita ilişkisini gösterir; kesin fiziksel köken veya devlet sponsorluğu hükmü değildir. Kaynak değerlendirmesi analist onayı bekliyor.",
    "association": "Ukraine — reported association; see profile for attribution caveats.",
    "motivations": [
      "Siyasi ve askerî istihbarat",
      "Sabotaj"
    ],
    "targets": [
      "Rusya; savunma sanayii, uydu iletişimi ve kamu kurumları"
    ],
    "sectors": [],
    "activityStatus": "BELİRSİZ; 2026 operasyonu bu taramada doğrulanmadı",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Temmuz 2025 Gaskar drone üreticisi operasyonu; BO Team ve HUR ile ortaklık bildirildi, veri kaybının kapsamı bağımsız kesinleşmedi",
    "techniques": [
      "Veri toplama, veri sızıntısı, sabotaj"
    ],
    "reviewedOn": "29.12.2026",
    "sources": [
      {
        "title": "therecord.media — ukraine hackers claim attack russia gaskar group drone maker",
        "url": "https://therecord.media/ukraine-hackers-claim-attack-russia-gaskar-group-drone-maker"
      },
      {
        "title": "satellitetoday.com — self attribution in cyberspace the hack on russias dozor teleport satellite network",
        "url": "https://www.satellitetoday.com/cybersecurity/2025/10/06/self-attribution-in-cyberspace-the-hack-on-russias-dozor-teleport-satellite-network/"
      }
    ]
  },
  {
    "id": "xx-killnet",
    "name": "Killnet",
    "aliases": [],
    "countryCode": "XX",
    "category": "Hacktivist / reported cluster",
    "description": "28.12.2026 — YENİDEN YAPILANMIŞ / KANAL FAALİYETİ — ORTA güven. Mayıs 2025'te yeni kimlikle kamuya dönüş raporlandı; 23.12.2026 kanal sinyali izleme sağlayıcısının kaydıdır. Başarılı saldırı veya eski operatörlerin aynılığı teyit edilmedi. Rusya yanlısı; kesin fiziksel köken bilinmiyor. İzleme: bağımsız teyitli olay ve örgüt/marka değişiklikleri.",
    "association": "No country assigned in CİTEM; see profile for reported associations.",
    "motivations": [
      "Rusya yanlısı hacktivizm",
      "Propaganda ve görünürlük"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "YENİDEN YAPILANMIŞ / KANAL FAALİYETİ",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Tarihsel DDoS ve kamuya açık saldırı sahiplenmeleri."
    ],
    "reviewedOn": "28.12.2026",
    "sources": [
      {
        "title": "cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "therecord.media — russian hacker group killnet returns with new identity",
        "url": "https://therecord.media/russian-hacker-group-killnet-returns-with-new-identity"
      },
      {
        "title": "investigation.darkradar.com — killnet",
        "url": "https://investigation.darkradar.com/threat-actors/killnet"
      }
    ]
  },
  {
    "id": "xx-salty-spider",
    "name": "SALTY SPIDER",
    "aliases": [],
    "countryCode": "XX",
    "category": "Cybercrime / reported cluster",
    "description": "28.12.2026 — ALTYAPISI BOZULDU — YÜKSEK güven (operasyon); operatör durumu BELİRSİZ. CrowdStrike 31.08.2026, ABD DOJ 01.09.2026 Sality bozma operasyonunu raporladı. Kalıntı enfeksiyonlar yeniden faaliyete eşit değildir. Rusya bağlantısı CISA bağlamı; fiziksel operatör kökeni doğrulanmadı. İzleme: doğrulanmış yeni ağ veya yeniden komuta etkinliği.",
    "association": "No country assigned in CİTEM; see profile for reported associations.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "ALTYAPISI BOZULDU",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Sality dosya enfeksiyonu ve P2P botnet (tarihsel)."
    ],
    "reviewedOn": "28.12.2026",
    "sources": [
      {
        "title": "cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "crowdstrike.com — inside sality botnet disruption operation",
        "url": "https://www.crowdstrike.com/en-us/blog/inside-sality-botnet-disruption-operation/"
      },
      {
        "title": "justice.gov — sality malware disrupted international cyber takedown",
        "url": "https://www.justice.gov/usao-cdca/pr/sality-malware-disrupted-international-cyber-takedown"
      }
    ]
  },
  {
    "id": "xx-smokey-spider",
    "name": "SMOKEY SPIDER",
    "aliases": [],
    "countryCode": "XX",
    "category": "Cybercrime / reported cluster",
    "description": "28.12.2026 — MALWARE ÖRNEĞİ YENİDEN GÖRÜLDÜ — YÜKSEK güven (SmokeLoader); aktör devamlılığı BELİRSİZ. 2024–2025 Endgame bozma faaliyetlerinden sonra 2025 yeni sürüm, 23.09.2026 örnek analizi raporlandı. Özgün operatörlerin faaliyetini veya canlı kampanyayı kanıtlamaz. CISA Rusya yanlısı bağlamında listeliyor; köken kesin değil. İzleme: yeni doğrulanmış kampanya ve operatör kimliği.",
    "association": "No country assigned in CİTEM; see profile for reported associations.",
    "motivations": [
      "Finansal kazanç"
    ],
    "targets": [],
    "sectors": [],
    "activityStatus": "MALWARE ÖRNEĞİ YENİDEN GÖRÜLDÜ",
    "lastObserved": "Not specified separately in CİTEM",
    "lastOperation": "Not specified separately in CİTEM",
    "techniques": [
      "Tarihsel yükleyici ve botnet ekosistemi."
    ],
    "reviewedOn": "28.12.2026",
    "sources": [
      {
        "title": "cisa.gov — aa22 110a",
        "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-110a"
      },
      {
        "title": "europol.europa.eu — operation endgame follow leads to five detentions and interrogations well server takedowns",
        "url": "https://www.europol.europa.eu/media-press/newsroom/news/operation-endgame-follow-leads-to-five-detentions-and-interrogations-well-server-takedowns"
      },
      {
        "title": "zscaler.com — smokeloader rises ashes",
        "url": "https://www.zscaler.com/blogs/security-research/smokeloader-rises-ashes"
      },
      {
        "title": "sonicwall.com — smokeloader malware a modular threat with advanced evasion and persistence",
        "url": "https://www.sonicwall.com/blog/smokeloader-malware-a-modular-threat-with-advanced-evasion-and-persistence"
      }
    ]
  }
];

export function groupActors(actors: readonly PublicActor[]): Record<string, PublicActor[]> {
  const groups: Record<string, PublicActor[]> = Object.create(null);
  for (const actor of actors) (groups[actor.countryCode] ??= []).push(actor);
  for (const list of Object.values(groups)) list.sort((a,b)=>a.name.localeCompare(b.name));
  return groups;
}

export function isPublicSource(url: string): boolean {
  try {
    const value = new URL(url);
    return value.protocol === "https:" && !value.username && !value.password;
  } catch { return false; }
}

