// Hareket veritabanı. Fotoğraflar: free-exercise-db (Unlicense / kamu malı)
// https://github.com/yuhonas/free-exercise-db — img/ klasöründe, çevrimdışı çalışır.

export const REGIONS = [
  { id: 'gogus', name: 'Göğüs', color: '#ff6a3d' },
  { id: 'sirt', name: 'Sırt', color: '#3da5ff' },
  { id: 'bacak', name: 'Bacak', color: '#8b5cf6' },
  { id: 'omuz', name: 'Omuz', color: '#f5b83d' },
  { id: 'kol', name: 'Kol', color: '#22c55e' },
  { id: 'karin', name: 'Karın', color: '#ec4899' },
  { id: 'tum', name: 'Tüm Vücut', color: '#2ec4b6' },
];

export const EXERCISES = [
 {
  "id": "bench",
  "region": "gogus",
  "name": "Bench Press",
  "type": "weight",
  "img": [
   "img/bench-0.jpg",
   "img/bench-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Sehpaya uzan; gözlerin barın hizasında, ayakların yere tam bassın.",
   "Barı omuz genişliğinden biraz geniş kavra, kürek kemiklerini geriye ve aşağı sıkıştır.",
   "Barı kontrollü şekilde göğsünün orta-alt kısmına indir; dirsekler gövdeye ~45–70° açıda.",
   "Ayaklarla yere itip barı güçlü şekilde yukarı it."
  ],
  "tips": [
   "Kalçanı sehpadan kaldırma.",
   "Ağır setlerde spotter veya güvenlik barı kullan."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/bench-0.mp4",
    "poster": "vid/bench-0.jpg"
   },
   {
    "src": "vid/bench-1.mp4",
    "poster": "vid/bench-1.jpg"
   },
   {
    "src": "vid/bench-2.mp4",
    "poster": "vid/bench-2.jpg"
   }
  ],
  "sub": "orta",
  "equip": "barbell",
  "alt": "Düz sehpada halter göğüs presi",
  "aka": [
   "göğüs pres",
   "bench",
   "düz bench",
   "barbell bench press"
  ]
 },
 {
  "id": "incline-bench",
  "region": "gogus",
  "name": "Incline Bench Press",
  "type": "weight",
  "img": [
   "img/incline-bench-0.jpg",
   "img/incline-bench-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Sehpayı 30–45° eğime ayarla, sırtını ve kalçanı sehpaya yasla.",
   "Barı omuz genişliğinden biraz geniş kavra ve raftan al.",
   "Barı köprücük kemiğinin biraz altına kontrollü indir.",
   "Barı yukarı ve hafifçe geriye doğru it."
  ],
  "tips": [
   "Eğimi 45°'den fazla yaparsan yük omuza kayar."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/incline-bench-0.mp4",
    "poster": "vid/incline-bench-0.jpg"
   }
  ],
  "sub": "ust",
  "equip": "barbell",
  "alt": "Eğimli sehpada halter göğüs presi",
  "aka": [
   "incline",
   "üst göğüs pres"
  ]
 },
 {
  "id": "incline-db",
  "region": "gogus",
  "name": "Incline Dumbbell Press",
  "type": "weight",
  "img": [
   "img/incline-db-0.jpg",
   "img/incline-db-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Sehpayı 30–45° eğime ayarla ve dambılları dizlerinin üzerinde tutarak otur.",
   "Geriye yaslanırken dambılları omuz hizasına getir.",
   "Dambılları yukarı ve hafifçe içe doğru it.",
   "Kontrollü şekilde göğüs hizasına geri indir."
  ],
  "tips": [
   "İnişi 2–3 saniyede yap."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/incline-db-0.mp4",
    "poster": "vid/incline-db-0.jpg"
   }
  ],
  "sub": "ust",
  "equip": "dumbbell",
  "alt": "Eğimli sehpada dambıl göğüs presi",
  "aka": [
   "incline dumbbell",
   "üst göğüs dambıl"
  ]
 },
 {
  "id": "db-bench",
  "region": "gogus",
  "name": "Dumbbell Bench Press",
  "type": "weight",
  "img": [
   "img/db-bench-0.jpg",
   "img/db-bench-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Düz sehpaya uzan, dambılları göğüs hizasında tut.",
   "Dambılları göğsünün üzerine doğru yukarı it.",
   "Göğüste gerilme hissedene kadar kontrollü indir."
  ],
  "tips": [
   "Barbell'e göre daha geniş hareket açıklığı sağlar."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/db-bench-0.mp4",
    "poster": "vid/db-bench-0.jpg"
   },
   {
    "src": "vid/db-bench-1.mp4",
    "poster": "vid/db-bench-1.jpg"
   },
   {
    "src": "vid/db-bench-2.mp4",
    "poster": "vid/db-bench-2.jpg"
   }
  ],
  "sub": "orta",
  "equip": "dumbbell",
  "alt": "Düz sehpada dambıl göğüs presi",
  "aka": [
   "dumbbell press",
   "dambıl pres"
  ]
 },
 {
  "id": "dips",
  "region": "gogus",
  "name": "Dips (Paralel Bar)",
  "type": "bodyweight",
  "img": [
   "img/dips-0.jpg",
   "img/dips-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "intermediate",
  "steps": [
   "Paralel barlarda kollarını kilitleyerek yüksel.",
   "Gövdeni hafifçe öne eğ; dirsekleri bükerek omuzlar dirsek hizasına gelene kadar in.",
   "Avuçlarından iterek başlangıca çık."
  ],
  "tips": [
   "Omuz ağrısı hissedersen derinliği azalt.",
   "Gövde dik olursa triceps, eğik olursa göğüs çalışır."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/dips-0.mp4",
    "poster": "vid/dips-0.jpg"
   },
   {
    "src": "vid/dips-1.mp4",
    "poster": "vid/dips-1.jpg"
   },
   {
    "src": "vid/dips-2.mp4",
    "poster": "vid/dips-2.jpg"
   }
  ],
  "sub": "alt",
  "equip": "body",
  "alt": "Chest dips",
  "aka": [
   "paralel",
   "dips",
   "göğüs dips"
  ]
 },
 {
  "id": "db-fly",
  "region": "gogus",
  "name": "Dumbbell Fly",
  "type": "weight",
  "img": [
   "img/db-fly-0.jpg",
   "img/db-fly-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sehpaya uzan, dambılları avuçlar birbirine bakacak şekilde göğsünün üstünde tut.",
   "Dirsekler hafif bükülü ve sabitken kolları yay çizerek yanlara aç.",
   "Göğüste gerilme hissedince aynı yaydan yukarı getir."
  ],
  "tips": [
   "Ağırlığı hafif tut, omzu zorlayan derinliğe inme."
  ],
  "met": 4.0,
  "sub": "orta",
  "equip": "dumbbell",
  "alt": "Dambılla göğüs açma",
  "aka": [
   "fly",
   "flye",
   "açış"
  ]
 },
 {
  "id": "pushup",
  "region": "gogus",
  "name": "Şınav",
  "type": "bodyweight",
  "img": [
   "img/pushup-0.jpg",
   "img/pushup-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Eller omuz genişliğinden biraz açık, vücut başından topuğuna düz bir çizgi.",
   "Karnını ve kalçanı sık; dirsekleri ~45° açıyla bükerek göğsünü yere yaklaştır.",
   "Göğüs yere birkaç cm kalınca avuçlarınla yeri iterek yukarı çık."
  ],
  "tips": [
   "Kalçanın düşmesine izin verme.",
   "Zorlanırsan dizler yerde yap."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "body",
  "alt": "Push-up",
  "aka": [
   "şınav",
   "push up",
   "pushup"
  ]
 },
 {
  "id": "cable-crossover",
  "region": "gogus",
  "name": "Cable Crossover",
  "type": "weight",
  "img": [
   "img/cable-crossover-0.jpg",
   "img/cable-crossover-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Makaraları yükseğe ayarla, tutamakları al ve bir adım öne çık.",
   "Gövdeyi hafifçe öne eğ, dirsekler hafif bükülü.",
   "Kolları yay çizerek önde, bel hizasında birleştir.",
   "Göğüste gerilme hissedene kadar kontrollü aç."
  ],
  "tips": [
   "Hareketi kollarla değil göğüsle yaptığını hisset."
  ],
  "met": 4.0,
  "sub": "orta",
  "equip": "cable",
  "alt": "Kabloda göğüs çaprazı",
  "aka": [
   "crossover",
   "kablo fly"
  ]
 },
 {
  "id": "pec-deck",
  "region": "gogus",
  "name": "Pec Deck (Makine Fly)",
  "type": "weight",
  "img": [
   "img/pec-deck-0.jpg",
   "img/pec-deck-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Koltuğu, kolların yere paralel olacak şekilde ayarla.",
   "Ön kollarını pedlere yasla, sırtını dayama pedine yapıştır.",
   "Pedleri önde birleştirene kadar kolları kapat, 1 sn sık.",
   "Kontrollü şekilde geri aç."
  ],
  "tips": [
   "Omuzlarını kulaklarına doğru kaldırma."
  ],
  "met": 4.0,
  "sub": "orta",
  "equip": "machine",
  "alt": "Butterfly",
  "aka": [
   "kelebek",
   "butterfly",
   "makine fly"
  ]
 },
 {
  "id": "chest-press",
  "region": "gogus",
  "name": "Chest Press (Makine)",
  "type": "weight",
  "img": [
   "img/chest-press-0.jpg",
   "img/chest-press-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğu, tutamaklar göğüs ortası hizasında olacak şekilde ayarla.",
   "Sırtını pede yasla ve tutamakları kavra.",
   "Kolları öne doğru itip neredeyse düzleştir.",
   "Kontrollü şekilde geri gel."
  ],
  "tips": [
   "Yeni başlayanlar için bench press'e güvenli bir alternatif."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "machine",
  "alt": "Makinede göğüs presi",
  "aka": [
   "makine pres",
   "chest press"
  ]
 },
 {
  "id": "pullover",
  "region": "gogus",
  "name": "Dumbbell Pullover",
  "type": "weight",
  "img": [
   "img/pullover-0.jpg",
   "img/pullover-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Latissimus",
   "Omuz",
   "Triceps"
  ],
  "level": "intermediate",
  "steps": [
   "Sehpaya uzan, tek dambılı iki elle göğsünün üzerinde tut.",
   "Dirsekler hafif bükülü, dambılı yay çizerek başının arkasına indir.",
   "Göğüs ve sırtta gerilme hissedince aynı yaydan geri getir."
  ],
  "tips": [
   "Belini aşırı kavislendirme."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "dumbbell",
  "alt": "Dambıl pullover",
  "aka": [
   "pullover",
   "baş üstü dambıl"
  ]
 },
 {
  "id": "decline-bench",
  "region": "gogus",
  "name": "Decline Bench Press",
  "type": "weight",
  "img": [
   "img/decline-bench-0.jpg",
   "img/decline-bench-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Başın aşağıda olacak şekilde decline sehpaya uzan, ayaklarını sabitle.",
   "Barı omuz genişliğinden biraz geniş kavra ve alt göğsüne kontrollü indir.",
   "Barı güçlü şekilde yukarı it."
  ],
  "tips": [
   "Alt göğsü hedefler; bar yolunu dik tut."
  ],
  "met": 6.0,
  "sub": "alt",
  "equip": "barbell",
  "alt": "Aşağı eğimli halter presi",
  "aka": [
   "decline",
   "alt göğüs pres"
  ]
 },
 {
  "id": "incline-fly",
  "region": "gogus",
  "name": "Incline Dumbbell Fly",
  "type": "weight",
  "img": [
   "img/incline-fly-0.jpg",
   "img/incline-fly-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Eğimli sehpaya uzan, dambılları göğsünün üstünde avuçlar karşılıklı tut.",
   "Dirsekler hafif bükülü, kolları yay çizerek yanlara aç.",
   "Üst göğüste gerilme hissedince aynı yaydan geri getir."
  ],
  "tips": [
   "Hafif ağırlıkla, kontrollü çalış."
  ],
  "met": 6.0,
  "sub": "ust",
  "equip": "dumbbell",
  "alt": "Eğimli sehpada dambıl açma",
  "aka": [
   "incline fly"
  ]
 },
 {
  "id": "machine-bench",
  "region": "gogus",
  "name": "Makine Bench Press",
  "type": "weight",
  "img": [
   "img/machine-bench-0.jpg",
   "img/machine-bench-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Sehpaya uzan, tutamaklar göğüs hizasında olsun.",
   "Tutamakları kolların neredeyse düzleşene kadar it.",
   "Kontrollü şekilde geri gel."
  ],
  "tips": [
   "Serbest ağırlığa geçmeden önce güvenli bir seçenek."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "machine",
  "alt": "Machine chest press",
  "aka": [
   "makine bench"
  ]
 },
 {
  "id": "low-cable-crossover",
  "region": "gogus",
  "name": "Alt Makara Crossover",
  "type": "weight",
  "img": [
   "img/low-cable-crossover-0.jpg",
   "img/low-cable-crossover-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Makaraları en alta ayarla, tutamakları al ve ortada dur.",
   "Kolları aşağıdan yukarı yay çizerek göğüs hizasında birleştir.",
   "Yavaşça başlangıca dön."
  ],
  "tips": [
   "Üst göğüs ve iç göğüs için etkilidir."
  ],
  "met": 4.0,
  "sub": "ust",
  "equip": "cable",
  "alt": "Low-to-high cable fly",
  "aka": [
   "alt makara",
   "üst göğüs kablo"
  ]
 },
 {
  "id": "incline-pushup",
  "region": "gogus",
  "name": "Eğimli Şınav (Eller Yüksekte)",
  "type": "bodyweight",
  "img": [
   "img/incline-pushup-0.jpg",
   "img/incline-pushup-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Ellerini sehpa veya yükseltiye koy, vücudun düz bir çizgi olsun.",
   "Göğsünü sehpaya doğru indir.",
   "Avuçlarından iterek yukarı çık."
  ],
  "tips": [
   "Normal şınava hazırlık için idealdir."
  ],
  "met": 6.0,
  "sub": "alt",
  "equip": "body",
  "alt": "Incline push-up",
  "aka": [
   "kolay şınav",
   "yüksek şınav"
  ]
 },
 {
  "id": "decline-pushup",
  "region": "gogus",
  "name": "Ayaklar Yüksekte Şınav",
  "type": "bodyweight",
  "img": [
   "img/decline-pushup-0.jpg",
   "img/decline-pushup-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Ayaklarını sehpaya koy, ellerin omuz genişliğinde yerde.",
   "Göğsünü yere doğru indir.",
   "Yeri iterek yukarı çık."
  ],
  "tips": [
   "Üst göğüs ve omuzları daha çok çalıştırır."
  ],
  "met": 6.0,
  "sub": "ust",
  "equip": "body",
  "alt": "Decline push-up",
  "aka": [
   "ayak yüksek şınav",
   "zor şınav"
  ]
 },
 {
  "id": "wide-pushup",
  "region": "gogus",
  "name": "Geniş Şınav",
  "type": "bodyweight",
  "img": [
   "img/wide-pushup-0.jpg",
   "img/wide-pushup-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Karın",
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Elleri omuz genişliğinden belirgin şekilde geniş koy.",
   "Göğsünü yere yaklaştır, dirsekler yana açılır.",
   "Yeri iterek yukarı çık."
  ],
  "tips": [
   "Omuz ağrısı olursa eli biraz daralt."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "body",
  "alt": "Wide push-up",
  "aka": [
   "geniş tutuş şınav"
  ]
 },
 {
  "id": "decline-db-press",
  "region": "gogus",
  "name": "Decline Dumbbell Press",
  "type": "weight",
  "img": [
   "img/decline-db-press-0.jpg",
   "img/decline-db-press-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Triceps",
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "Aşağı eğimli sehpaya uzan, ayaklarını pedlere sabitle; dambıllar göğüs hizasında.",
   "Dambılları göğsünün alt kısmının üstüne doğru yukarı it.",
   "Kontrollü şekilde göğüs hizasına indir."
  ],
  "tips": [
   "Alt göğsü hedefler.",
   "Dambılları birine verip almak için yardım iste ya da dizlerinle başlat."
  ],
  "met": 6.0,
  "sub": "alt",
  "equip": "dumbbell",
  "alt": "Aşağı eğimli dambıl presi",
  "aka": [
   "decline dumbbell"
  ]
 },
 {
  "id": "decline-fly",
  "region": "gogus",
  "name": "Decline Dumbbell Fly",
  "type": "weight",
  "img": [
   "img/decline-fly-0.jpg",
   "img/decline-fly-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "Aşağı eğimli sehpaya uzan, dambılları göğsünün üstünde birleştir.",
   "Dirsekler hafif bükük, kollarını yanlara doğru göğsün gerildiğini hissedene kadar aç.",
   "Göğsünü sıkarak dambılları tekrar birleştir."
  ],
  "tips": [
   "Ağırlığı abartma; omuzu korumak için hareket açıklığını kontrol et.",
   "Hareket boyunca dirsek açısı aynı kalsın."
  ],
  "met": 5.0,
  "sub": "alt",
  "equip": "dumbbell",
  "alt": "Aşağı eğimli dambıl açma",
  "aka": [
   "decline fly"
  ]
 },
 {
  "id": "pullup",
  "region": "sirt",
  "name": "Barfiks",
  "type": "bodyweight",
  "img": [
   "img/pullup-0.jpg",
   "img/pullup-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "Barı omuz genişliğinden biraz geniş, avuç içleri öne bakacak şekilde tut.",
   "Tam sarkık pozisyondan başla; omuzlarını aşağı ve geriye çek.",
   "Dirsekleri aşağı ve yanlara sürerek çeneni barın üstüne çıkar.",
   "Kontrollü şekilde tamamen aşağı in."
  ],
  "tips": [
   "Sallanma.",
   "Yapamıyorsan lastik bant veya negatif tekrarla başla."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/pullup-0.mp4",
    "poster": "vid/pullup-0.jpg"
   }
  ],
  "sub": "kanat",
  "equip": "body",
  "alt": "Pull-up",
  "aka": [
   "barfiks",
   "pull up",
   "pullup",
   "çekme"
  ]
 },
 {
  "id": "seated-row",
  "region": "sirt",
  "name": "Seated Cable Row",
  "type": "weight",
  "img": [
   "img/seated-row-0.jpg",
   "img/seated-row-1.jpg"
  ],
  "primary": [
   "Orta sırt"
  ],
  "secondary": [
   "Biceps",
   "Latissimus",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Ayaklarını platforma koy, dizler hafif bükülü, tutamağı kavra.",
   "Gövde dik, göğüs önde; dirsekleri geriye çekerek tutamağı karnına getir.",
   "Kürek kemiklerini sık, kontrollü şekilde kolları uzat."
  ],
  "tips": [
   "Gövdeyle öne-arkaya sallanma."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/seated-row-0.mp4",
    "poster": "vid/seated-row-0.jpg"
   }
  ],
  "sub": "orta",
  "equip": "cable",
  "alt": "Oturarak kablo çekiş",
  "aka": [
   "kürek",
   "row",
   "cable row",
   "oturarak çekiş"
  ]
 },
 {
  "id": "shrug",
  "region": "sirt",
  "name": "Dumbbell Shrug",
  "type": "weight",
  "img": [
   "img/shrug-0.jpg",
   "img/shrug-1.jpg"
  ],
  "primary": [
   "Trapez"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Dambılları yanlarda tut, kollar düz.",
   "Omuzlarını kulaklarına doğru olabildiğince yukarı kaldır.",
   "Tepede 1 sn sık, yavaşça indir."
  ],
  "tips": [
   "Omuzları döndürme; yalnızca yukarı-aşağı."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/shrug-0.mp4",
    "poster": "vid/shrug-0.jpg"
   }
  ],
  "sub": "trapez",
  "equip": "dumbbell",
  "alt": "Dambıl omuz silkme",
  "aka": [
   "shrug",
   "trapez",
   "omuz silkme"
  ]
 },
 {
  "id": "barbell-shrug",
  "region": "sirt",
  "name": "Barbell Shrug",
  "type": "weight",
  "img": [
   "img/barbell-shrug-0.jpg",
   "img/barbell-shrug-1.jpg"
  ],
  "primary": [
   "Trapez"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Barı uyluklarının önünde, omuz genişliğinde tut.",
   "Omuzlarını kulaklarına doğru kaldır.",
   "Tepede sık, yavaşça indir."
  ],
  "tips": [
   "Kolları bükme."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/barbell-shrug-0.mp4",
    "poster": "vid/barbell-shrug-0.jpg"
   }
  ],
  "sub": "trapez",
  "equip": "barbell",
  "alt": "Halter omuz silkme",
  "aka": [
   "shrug",
   "trapez"
  ]
 },
 {
  "id": "one-arm-cable-row",
  "region": "sirt",
  "name": "Tek Kol Kablo Row",
  "type": "weight",
  "img": [
   "vid/one-arm-cable-row-0.jpg",
   "vid/one-arm-cable-row-0.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Orta sırt",
   "Biceps"
  ],
  "level": null,
  "steps": [
   "Makaranın karşısında dur, tutamağı tek elle kavra.",
   "Dirseği gövdeye yakın geriye çekerek tutamağı beline getir.",
   "Kolu kontrollü uzat, seti bitirince kol değiştir."
  ],
  "tips": [
   "Gövdeyi döndürerek çekme."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/one-arm-cable-row-0.mp4",
    "poster": "vid/one-arm-cable-row-0.jpg"
   }
  ],
  "sub": "kanat",
  "equip": "cable",
  "alt": "Tek kol kablo kürek",
  "aka": [
   "one arm row",
   "kablo row"
  ]
 },
 {
  "id": "assisted-pullup",
  "region": "sirt",
  "name": "Makine Destekli Barfiks",
  "type": "weight",
  "img": [
   "vid/assisted-pullup-0.jpg",
   "vid/assisted-pullup-0.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt"
  ],
  "level": null,
  "steps": [
   "Dizlerini (veya ayaklarını) destek pedine koy, barı tut.",
   "Çeneni barın üstüne çıkana kadar kendini çek.",
   "Kontrollü şekilde in."
  ],
  "tips": [
   "Ağırlık arttıkça destek artar; zamanla azalt."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/assisted-pullup-0.mp4",
    "poster": "vid/assisted-pullup-0.jpg"
   }
  ],
  "sub": "kanat",
  "equip": "machine",
  "alt": "Assisted pull-up",
  "aka": [
   "destekli barfiks",
   "makine barfiks"
  ]
 },
 {
  "id": "chinup",
  "region": "sirt",
  "name": "Chin-up (Ters Barfiks)",
  "type": "bodyweight",
  "img": [
   "img/chinup-0.jpg",
   "img/chinup-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Ön kol",
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "Barı omuz genişliğinde, avuç içleri sana bakacak şekilde tut.",
   "Dirsekleri gövdenin önünden aşağı çekerek göğsünü bara yaklaştır.",
   "Çene barı geçince kontrollü aşağı in."
  ],
  "tips": [
   "Barfikse göre biceps daha çok çalışır, genelde daha kolaydır."
  ],
  "met": 6.0,
  "sub": "kanat",
  "equip": "body",
  "alt": "Chin-up",
  "aka": [
   "ters tutuş barfiks",
   "chin up"
  ]
 },
 {
  "id": "lat-pulldown",
  "region": "sirt",
  "name": "Lat Pulldown",
  "type": "weight",
  "img": [
   "img/lat-pulldown-0.jpg",
   "img/lat-pulldown-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Dizlerini pedin altına sabitle, barı geniş kavrayışla tut.",
   "Göğsünü dik tut, hafifçe geriye yaslan.",
   "Dirsekleri aşağı çekerek barı üst göğsüne indir; kürek kemiklerini sık.",
   "Kolları kontrollü şekilde tamamen uzat."
  ],
  "tips": [
   "Barı ensenin arkasına çekme."
  ],
  "met": 6.0,
  "sub": "kanat",
  "equip": "cable",
  "alt": "Makinede önden çekiş",
  "aka": [
   "lat çekiş",
   "kanat çekiş",
   "pulldown",
   "lat"
  ]
 },
 {
  "id": "bb-row",
  "region": "sirt",
  "name": "Barbell Row",
  "type": "weight",
  "img": [
   "img/bb-row-0.jpg",
   "img/bb-row-1.jpg"
  ],
  "primary": [
   "Orta sırt"
  ],
  "secondary": [
   "Biceps",
   "Latissimus",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Ayaklar kalça genişliğinde, dizler hafif bükülü; gövdeyi kalçadan ~45–60° öne eğ.",
   "Barı omuz genişliğinde kavra, sırtını düz tut.",
   "Dirsekleri geriye çekerek barı göbek hizasına getir, kürek kemiklerini sık.",
   "Barı kontrollü şekilde indir."
  ],
  "tips": [
   "Belini yuvarlama; gövde açısını sabit tut."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "barbell",
  "alt": "Halterle eğilerek kürek",
  "aka": [
   "barbell row",
   "bent over row",
   "kürek"
  ]
 },
 {
  "id": "db-row",
  "region": "sirt",
  "name": "Tek Kol Dumbbell Row",
  "type": "weight",
  "img": [
   "img/db-row-0.jpg",
   "img/db-row-1.jpg"
  ],
  "primary": [
   "Orta sırt"
  ],
  "secondary": [
   "Biceps",
   "Latissimus",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Sol diz ve sol eli sehpaya koy, sırtını yere paralel ve düz tut.",
   "Sağ elde dambıl kol düz şekilde sarksın.",
   "Dirseği gövdeye yakın geriye çekerek dambılı kalçana doğru getir.",
   "Kontrollü indir. Seti bitirince taraf değiştir."
  ],
  "tips": [
   "Gövdeyi döndürerek çekme."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "dumbbell",
  "alt": "One-arm dumbbell row",
  "aka": [
   "tek kol kürek",
   "dambıl row"
  ]
 },
 {
  "id": "straight-arm-pd",
  "region": "sirt",
  "name": "Straight-Arm Pulldown",
  "type": "weight",
  "img": [
   "img/straight-arm-pd-0.jpg",
   "img/straight-arm-pd-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makarayı yükseğe ayarla, düz barı omuz genişliğinde tut ve bir adım geri çekil.",
   "Kalçadan hafifçe öne eğil, kollar neredeyse düz.",
   "Kolları bükmeden barı uyluklarına doğru bastır.",
   "Kontrollü şekilde yukarı bırak."
  ],
  "tips": [
   "Dirsek açısını hareket boyunca sabit tut."
  ],
  "met": 4.0,
  "sub": "kanat",
  "equip": "cable",
  "alt": "Düz kol kablo çekiş",
  "aka": [
   "straight arm pulldown",
   "pullover kablo"
  ]
 },
 {
  "id": "deadlift",
  "region": "sirt",
  "name": "Deadlift",
  "type": "weight",
  "img": [
   "img/deadlift-0.jpg",
   "img/deadlift-1.jpg"
  ],
  "primary": [
   "Bel"
  ],
  "secondary": [
   "Baldır",
   "Ön kol",
   "Kalça",
   "Arka bacak",
   "Latissimus",
   "Orta sırt",
   "Ön bacak",
   "Trapez"
  ],
  "level": "intermediate",
  "steps": [
   "Bar ayak ortasının üstünde olacak şekilde dur, ayaklar kalça genişliğinde.",
   "Kalçadan eğilip barı kavra; kaval kemikleri bara değsin, sırt düz.",
   "Göğsü kaldır, nefesi tut ve yeri iterek barı bacaklarına yakın kaldır.",
   "Kalça ve dizleri birlikte kilitle; aynı yoldan kontrollü indir."
  ],
  "tips": [
   "Belini asla yuvarlama.",
   "Bar vücuda yakın kalmalı."
  ],
  "met": 6.0,
  "sub": "bel",
  "equip": "barbell",
  "alt": "Yerden kaldırma",
  "aka": [
   "deadlift",
   "ölü kaldırış"
  ]
 },
 {
  "id": "close-grip-pulldown",
  "region": "sirt",
  "name": "Dar Tutuş Lat Pulldown",
  "type": "weight",
  "img": [
   "img/close-grip-pulldown-0.jpg",
   "img/close-grip-pulldown-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Barı omuz genişliğinde, avuçlar öne bakacak şekilde tut.",
   "Göğsünü dik tutarak barı üst göğsüne çek.",
   "Kolları kontrollü şekilde uzat."
  ],
  "tips": [
   "Dirsekleri aşağı ve geriye sür."
  ],
  "met": 6.0,
  "sub": "kanat",
  "equip": "cable",
  "alt": "Close-grip lat pulldown",
  "aka": [
   "dar tutuş çekiş"
  ]
 },
 {
  "id": "vbar-pulldown",
  "region": "sirt",
  "name": "V-Bar Pulldown",
  "type": "weight",
  "img": [
   "img/vbar-pulldown-0.jpg",
   "img/vbar-pulldown-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt",
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "V tutamağı avuçlar karşılıklı tut ve otur.",
   "Hafifçe geriye yaslanarak tutamağı göğsüne çek.",
   "Kürek kemiklerini sıkıp yavaşça bırak."
  ],
  "tips": [
   "Gövdeyle sallanma."
  ],
  "met": 6.0,
  "sub": "kanat",
  "equip": "cable",
  "alt": "V tutacakla önden çekiş",
  "aka": [
   "v bar",
   "v-bar"
  ]
 },
 {
  "id": "tbar-row",
  "region": "sirt",
  "name": "T-Bar Row",
  "type": "weight",
  "img": [
   "img/tbar-row-0.jpg",
   "img/tbar-row-1.jpg"
  ],
  "primary": [
   "Orta sırt"
  ],
  "secondary": [
   "Biceps",
   "Latissimus"
  ],
  "level": "beginner",
  "steps": [
   "Barın üstünde dur, dizler hafif bükülü, gövde öne eğik.",
   "Tutamağı göğsüne doğru çek, kürek kemiklerini sık.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Sırtını düz tut."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "barbell",
  "alt": "T-bar kürek",
  "aka": [
   "t bar",
   "landmine row"
  ]
 },
 {
  "id": "inverted-row",
  "region": "sirt",
  "name": "Ters Row (Inverted Row)",
  "type": "bodyweight",
  "img": [
   "img/inverted-row-0.jpg",
   "img/inverted-row-1.jpg"
  ],
  "primary": [
   "Orta sırt"
  ],
  "secondary": [
   "Latissimus"
  ],
  "level": "beginner",
  "steps": [
   "Bel hizasındaki barın altına uzan, barı tut.",
   "Vücut düz, göğsünü bara doğru çek.",
   "Yavaşça in."
  ],
  "tips": [
   "Ayakları yükseltirsen zorlaşır."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "body",
  "alt": "Inverted row",
  "aka": [
   "ters kürek",
   "australian pull-up"
  ]
 },
 {
  "id": "db-bent-row",
  "region": "sirt",
  "name": "Dumbbell Bent-Over Row",
  "type": "weight",
  "img": [
   "img/db-bent-row-0.jpg",
   "img/db-bent-row-1.jpg"
  ],
  "primary": [
   "Orta sırt"
  ],
  "secondary": [
   "Biceps",
   "Latissimus",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları tut, dizler hafif bükülü, gövdeyi öne eğ.",
   "Dambılları beline doğru çek.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Belini yuvarlama."
  ],
  "met": 6.0,
  "sub": "orta",
  "equip": "dumbbell",
  "alt": "Dambılla eğilerek kürek",
  "aka": [
   "dumbbell row",
   "bent over"
  ]
 },
 {
  "id": "good-morning",
  "region": "sirt",
  "name": "Good Morning",
  "type": "weight",
  "img": [
   "img/good-morning-0.jpg",
   "img/good-morning-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Karın",
   "Kalça",
   "Bel"
  ],
  "level": "intermediate",
  "steps": [
   "Barı sırtına al, dizler hafif bükülü.",
   "Kalçanı geriye iterek gövdeyi yere paralele yakın eğ.",
   "Kalçayı öne sürerek dik konuma dön."
  ],
  "tips": [
   "Hafif ağırlıkla başla, sırt düz kalsın."
  ],
  "met": 6.0,
  "sub": "bel",
  "equip": "barbell",
  "alt": "Halterle öne eğilme",
  "aka": [
   "good morning",
   "bel"
  ]
 },
 {
  "id": "rack-pull",
  "region": "sirt",
  "name": "Rack Pull",
  "type": "weight",
  "img": [
   "img/rack-pull-0.jpg",
   "img/rack-pull-1.jpg"
  ],
  "primary": [
   "Bel"
  ],
  "secondary": [
   "Ön kol",
   "Kalça",
   "Arka bacak",
   "Trapez"
  ],
  "level": "intermediate",
  "steps": [
   "Barı rack'te diz hizasının biraz altına yerleştir.",
   "Barı kavra, sırt düz, kalçayı ileri sürerek kaldır.",
   "Kontrollü şekilde pimlere indir."
  ],
  "tips": [
   "Deadlift'in üst kısmını güçlendirir."
  ],
  "met": 6.0,
  "sub": "bel",
  "equip": "barbell",
  "alt": "Kısmi deadlift",
  "aka": [
   "rack pull",
   "yarım deadlift"
  ]
 },
 {
  "id": "hyperextension",
  "region": "sirt",
  "name": "Hiperekstansiyon (Bel)",
  "type": "bodyweight",
  "img": [
   "img/hyperextension-0.jpg",
   "img/hyperextension-1.jpg"
  ],
  "primary": [
   "Bel"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Hiperekstansiyon sehpasına yüzüstü yerleş, bacaklarını sabitle.",
   "Gövdeni kalçadan aşağı indir.",
   "Gövde bacaklarla aynı hizaya gelene kadar kalk."
  ],
  "tips": [
   "Tepede belini aşırı bükme."
  ],
  "met": 4.0,
  "sub": "bel",
  "equip": "body",
  "alt": "Back extension",
  "aka": [
   "hiperekstansiyon",
   "bel",
   "superman",
   "back extension"
  ]
 },
 {
  "id": "cable-shrug",
  "region": "sirt",
  "name": "Kablo Shrug",
  "type": "weight",
  "img": [
   "img/cable-shrug-0.jpg",
   "img/cable-shrug-1.jpg"
  ],
  "primary": [
   "Trapez"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Alt makaraya düz bar tak, barı avuçlar aşağı bakacak şekilde omuz genişliğinde tut.",
   "Kollar düz, omuzlarını kulaklarına doğru dik yukarı kaldır.",
   "Tepede 1 sn sık, yavaşça indir."
  ],
  "tips": [
   "Omuzları döndürme; sadece yukarı-aşağı.",
   "Kablo, hareket boyunca sabit gerilim sağlar."
  ],
  "met": 3.5,
  "sub": "trapez",
  "equip": "cable",
  "alt": "Cable shrug",
  "aka": [
   "kablo omuz silkme"
  ]
 },
 {
  "id": "machine-shrug",
  "region": "sirt",
  "name": "Makine Shrug",
  "type": "weight",
  "img": [
   "img/machine-shrug-0.jpg",
   "img/machine-shrug-1.jpg"
  ],
  "primary": [
   "Trapez"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Omuzlarını makinenin pedlerinin altına yerleştir, kollar yanlarda serbest.",
   "Omuzlarını olabildiğince yukarı kaldır.",
   "Tepede kısa bekle, kontrollü şekilde indir."
  ],
  "tips": [
   "Boynu öne uzatma, baş dik kalsın.",
   "Ağır yüklemeye uygun, sırtı yormadan trapezi çalıştırır."
  ],
  "met": 3.5,
  "sub": "trapez",
  "equip": "machine",
  "alt": "Machine shrug",
  "aka": [
   "makine omuz silkme"
  ]
 },
 {
  "id": "front-squat",
  "region": "bacak",
  "name": "Front Squat",
  "type": "weight",
  "img": [
   "img/front-squat-0.jpg",
   "img/front-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak"
  ],
  "level": "expert",
  "steps": [
   "Barı omuzların önüne, köprücük kemiğinin üstüne yerleştir; dirsekler yukarıda.",
   "Gövdeyi dik tutarak çömel.",
   "Uyluklar paralelin altına inince topuklardan iterek kalk."
  ],
  "tips": [
   "Dirsekler düşerse bar öne kayar — dirsekleri yüksek tut."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/front-squat-0.mp4",
    "poster": "vid/front-squat-0.jpg"
   },
   {
    "src": "vid/front-squat-1.mp4",
    "poster": "vid/front-squat-1.jpg"
   },
   {
    "src": "vid/front-squat-2.mp4",
    "poster": "vid/front-squat-2.jpg"
   }
  ],
  "sub": "on",
  "equip": "barbell",
  "alt": "Önde halterle çömelme",
  "aka": [
   "front squat",
   "ön squat"
  ]
 },
 {
  "id": "lunge",
  "region": "bacak",
  "name": "Hamle (Lunge)",
  "type": "weight",
  "img": [
   "img/lunge-0.jpg",
   "img/lunge-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları yanlarda tutarak dik dur ve bir adım öne at.",
   "Arka diz yere yaklaşana kadar dikey olarak aşağı in; iki diz de ~90°.",
   "Öndeki topuktan iterek yukarı çık. Setin yarısında bacak değiştir."
  ],
  "tips": [
   "Gövdeyi dik tut."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/lunge-0.mp4",
    "poster": "vid/lunge-0.jpg"
   },
   {
    "src": "vid/lunge-1.mp4",
    "poster": "vid/lunge-1.jpg"
   },
   {
    "src": "vid/lunge-2.mp4",
    "poster": "vid/lunge-2.jpg"
   }
  ],
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Lunge",
  "aka": [
   "hamle",
   "öne adım",
   "lunge"
  ]
 },
 {
  "id": "rdl",
  "region": "bacak",
  "name": "Romanian Deadlift",
  "type": "weight",
  "img": [
   "img/rdl-0.jpg",
   "img/rdl-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Bel"
  ],
  "level": "intermediate",
  "steps": [
   "Barı kalça önünde tutarak dik dur, dizler hafif bükülü.",
   "Kalçanı geriye iterek gövdeyi öne eğ; bar bacaklarına yakın kaysın.",
   "Arka bacakta gerilme hissedince kalçayı öne sürerek kalk."
  ],
  "tips": [
   "Hareket kalçadan; dizler neredeyse sabit."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/rdl-0.mp4",
    "poster": "vid/rdl-0.jpg"
   },
   {
    "src": "vid/rdl-1.mp4",
    "poster": "vid/rdl-1.jpg"
   },
   {
    "src": "vid/rdl-2.mp4",
    "poster": "vid/rdl-2.jpg"
   }
  ],
  "sub": "arka",
  "equip": "barbell",
  "alt": "Romen deadlift",
  "aka": [
   "rdl",
   "romanian",
   "arka bacak deadlift"
  ]
 },
 {
  "id": "leg-press",
  "region": "bacak",
  "name": "Leg Press",
  "type": "weight",
  "img": [
   "img/leg-press-0.jpg",
   "img/leg-press-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Makineye otur, ayaklarını platforma omuz genişliğinde yerleştir.",
   "Kilidi aç; dizleri göğsüne doğru kontrollü bük (~90°).",
   "Topuklardan iterek platformu it; dizleri tam kilitleme."
  ],
  "tips": [
   "Belin koltuktan kalkmayacak kadar in."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/leg-press-0.mp4",
    "poster": "vid/leg-press-0.jpg"
   },
   {
    "src": "vid/leg-press-1.mp4",
    "poster": "vid/leg-press-1.jpg"
   },
   {
    "src": "vid/leg-press-2.mp4",
    "poster": "vid/leg-press-2.jpg"
   }
  ],
  "sub": "on",
  "equip": "machine",
  "alt": "Bacak presi",
  "aka": [
   "leg press",
   "bacak pres"
  ]
 },
 {
  "id": "leg-curl",
  "region": "bacak",
  "name": "Lying Leg Curl",
  "type": "weight",
  "img": [
   "img/leg-curl-0.jpg",
   "img/leg-curl-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makineye yüzüstü uzan, ped ayak bileklerinin arkasında, dizler sehpanın ucunda.",
   "Tutamakları tut, topukları kalçana doğru çek.",
   "Tepede sık, yavaşça indir."
  ],
  "tips": [
   "Kalçanı sehpadan kaldırma."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/leg-curl-0.mp4",
    "poster": "vid/leg-curl-0.jpg"
   },
   {
    "src": "vid/leg-curl-1.mp4",
    "poster": "vid/leg-curl-1.jpg"
   }
  ],
  "sub": "arka",
  "equip": "machine",
  "alt": "Yatarak bacak bükme",
  "aka": [
   "leg curl",
   "arka bacak makine"
  ]
 },
 {
  "id": "hip-thrust",
  "region": "bacak",
  "name": "Hip Thrust",
  "type": "weight",
  "img": [
   "img/hip-thrust-0.jpg",
   "img/hip-thrust-1.jpg"
  ],
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Baldır",
   "Arka bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Sırtının üst kısmını sehpaya daya, barı kalça kemiğinin üstüne yerleştir.",
   "Ayaklar yere basık, dizler ~90° olacak kadar yakın.",
   "Topuklardan iterek kalçayı gövde ile aynı hizaya kaldır, tepede sık.",
   "Kontrollü indir."
  ],
  "tips": [
   "Barın altına pad koy.",
   "Çeneni hafif göğse yakın tut."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/hip-thrust-0.mp4",
    "poster": "vid/hip-thrust-0.jpg"
   },
   {
    "src": "vid/hip-thrust-1.mp4",
    "poster": "vid/hip-thrust-1.jpg"
   }
  ],
  "sub": "kalca",
  "equip": "barbell",
  "alt": "Kalça itme",
  "aka": [
   "hip thrust",
   "kalça köprü",
   "glute"
  ]
 },
 {
  "id": "calf-raise",
  "region": "bacak",
  "name": "Baldır Kaldırma",
  "type": "weight",
  "img": [
   "img/calf-raise-0.jpg",
   "img/calf-raise-1.jpg"
  ],
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Dambılları yanlarda tut, ayaklar kalça genişliğinde.",
   "Parmak uçlarında olabildiğince yükseğe kalk.",
   "Tepede 1 sn bekle, topukları yavaşça indir."
  ],
  "tips": [
   "Bir basamağın kenarında yaparsan hareket açıklığı artar."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/calf-raise-0.mp4",
    "poster": "vid/calf-raise-0.jpg"
   },
   {
    "src": "vid/calf-raise-1.mp4",
    "poster": "vid/calf-raise-1.jpg"
   }
  ],
  "sub": "baldir",
  "equip": "dumbbell",
  "alt": "Calf raise",
  "aka": [
   "baldır",
   "kalf",
   "calf"
  ]
 },
 {
  "id": "hack-squat",
  "region": "bacak",
  "name": "Hack Squat (Makine)",
  "type": "weight",
  "img": [
   "img/hack-squat-0.jpg",
   "img/hack-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Makineye sırtını yasla, omuzlar pedlerin altında.",
   "Dizleri bükerek uyluklar paralele gelene kadar in.",
   "Topuklardan iterek kalk."
  ],
  "tips": [
   "Dizleri tam kilitleme."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/hack-squat-0.mp4",
    "poster": "vid/hack-squat-0.jpg"
   },
   {
    "src": "vid/hack-squat-1.mp4",
    "poster": "vid/hack-squat-1.jpg"
   }
  ],
  "sub": "on",
  "equip": "machine",
  "alt": "Hack makinede çömelme",
  "aka": [
   "hack squat"
  ]
 },
 {
  "id": "walking-lunge",
  "region": "bacak",
  "name": "Yürüyen Lunge",
  "type": "weight",
  "img": [
   "img/walking-lunge-0.jpg",
   "img/walking-lunge-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Barı sırtına al, bir adım öne at.",
   "Arka diz yere yaklaşana kadar in.",
   "Arka bacağı öne getirip diğer bacakla devam et."
  ],
  "tips": [
   "Adım uzunluğunu sabit tut."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/walking-lunge-0.mp4",
    "poster": "vid/walking-lunge-0.jpg"
   },
   {
    "src": "vid/walking-lunge-1.mp4",
    "poster": "vid/walking-lunge-1.jpg"
   }
  ],
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Walking lunge",
  "aka": [
   "yürüyerek hamle"
  ]
 },
 {
  "id": "seated-leg-curl",
  "region": "bacak",
  "name": "Oturarak Leg Curl",
  "type": "weight",
  "img": [
   "img/seated-leg-curl-0.jpg",
   "img/seated-leg-curl-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makineye otur, ped ayak bileklerinin arkasında.",
   "Topukları aşağı ve geriye doğru çek.",
   "Yavaşça geri bırak."
  ],
  "tips": [
   "Kalçanı koltuktan kaldırma."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/seated-leg-curl-0.mp4",
    "poster": "vid/seated-leg-curl-0.jpg"
   }
  ],
  "sub": "arka",
  "equip": "machine",
  "alt": "Seated leg curl",
  "aka": [
   "oturarak arka bacak"
  ]
 },
 {
  "id": "seated-calf",
  "region": "bacak",
  "name": "Oturarak Baldır",
  "type": "weight",
  "img": [
   "img/seated-calf-0.jpg",
   "img/seated-calf-1.jpg"
  ],
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makineye otur, ped dizlerinin üstünde, parmak uçları platformda.",
   "Topuklarını olabildiğince yükselt.",
   "Yavaşça aşağı indir, gerilmeyi hisset."
  ],
  "tips": [
   "Soleus kasını hedefler."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/seated-calf-0.mp4",
    "poster": "vid/seated-calf-0.jpg"
   }
  ],
  "sub": "baldir",
  "equip": "machine",
  "alt": "Seated calf raise",
  "aka": [
   "oturarak baldır"
  ]
 },
 {
  "id": "hip-adduction",
  "region": "bacak",
  "name": "Makine Adduksiyon (İç Bacak)",
  "type": "weight",
  "img": [
   "vid/hip-adduction-0.jpg",
   "vid/hip-adduction-0.jpg"
  ],
  "primary": [
   "İç bacak"
  ],
  "secondary": [
   "Kalça"
  ],
  "level": null,
  "steps": [
   "Makineye otur, pedler dizlerinin iç tarafında olsun.",
   "Bacaklarını birbirine doğru kapat.",
   "Kontrollü şekilde geri aç."
  ],
  "tips": [
   "Ağırlığı sallayarak kapatma."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/hip-adduction-0.mp4",
    "poster": "vid/hip-adduction-0.jpg"
   }
  ],
  "sub": "kalca",
  "equip": "machine",
  "alt": "Hip adduction machine",
  "aka": [
   "iç bacak",
   "adductor",
   "abduktor"
  ]
 },
 {
  "id": "smith-squat",
  "region": "bacak",
  "name": "Smith Machine Squat",
  "type": "weight",
  "img": [
   "vid/smith-squat-0.jpg",
   "vid/smith-squat-0.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": null,
  "steps": [
   "Barı üst sırtına al, ayakları biraz öne koy.",
   "Uyluklar paralele gelene kadar çömel.",
   "Topuklardan iterek kalk."
  ],
  "tips": [
   "Bar sabit rayda olduğu için yeni başlayanlar için güvenlidir."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/smith-squat-0.mp4",
    "poster": "vid/smith-squat-0.jpg"
   }
  ],
  "sub": "on",
  "equip": "machine",
  "alt": "Smith makinede çömelme",
  "aka": [
   "smith squat"
  ]
 },
 {
  "id": "standing-leg-curl",
  "region": "bacak",
  "name": "Ayakta Leg Curl",
  "type": "weight",
  "img": [
   "vid/standing-leg-curl-0.jpg",
   "vid/standing-leg-curl-0.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Baldır"
  ],
  "level": null,
  "steps": [
   "Makinede ayakta dur, ped ayak bileğinin arkasında.",
   "Topuğunu kalçana doğru çek.",
   "Yavaşça indir, bacak değiştir."
  ],
  "tips": [
   "Kalçanı sabit tut."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/standing-leg-curl-0.mp4",
    "poster": "vid/standing-leg-curl-0.jpg"
   },
   {
    "src": "vid/standing-leg-curl-1.mp4",
    "poster": "vid/standing-leg-curl-1.jpg"
   }
  ],
  "sub": "arka",
  "equip": "machine",
  "alt": "Standing leg curl",
  "aka": [
   "ayakta arka bacak"
  ]
 },
 {
  "id": "squat",
  "region": "bacak",
  "name": "Squat",
  "type": "weight",
  "img": [
   "img/squat-0.jpg",
   "img/squat-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak",
   "Bel"
  ],
  "level": "beginner",
  "steps": [
   "Barı üst sırtına (trapez) yerleştir, ayaklar omuz genişliğinde, parmak uçları hafif dışa.",
   "Nefes al, karnını sık; kalçayı geri ve aşağı göndererek çömel.",
   "Dizler parmak uçlarıyla aynı yönde; uyluklar en az yere paralel olana kadar in.",
   "Topuklarından iterek yukarı kalk."
  ],
  "tips": [
   "Topuklar yerden kalkmasın.",
   "Dizlerin içe kapanmasına izin verme."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "barbell",
  "alt": "Halterle çömelme",
  "aka": [
   "squat",
   "çömelme",
   "back squat",
   "skuat"
  ]
 },
 {
  "id": "goblet-squat",
  "region": "bacak",
  "name": "Goblet Squat",
  "type": "weight",
  "img": [
   "img/goblet-squat-0.jpg",
   "img/goblet-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Dambılı dikey olarak göğsünün önünde iki elle tut.",
   "Ayaklar omuz genişliğinde, göğüs dik şekilde çömel.",
   "Dirsekler dizlerin iç tarafına değecek kadar in, sonra kalk."
  ],
  "tips": [
   "Squat tekniğini öğrenmek için ideal."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Dambılla göğüste çömelme",
  "aka": [
   "goblet"
  ]
 },
 {
  "id": "bulgarian",
  "region": "bacak",
  "name": "Bulgarian Split Squat",
  "type": "weight",
  "img": [
   "img/bulgarian-0.jpg",
   "img/bulgarian-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak"
  ],
  "level": "expert",
  "steps": [
   "Arka ayağının üstünü sehpaya koy, ön ayak bir adım önde.",
   "Ön uyluk yere paralel olana kadar dikey olarak in.",
   "Ön topuktan iterek kalk. Seti bitirince bacak değiştir."
  ],
  "tips": [
   "Ön ayağı sehpadan yeterince uzağa koy."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Bulgar çömelmesi",
  "aka": [
   "bulgarian split squat",
   "tek bacak squat"
  ]
 },
 {
  "id": "sumo-dl",
  "region": "bacak",
  "name": "Sumo Deadlift",
  "type": "weight",
  "img": [
   "img/sumo-dl-0.jpg",
   "img/sumo-dl-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "İç bacak",
   "Ön kol",
   "Kalça",
   "Bel",
   "Orta sırt",
   "Ön bacak",
   "Trapez"
  ],
  "level": "intermediate",
  "steps": [
   "Ayakları geniş aç, parmak uçları dışa dönük; bar ayak ortasının üstünde.",
   "Barı bacakların arasından omuz genişliğinde kavra, göğüs dik.",
   "Dizleri dışa iterek ve yeri iterek barı kaldır.",
   "Kalçayı kilitle, kontrollü indir."
  ],
  "tips": [
   "Dizler ayak parmaklarıyla aynı yöne baksın."
  ],
  "met": 6.0,
  "sub": "arka",
  "equip": "barbell",
  "alt": "Geniş duruşlu deadlift",
  "aka": [
   "sumo deadlift"
  ]
 },
 {
  "id": "leg-ext",
  "region": "bacak",
  "name": "Leg Extension",
  "type": "weight",
  "img": [
   "img/leg-ext-0.jpg",
   "img/leg-ext-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makineye otur, dizlerin eksen noktasıyla hizalı, pedi ayak bileklerinin önüne ayarla.",
   "Yan tutamaçları tut ve bacaklarını tamamen uzat.",
   "Tepede 1 saniye sık, kontrollü şekilde indir."
  ],
  "tips": [
   "Ağırlığı sallayarak kaldırma."
  ],
  "met": 4.0,
  "sub": "on",
  "equip": "machine",
  "alt": "Bacak açma (makine)",
  "aka": [
   "leg extension",
   "ön bacak makine"
  ]
 },
 {
  "id": "glute-bridge",
  "region": "bacak",
  "name": "Glute Bridge",
  "type": "bodyweight",
  "img": [
   "img/glute-bridge-0.jpg",
   "img/glute-bridge-1.jpg"
  ],
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, dizler bükülü, ayaklar yerde.",
   "Topuklardan iterek kalçanı omuz-diz hizasına kaldır.",
   "Tepede kalçanı sık, yavaşça indir."
  ],
  "tips": [
   "Belinle değil kalçanla kaldır."
  ],
  "met": 4.0,
  "sub": "kalca",
  "equip": "body",
  "alt": "Kalça köprüsü",
  "aka": [
   "glute bridge",
   "köprü"
  ]
 },
 {
  "id": "box-squat",
  "region": "bacak",
  "name": "Box Squat",
  "type": "weight",
  "img": [
   "img/box-squat-0.jpg",
   "img/box-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "İç bacak",
   "Baldır",
   "Kalça",
   "Arka bacak",
   "Bel"
  ],
  "level": "intermediate",
  "steps": [
   "Barı sırtına al, arkana bir kutu/sehpa koy.",
   "Kalçayı geriye göndererek kutuya kısaca otur.",
   "Topuklardan iterek kalk."
  ],
  "tips": [
   "Kutuya çökme, kontrollü otur."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "barbell",
  "alt": "Kutuya oturarak çömelme",
  "aka": [
   "box squat"
  ]
 },
 {
  "id": "bodyweight-squat",
  "region": "bacak",
  "name": "Vücut Ağırlığıyla Squat",
  "type": "bodyweight",
  "img": [
   "img/bodyweight-squat-0.jpg",
   "img/bodyweight-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Ayaklar omuz genişliğinde, kollar önde.",
   "Kalçayı geriye göndererek çömel.",
   "Topuklardan iterek kalk."
  ],
  "tips": [
   "Isınma için de idealdir."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "body",
  "alt": "Air squat",
  "aka": [
   "ağırlıksız squat",
   "çömelme"
  ]
 },
 {
  "id": "rear-lunge",
  "region": "bacak",
  "name": "Geri Lunge",
  "type": "weight",
  "img": [
   "img/rear-lunge-0.jpg",
   "img/rear-lunge-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Dambılları yanlarda tut, dik dur.",
   "Bir adım geriye at ve arka dizi yere yaklaştır.",
   "Öndeki topuktan iterek başlangıca dön."
  ],
  "tips": [
   "Dizler için öne lunge'dan daha rahattır."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Reverse lunge",
  "aka": [
   "geri hamle"
  ]
 },
 {
  "id": "step-up",
  "region": "bacak",
  "name": "Step-up",
  "type": "weight",
  "img": [
   "img/step-up-0.jpg",
   "img/step-up-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Arka bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Dambılları tut, bir ayağını sehpaya koy.",
   "Öndeki topuktan iterek sehpaya çık.",
   "Kontrollü şekilde in, bacak değiştir."
  ],
  "tips": [
   "Arka ayakla zıplamadan it."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Basamağa çıkma",
  "aka": [
   "step up",
   "kutuya çıkma"
  ]
 },
 {
  "id": "sldl-db",
  "region": "bacak",
  "name": "Dumbbell Stiff-Leg Deadlift",
  "type": "weight",
  "img": [
   "img/sldl-db-0.jpg",
   "img/sldl-db-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Kalça",
   "Bel"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları uyluk önünde tut, dizler neredeyse düz.",
   "Kalçadan eğilerek dambılları aşağı indir.",
   "Arka bacakları sıkarak kalk."
  ],
  "tips": [
   "Sırt düz kalmalı."
  ],
  "met": 6.0,
  "sub": "arka",
  "equip": "dumbbell",
  "alt": "Düz bacak dambıl deadlift",
  "aka": [
   "stiff leg"
  ]
 },
 {
  "id": "glute-kickback",
  "region": "bacak",
  "name": "Glute Kickback",
  "type": "bodyweight",
  "img": [
   "img/glute-kickback-0.jpg",
   "img/glute-kickback-1.jpg"
  ],
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Dört ayak pozisyonuna geç.",
   "Bir bacağını dizi bükülü şekilde yukarı it.",
   "Kalçayı sık, yavaşça indir."
  ],
  "tips": [
   "Belini çukurlaştırma."
  ],
  "met": 6.0,
  "sub": "kalca",
  "equip": "body",
  "alt": "Glute kickback",
  "aka": [
   "kalça geri tekme",
   "donkey kick"
  ]
 },
 {
  "id": "kb-swing",
  "region": "bacak",
  "name": "Kettlebell Swing",
  "type": "weight",
  "img": [
   "img/kb-swing-0.jpg",
   "img/kb-swing-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça",
   "Bel",
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "Kettlebell'i bacakların arasından geriye salla.",
   "Kalçayı güçlü şekilde öne iterek göğüs hizasına savur.",
   "Kontrollü şekilde geri salla."
  ],
  "tips": [
   "Güç kollardan değil kalçadan gelir."
  ],
  "met": 8.0,
  "sub": "arka",
  "equip": "other",
  "alt": "Kettlebell salınımı",
  "aka": [
   "kettlebell",
   "swing"
  ]
 },
 {
  "id": "single-leg-bridge",
  "region": "bacak",
  "name": "Tek Bacak Köprü",
  "type": "bodyweight",
  "img": [
   "img/single-leg-bridge-0.jpg",
   "img/single-leg-bridge-1.jpg"
  ],
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, bir ayak yerde, diğer bacak havada.",
   "Yerdeki topuktan iterek kalçayı kaldır.",
   "Yavaşça indir, bacak değiştir."
  ],
  "tips": [
   "Kalçanın yana düşmesine izin verme."
  ],
  "met": 4.0,
  "sub": "kalca",
  "equip": "body",
  "alt": "Single-leg glute bridge",
  "aka": [
   "tek bacak köprü"
  ]
 },
 {
  "id": "leg-press-calf",
  "region": "bacak",
  "name": "Leg Press’te Baldır",
  "type": "weight",
  "img": [
   "img/leg-press-calf-0.jpg",
   "img/leg-press-calf-1.jpg"
  ],
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Leg press makinesine otur, ayak parmak uçlarını platformun alt kenarına koy.",
   "Dizler düz ama kilitli değilken platformu parmak uçlarınla it.",
   "Topukları yavaşça geri getirip baldırını esnet, tekrarla."
  ],
  "tips": [
   "Güvenlik kilitlerini açık bırakma; ayağın kaymasın.",
   "Altta tam esnemeye izin ver."
  ],
  "met": 4.0,
  "sub": "baldir",
  "equip": "machine",
  "alt": "Leg press calf raise",
  "aka": [
   "leg press baldır"
  ]
 },
 {
  "id": "smith-calf",
  "region": "bacak",
  "name": "Smith Machine Baldır",
  "type": "weight",
  "img": [
   "img/smith-calf-0.jpg",
   "img/smith-calf-1.jpg"
  ],
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Smith barını omuzlarına al, parmak uçlarınla bir basamağın kenarına bas.",
   "Topuklarını olabildiğince yükseğe kaldır.",
   "Tepede 1 sn bekle, topukları basamağın altına doğru yavaşça indir."
  ],
  "tips": [
   "Dizlerini kilitleme, hafif bükük tut.",
   "Hareketi zıplatmadan yap."
  ],
  "met": 4.0,
  "sub": "baldir",
  "equip": "machine",
  "alt": "Smith machine calf raise",
  "aka": [
   "smith baldır"
  ]
 },
 {
  "id": "barbell-calf",
  "region": "bacak",
  "name": "Barbell Baldır Kaldırma",
  "type": "weight",
  "img": [
   "img/barbell-calf-0.jpg",
   "img/barbell-calf-1.jpg"
  ],
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Barı omuzlarının arkasına al, parmak uçların bir plakanın veya basamağın üstünde olsun.",
   "Parmak uçlarında yükselebildiğin kadar yüksel.",
   "Kontrollü şekilde topuklarını indir."
  ],
  "tips": [
   "Dengeyi korumak için gövdeni dik tut.",
   "Ağır kullanacaksan Smith veya makine daha güvenli."
  ],
  "met": 4.0,
  "sub": "baldir",
  "equip": "barbell",
  "alt": "Barbell calf raise",
  "aka": [
   "halter baldır"
  ]
 },
 {
  "id": "machine-calf",
  "region": "bacak",
  "name": "Makine Ayakta Baldır",
  "type": "weight",
  "img": [
   "img/machine-calf-0.jpg",
   "img/machine-calf-1.jpg"
  ],
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Omuzlarını makinenin pedlerinin altına yerleştir, parmak uçların basamakta.",
   "Topuklarını olabildiğince yukarı kaldır.",
   "Tepede kısa bekle, topukları basamağın altına kadar indir."
  ],
  "tips": [
   "Tam hareket açıklığı en önemli kuralı: altta esnet, üstte sık.",
   "Ayak uçlarının açısını değiştirerek farklı bölgeleri çalıştırabilirsin."
  ],
  "met": 4.0,
  "sub": "baldir",
  "equip": "machine",
  "alt": "Standing calf raise machine",
  "aka": [
   "makine baldır"
  ]
 },
 {
  "id": "hip-abduction",
  "region": "bacak",
  "name": "Makine Abduksiyon (Dış Kalça)",
  "type": "weight",
  "img": [
   "img/hip-abduction-0.jpg",
   "img/hip-abduction-1.jpg"
  ],
  "primary": [
   "Kalça"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makineye otur, pedler dizlerinin dış tarafında olsun.",
   "Bacaklarını dışa doğru olabildiğince aç.",
   "Kontrollü şekilde kapat; ağırlıklar birbirine çarpmasın."
  ],
  "tips": [
   "Kalçanın yan kaslarını (gluteus medius) çalıştırır; diz sağlığı için faydalı.",
   "Gövdeyi öne eğmek kalçayı daha çok devreye sokar."
  ],
  "met": 4.0,
  "sub": "kalca",
  "equip": "machine",
  "alt": "Hip abduction machine",
  "aka": [
   "dış kalça",
   "abductor"
  ]
 },
 {
  "id": "lateral-bound",
  "region": "bacak",
  "name": "Yana Sıçrama (Lateral Bound)",
  "type": "bodyweight",
  "img": [
   "img/lateral-bound-0.jpg",
   "img/lateral-bound-1.jpg"
  ],
  "primary": [
   "Kalça",
   "Ön bacak"
  ],
  "secondary": [
   "Baldır"
  ],
  "level": "beginner",
  "steps": [
   "Tek ayak üzerinde hafif çömelerek dur.",
   "Yana doğru güçlü şekilde sıçra ve diğer ayağının üzerine yumuşakça kon.",
   "Bir an dengede kal, ardından ters yöne sıçra."
  ],
  "tips": [
   "Tenisteki yana çıkışları ve yön değiştirmeyi geliştirir.",
   "Dizin içe çökmesin; inişte diz ayak ucu yönünde kalsın."
  ],
  "met": 8.0,
  "sub": "patlayici",
  "equip": "body",
  "alt": "Lateral bound",
  "aka": [
   "yana sıçrama",
   "çeviklik"
  ]
 },
 {
  "id": "box-jump",
  "region": "bacak",
  "name": "Kutu Atlama (Box Jump)",
  "type": "bodyweight",
  "img": [
   "img/box-jump-0.jpg",
   "img/box-jump-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Baldır"
  ],
  "level": "intermediate",
  "steps": [
   "Kutunun önünde ayaklar kalça genişliğinde dur.",
   "Kollarını geri savurup çömel, kolları öne savurarak kutuya sıçra.",
   "Kutuya iki ayakla yumuşakça kon, dik dur; adım atarak in."
  ],
  "tips": [
   "Alçak kutuyla başla; amaç yükseklik değil, patlayıcı kalkış.",
   "Kutudan aşağı zıplayarak inme, adım at."
  ],
  "met": 8.0,
  "sub": "patlayici",
  "equip": "other",
  "alt": "Box jump",
  "aka": [
   "kutu atlama",
   "sıçrama"
  ]
 },
 {
  "id": "split-jump",
  "region": "bacak",
  "name": "Lunge Sıçraması (Split Jump)",
  "type": "bodyweight",
  "img": [
   "img/split-jump-0.jpg",
   "img/split-jump-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "Baldır"
  ],
  "level": "intermediate",
  "steps": [
   "Lunge pozisyonunda başla.",
   "Güçlü şekilde yukarı sıçra, havada bacakların yerini değiştir.",
   "Diğer bacak önde lunge pozisyonuna yumuşakça kon ve hemen tekrarla."
  ],
  "tips": [
   "Gövde dik kalsın.",
   "Sessiz ve yumuşak iniş hedefle."
  ],
  "met": 8.0,
  "sub": "patlayici",
  "equip": "body",
  "alt": "Split jump",
  "aka": [
   "lunge sıçrama",
   "jumping lunge"
  ]
 },
 {
  "id": "jump-rope",
  "region": "bacak",
  "name": "İp Atlama",
  "type": "time",
  "img": [
   "img/jump-rope-0.jpg",
   "img/jump-rope-1.jpg"
  ],
  "primary": [
   "Baldır"
  ],
  "secondary": [
   "Ön bacak",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "İpi bileklerinle çevir, dirsekler gövdeye yakın.",
   "Parmak uçlarında, alçak ve ritmik sıçra.",
   "Belirlenen süre boyunca devam et."
  ],
  "tips": [
   "Tenisteki hafif ayak ritmi ve kondisyon için mükemmel.",
   "Yüksek zıplama; ipin geçeceği kadar yeterli."
  ],
  "met": 11.0,
  "sub": "patlayici",
  "equip": "other",
  "alt": "Jump rope",
  "aka": [
   "ip atlama",
   "ip"
  ]
 },
 {
  "id": "carioca",
  "region": "bacak",
  "name": "Karioka (Çapraz Adım)",
  "type": "time",
  "img": [
   "img/carioca-0.jpg",
   "img/carioca-1.jpg"
  ],
  "primary": [
   "İç bacak",
   "Kalça"
  ],
  "secondary": [
   "Baldır"
  ],
  "level": "beginner",
  "steps": [
   "Yana doğru hareket ederken arka ayağını önden, sonra arkadan çaprazla.",
   "Kalçanı döndürerek hızlı ve ritmik adımlar at.",
   "Mesafe bitince ters yöne aynı şekilde dön."
  ],
  "tips": [
   "Isınma ve yan çeviklik için ideal.",
   "Omuzlar mümkün olduğunca ileriye baksın."
  ],
  "met": 7.0,
  "sub": "patlayici",
  "equip": "body",
  "alt": "Carioca",
  "aka": [
   "karioka",
   "çapraz adım"
  ]
 },
 {
  "id": "box-shuffle",
  "region": "bacak",
  "name": "Basamakta Yan Geçiş",
  "type": "time",
  "img": [
   "img/box-shuffle-0.jpg",
   "img/box-shuffle-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça"
  ],
  "level": "beginner",
  "steps": [
   "Bir ayağın alçak bir basamağın üstünde olacak şekilde yanına dur.",
   "Basamağın üstünden yana geçerek ayakların yerini değiştir.",
   "Hızlı ve ritmik şekilde iki yöne devam et."
  ],
  "tips": [
   "Kollarını koşar gibi kullan.",
   "Basamağa tüm tabanla bas."
  ],
  "met": 8.0,
  "sub": "patlayici",
  "equip": "other",
  "alt": "Box shuffle",
  "aka": [
   "basamak yan geçiş"
  ]
 },
 {
  "id": "lateral-hop",
  "region": "bacak",
  "name": "Tek Ayak Yan Sekme",
  "type": "bodyweight",
  "img": [
   "img/lateral-hop-0.jpg",
   "img/lateral-hop-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Baldır",
   "Kalça"
  ],
  "level": "intermediate",
  "steps": [
   "Tek ayak üzerinde dur, yanına küçük bir engel veya koni koy.",
   "Engelin üzerinden yana sek, aynı ayakla kon.",
   "Hemen geri sek; tekrarlar bitince ayak değiştir."
  ],
  "tips": [
   "Ayak bileği stabilitesini ve denge tepkisini geliştirir.",
   "İnişte diz hafif bükülü olsun."
  ],
  "met": 8.0,
  "sub": "patlayici",
  "equip": "other",
  "alt": "Single-leg lateral hop",
  "aka": [
   "tek ayak sekme"
  ]
 },
 {
  "id": "star-jump",
  "region": "bacak",
  "name": "Yıldız Sıçrama",
  "type": "bodyweight",
  "img": [
   "img/star-jump-0.jpg",
   "img/star-jump-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Omuz",
   "Baldır"
  ],
  "level": "beginner",
  "steps": [
   "Hafif çömel, kollar önde.",
   "Yukarı sıçrarken kol ve bacaklarını yıldız gibi aç.",
   "Havada kapat ve yumuşakça kon."
  ],
  "tips": [
   "Isınma sonunda vücudu harekete hazırlar.",
   "İnişte dizlerini kilitleme."
  ],
  "met": 8.0,
  "sub": "patlayici",
  "equip": "body",
  "alt": "Star jump",
  "aka": [
   "yıldız sıçrama",
   "jumping jack"
  ]
 },
 {
  "id": "mb-scoop-throw",
  "region": "bacak",
  "name": "Sağlık Topu Fırlatma",
  "type": "weight",
  "img": [
   "img/mb-scoop-throw-0.jpg",
   "img/mb-scoop-throw-1.jpg"
  ],
  "primary": [
   "Kalça",
   "Ön bacak"
  ],
  "secondary": [
   "Omuz",
   "Bel"
  ],
  "level": "intermediate",
  "steps": [
   "Sağlık topunu iki elinle dizlerin arasında tut, çömel.",
   "Bacaklarla güçlü şekilde iterek topu yukarı ve geriye fırlat.",
   "Topu al, tekrar pozisyona geç."
  ],
  "tips": [
   "Tüm vücudun patlayıcı gücünü geliştirir.",
   "Açık alanda ve çevrende kimse yokken yap."
  ],
  "met": 7.0,
  "sub": "patlayici",
  "equip": "other",
  "alt": "Medicine ball scoop throw",
  "aka": [
   "sağlık topu fırlatma",
   "med ball"
  ]
 },
 {
  "id": "db-shoulder-press",
  "region": "omuz",
  "name": "Dumbbell Shoulder Press",
  "type": "weight",
  "img": [
   "img/db-shoulder-press-0.jpg",
   "img/db-shoulder-press-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Triceps"
  ],
  "level": "intermediate",
  "steps": [
   "Dik sırtlı sehpaya otur, dambılları omuz hizasında tut, avuçlar öne.",
   "Dambılları başının üstünde birbirine yaklaşacak şekilde it.",
   "Kontrollü şekilde omuz hizasına indir."
  ],
  "tips": [
   "Sırtını pedden ayırma."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/db-shoulder-press-0.mp4",
    "poster": "vid/db-shoulder-press-0.jpg"
   }
  ],
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Dambılla omuz presi",
  "aka": [
   "shoulder press",
   "omuz pres"
  ]
 },
 {
  "id": "lateral-raise",
  "region": "omuz",
  "name": "Lateral Raise",
  "type": "weight",
  "img": [
   "img/lateral-raise-0.jpg",
   "img/lateral-raise-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Dambılları yanlarda tut, dirsekler hafif bükülü.",
   "Kolları yanlara, omuz hizasına kadar kaldır.",
   "Tepede kısa dur, yavaşça indir."
  ],
  "tips": [
   "Trapezle (omuz silkerek) kaldırma."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/lateral-raise-0.mp4",
    "poster": "vid/lateral-raise-0.jpg"
   }
  ],
  "sub": "yan",
  "equip": "dumbbell",
  "alt": "Yana açış",
  "aka": [
   "lateral raise",
   "yan omuz",
   "yana kaldırma"
  ]
 },
 {
  "id": "reverse-fly",
  "region": "omuz",
  "name": "Reverse Fly",
  "type": "weight",
  "img": [
   "img/reverse-fly-0.jpg",
   "img/reverse-fly-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Dizler hafif bükülü, gövdeyi kalçadan öne eğ; dambıllar aşağı sarkık.",
   "Dirsekler hafif bükülü şekilde kolları yanlara aç.",
   "Kürek kemiklerini sık, yavaşça indir."
  ],
  "tips": [
   "Boyun nötr, sırt düz kalsın."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/reverse-fly-0.mp4",
    "poster": "vid/reverse-fly-0.jpg"
   },
   {
    "src": "vid/reverse-fly-1.mp4",
    "poster": "vid/reverse-fly-1.jpg"
   },
   {
    "src": "vid/reverse-fly-2.mp4",
    "poster": "vid/reverse-fly-2.jpg"
   }
  ],
  "sub": "arka",
  "equip": "dumbbell",
  "alt": "Arka omuz açış",
  "aka": [
   "reverse fly",
   "rear delt"
  ]
 },
 {
  "id": "face-pull",
  "region": "omuz",
  "name": "Face Pull",
  "type": "weight",
  "img": [
   "img/face-pull-0.jpg",
   "img/face-pull-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Orta sırt"
  ],
  "level": "intermediate",
  "steps": [
   "Makarayı yüz hizasına ayarla, ipi iki elle tut.",
   "Dirsekleri yüksek tutarak ipi yüzüne doğru çek, uçları kulaklarının yanına ayır.",
   "Kürek kemiklerini sık, kontrollü geri bırak."
  ],
  "tips": [
   "Omuz sağlığı için her antrenmana eklenebilir."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/face-pull-0.mp4",
    "poster": "vid/face-pull-0.jpg"
   },
   {
    "src": "vid/face-pull-1.mp4",
    "poster": "vid/face-pull-1.jpg"
   }
  ],
  "sub": "arka",
  "equip": "cable",
  "alt": "Yüze çekiş",
  "aka": [
   "face pull",
   "arka omuz kablo"
  ]
 },
 {
  "id": "machine-shoulder-press",
  "region": "omuz",
  "name": "Makine Shoulder Press",
  "type": "weight",
  "img": [
   "img/machine-shoulder-press-0.jpg",
   "img/machine-shoulder-press-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğu tutamaklar omuz hizasında olacak şekilde ayarla.",
   "Tutamakları yukarı it.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Sırtını pede yasla."
  ],
  "met": 6.0,
  "videos": [
   {
    "src": "vid/machine-shoulder-press-0.mp4",
    "poster": "vid/machine-shoulder-press-0.jpg"
   }
  ],
  "sub": "on",
  "equip": "machine",
  "alt": "Machine shoulder press",
  "aka": [
   "makine omuz pres"
  ]
 },
 {
  "id": "ohp",
  "region": "omuz",
  "name": "Overhead Press",
  "type": "weight",
  "img": [
   "img/ohp-0.jpg",
   "img/ohp-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Barı köprücük kemiği hizasında, omuz genişliğinde kavra.",
   "Karın ve kalçanı sık, barı dik bir çizgide başının üstüne it.",
   "Bar alnını geçince başını hafifçe öne al; tepede kolları kilitle.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Belini geriye bükme."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "barbell",
  "alt": "Ayakta halterle omuz presi",
  "aka": [
   "overhead press",
   "military press",
   "ohp"
  ]
 },
 {
  "id": "arnold-press",
  "region": "omuz",
  "name": "Arnold Press",
  "type": "weight",
  "img": [
   "img/arnold-press-0.jpg",
   "img/arnold-press-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Triceps"
  ],
  "level": "intermediate",
  "steps": [
   "Dambılları yüzünün önünde, avuçlar sana bakacak şekilde tut.",
   "İtmeye başlarken kolları yana açıp avuçları öne çevir.",
   "Dambılları başının üstüne it, aynı dönüşle geri indir."
  ],
  "tips": [
   "Hareketi akıcı ve kontrollü yap."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Arnold pres",
  "aka": [
   "arnold"
  ]
 },
 {
  "id": "front-raise",
  "region": "omuz",
  "name": "Front Raise",
  "type": "weight",
  "img": [
   "img/front-raise-0.jpg",
   "img/front-raise-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Dambılları uyluklarının önünde tut.",
   "Kolları düz şekilde öne, omuz hizasına kadar kaldır.",
   "Yavaşça indir; gövdeyle sallanma."
  ],
  "tips": [
   "Dönüşümlü de yapılabilir."
  ],
  "met": 4.0,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Öne kaldırma",
  "aka": [
   "front raise",
   "ön omuz"
  ]
 },
 {
  "id": "upright-row",
  "region": "omuz",
  "name": "Upright Row",
  "type": "weight",
  "img": [
   "img/upright-row-0.jpg",
   "img/upright-row-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Barı uyluklarının önünde, omuz genişliğinde tut.",
   "Dirsekleri yana ve yukarı çekerek barı göğüs hizasına kaldır.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Dirsekleri omuz hizasından yukarı çıkarma.",
   "Dar tutuş omzu zorlar."
  ],
  "met": 6.0,
  "sub": "yan",
  "equip": "barbell",
  "alt": "Halterle dik çekiş",
  "aka": [
   "upright row",
   "çeneye çekiş"
  ]
 },
 {
  "id": "seated-bb-press",
  "region": "omuz",
  "name": "Oturarak Barbell Press",
  "type": "weight",
  "img": [
   "img/seated-bb-press-0.jpg",
   "img/seated-bb-press-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Triceps"
  ],
  "level": "intermediate",
  "steps": [
   "Dik sehpaya otur, barı üst göğüs hizasında tut.",
   "Barı başının üstüne it.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Belini pedden ayırma."
  ],
  "met": 6.0,
  "sub": "on",
  "equip": "barbell",
  "alt": "Seated barbell press",
  "aka": [
   "oturarak omuz pres"
  ]
 },
 {
  "id": "cable-lateral",
  "region": "omuz",
  "name": "Kablo Lateral Raise",
  "type": "weight",
  "img": [
   "img/cable-lateral-0.jpg",
   "img/cable-lateral-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Orta sırt",
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Alt makaranın yanında dur/otur, tutamağı karşı elle tut.",
   "Kolu yana, omuz hizasına kaldır.",
   "Yavaşça indir."
  ],
  "tips": [
   "Kablo, hareketin başında da gerilim sağlar."
  ],
  "met": 4.0,
  "sub": "yan",
  "equip": "cable",
  "alt": "Cable lateral raise",
  "aka": [
   "kablo yana açış"
  ]
 },
 {
  "id": "rear-delt-machine",
  "region": "omuz",
  "name": "Makine Reverse Fly",
  "type": "weight",
  "img": [
   "img/rear-delt-machine-0.jpg",
   "img/rear-delt-machine-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Pec deck makinesine yüzün pede dönük otur.",
   "Kolları yana ve geriye aç.",
   "Kürek kemiklerini sık, yavaşça geri gel."
  ],
  "tips": [
   "Arka omuz için en kolay izolasyon."
  ],
  "met": 4.0,
  "sub": "arka",
  "equip": "machine",
  "alt": "Reverse pec deck",
  "aka": [
   "arka omuz makine"
  ]
 },
 {
  "id": "plate-raise",
  "region": "omuz",
  "name": "Plaka ile Front Raise",
  "type": "weight",
  "img": [
   "img/plate-raise-0.jpg",
   "img/plate-raise-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Plakayı iki elle önünde tut.",
   "Kolları düz şekilde göz hizasına kaldır.",
   "Yavaşça indir."
  ],
  "tips": [
   "Gövdeyle sallanma."
  ],
  "met": 4.0,
  "sub": "on",
  "equip": "other",
  "alt": "Plate front raise",
  "aka": [
   "plaka kaldırma"
  ]
 },
 {
  "id": "db-upright-row",
  "region": "omuz",
  "name": "Dumbbell Upright Row",
  "type": "weight",
  "img": [
   "img/db-upright-row-0.jpg",
   "img/db-upright-row-1.jpg"
  ],
  "primary": [
   "Trapez"
  ],
  "secondary": [
   "Biceps",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları uyluk önünde tut.",
   "Dirsekleri yana ve yukarı çekerek dambılları göğüs hizasına kaldır.",
   "Kontrollü indir."
  ],
  "tips": [
   "Dirsekler omuz hizasını geçmesin."
  ],
  "met": 6.0,
  "sub": "yan",
  "equip": "dumbbell",
  "alt": "Dambılla dik çekiş",
  "aka": [
   "upright row"
  ]
 },
 {
  "id": "push-press",
  "region": "omuz",
  "name": "Push Press",
  "type": "weight",
  "img": [
   "img/push-press-0.jpg",
   "img/push-press-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Ön bacak",
   "Triceps"
  ],
  "level": "expert",
  "steps": [
   "Barı ön omuzlarda tut.",
   "Dizleri hafifçe bükip bacaklarla hız alarak barı yukarı it.",
   "Barı kontrollü şekilde omuzlara indir."
  ],
  "tips": [
   "Bacak gücüyle daha ağır kaldırabilirsin."
  ],
  "met": 8.0,
  "sub": "on",
  "equip": "barbell",
  "alt": "İtişli omuz presi",
  "aka": [
   "push press"
  ]
 },
 {
  "id": "seated-rear-delt",
  "region": "omuz",
  "name": "Oturarak Arka Omuz Açış",
  "type": "weight",
  "img": [
   "img/seated-rear-delt-0.jpg",
   "img/seated-rear-delt-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "Sehpanın ucuna otur, gövdeni öne eğ; dambıllar baldırlarının arkasında.",
   "Dirsekler hafif bükük, kollarını yanlara doğru omuz hizasına kadar aç.",
   "Yavaşça indir."
  ],
  "tips": [
   "Hafif ağırlık yeterli; hareketi arka omuzdan hisset.",
   "Kürek kemiklerini çok fazla sıkıştırma."
  ],
  "met": 3.5,
  "sub": "arka",
  "equip": "dumbbell",
  "alt": "Seated rear delt raise",
  "aka": [
   "oturarak arka omuz"
  ]
 },
 {
  "id": "cable-rear-delt",
  "region": "omuz",
  "name": "Kablo Arka Omuz Fly",
  "type": "weight",
  "img": [
   "img/cable-rear-delt-0.jpg",
   "img/cable-rear-delt-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "İki makarayı omuz hizasına ayarla, kabloları çaprazlama tut (sağ el sol kablo).",
   "Kollar neredeyse düz, kabloları yanlara ve geriye doğru aç.",
   "Kontrollü şekilde başlangıca dön."
  ],
  "tips": [
   "Dirsek açısı hareket boyunca sabit kalsın.",
   "Arka omuz, omuz sağlığı ve duruş için önemlidir."
  ],
  "met": 3.5,
  "sub": "arka",
  "equip": "cable",
  "alt": "Cable rear delt fly",
  "aka": [
   "kablo arka omuz"
  ]
 },
 {
  "id": "ext-rot-band",
  "region": "omuz",
  "name": "Bantla Omuz Dış Rotasyon",
  "type": "weight",
  "img": [
   "img/ext-rot-band-0.jpg",
   "img/ext-rot-band-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Bandı dirsek hizasında sabitle, dirseğin 90° bükülü ve gövdene yapışık olsun.",
   "Ön kolunu dışa doğru döndürerek bandı ger.",
   "Yavaşça geri gel; tekrarlar bitince kol değiştir."
  ],
  "tips": [
   "Tenisçiler için en önemli omuz koruma hareketi.",
   "Hafif direnç, yüksek tekrar (15–20)."
  ],
  "met": 3.0,
  "sub": "rotator",
  "equip": "other",
  "alt": "Band external rotation",
  "aka": [
   "dış rotasyon",
   "rotator",
   "omuz koruma"
  ]
 },
 {
  "id": "ext-rot-cable",
  "region": "omuz",
  "name": "Kablo Omuz Dış Rotasyon",
  "type": "weight",
  "img": [
   "img/ext-rot-cable-0.jpg",
   "img/ext-rot-cable-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Kabloyu dirsek hizasına ayarla, makineye yan dur.",
   "Dirseğin gövdene yapışık ve 90° bükülü; tutacağı dışa doğru döndür.",
   "Kontrollü şekilde geri gel."
  ],
  "tips": [
   "Dirseğin altına katlanmış havlu koymak formu korur.",
   "Ağırlık değil kontrol önemli."
  ],
  "met": 3.0,
  "sub": "rotator",
  "equip": "cable",
  "alt": "Cable external rotation",
  "aka": [
   "dış rotasyon kablo",
   "rotator"
  ]
 },
 {
  "id": "int-rot-band",
  "region": "omuz",
  "name": "Bantla Omuz İç Rotasyon",
  "type": "weight",
  "img": [
   "img/int-rot-band-0.jpg",
   "img/int-rot-band-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Bandı dirsek hizasında yanına sabitle, dirseğin 90° bükülü.",
   "Ön kolunu karnına doğru içe döndür.",
   "Yavaşça geri bırak."
  ],
  "tips": [
   "Dış rotasyonla birlikte yaparak omuzu dengeli güçlendir.",
   "Omzunu öne düşürme."
  ],
  "met": 3.0,
  "sub": "rotator",
  "equip": "other",
  "alt": "Band internal rotation",
  "aka": [
   "iç rotasyon",
   "rotator"
  ]
 },
 {
  "id": "band-pull-apart",
  "region": "omuz",
  "name": "Band Pull Apart",
  "type": "weight",
  "img": [
   "img/band-pull-apart-0.jpg",
   "img/band-pull-apart-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "Bandı omuz genişliğinde, kollar önde düz tut.",
   "Kürek kemiklerini sıkarak bandı göğsüne doğru iki yana aç.",
   "Kontrollü şekilde başlangıca dön."
  ],
  "tips": [
   "Arka omuz ve duruş için; ısınmada da kullanılır.",
   "Omuzlarını kulaklarına doğru kaldırma."
  ],
  "met": 3.0,
  "sub": "arka",
  "equip": "other",
  "alt": "Bant açma",
  "aka": [
   "pull apart",
   "lastik açma"
  ]
 },
 {
  "id": "biceps-curl",
  "region": "kol",
  "name": "Dumbbell Biceps Curl",
  "type": "weight",
  "img": [
   "img/biceps-curl-0.jpg",
   "img/biceps-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları avuç içleri öne bakacak şekilde tut, dirsekler gövdeye yakın.",
   "Dirsekleri sabit tutarak dambılları omuza doğru bük.",
   "Tepede biceps'i sık, yavaşça indir."
  ],
  "tips": [
   "Gövdeyle sallanma."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/biceps-curl-0.mp4",
    "poster": "vid/biceps-curl-0.jpg"
   }
  ],
  "sub": "biceps",
  "equip": "dumbbell",
  "alt": "Dambılla pazı bükme",
  "aka": [
   "biceps",
   "pazı",
   "curl",
   "kol"
  ]
 },
 {
  "id": "hammer-curl",
  "region": "kol",
  "name": "Hammer Curl",
  "type": "weight",
  "img": [
   "img/hammer-curl-0.jpg",
   "img/hammer-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Dambılları avuç içleri birbirine bakacak (çekiç) şekilde tut.",
   "Dirsekler sabit, dambılları omuza doğru kaldır.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Bilekleri bükme."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/hammer-curl-0.mp4",
    "poster": "vid/hammer-curl-0.jpg"
   }
  ],
  "sub": "biceps",
  "equip": "dumbbell",
  "alt": "Çekiç tutuş curl",
  "aka": [
   "hammer",
   "çekiç"
  ]
 },
 {
  "id": "barbell-curl",
  "region": "kol",
  "name": "Barbell Curl",
  "type": "weight",
  "img": [
   "img/barbell-curl-0.jpg",
   "img/barbell-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Barı omuz genişliğinde, avuçlar öne bakacak şekilde tut.",
   "Dirsekleri gövdene sabitleyerek barı göğsüne doğru kaldır.",
   "Yavaşça tamamen indir."
  ],
  "tips": [
   "EZ bar bileklere daha rahat gelir."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/barbell-curl-0.mp4",
    "poster": "vid/barbell-curl-0.jpg"
   }
  ],
  "sub": "biceps",
  "equip": "barbell",
  "alt": "Halterle pazı bükme",
  "aka": [
   "barbell curl",
   "biceps"
  ]
 },
 {
  "id": "preacher-curl",
  "region": "kol",
  "name": "Preacher Curl",
  "type": "weight",
  "img": [
   "img/preacher-curl-0.jpg",
   "img/preacher-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Preacher sehpasına otur, üst kollarını pede yasla.",
   "Barı avuçlar yukarı bakacak şekilde tut.",
   "Barı omuzlarına doğru kaldır, sonra kol neredeyse düzleşene kadar indir."
  ],
  "tips": [
   "Altta kolu tamamen kilitleme; tendonu korur."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/preacher-curl-0.mp4",
    "poster": "vid/preacher-curl-0.jpg"
   },
   {
    "src": "vid/preacher-curl-1.mp4",
    "poster": "vid/preacher-curl-1.jpg"
   },
   {
    "src": "vid/preacher-curl-2.mp4",
    "poster": "vid/preacher-curl-2.jpg"
   }
  ],
  "sub": "biceps",
  "equip": "barbell",
  "alt": "Scott sehpasında curl",
  "aka": [
   "scott curl",
   "preacher"
  ]
 },
 {
  "id": "triceps-pushdown",
  "region": "kol",
  "name": "Triceps Pushdown",
  "type": "weight",
  "img": [
   "img/triceps-pushdown-0.jpg",
   "img/triceps-pushdown-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makarayı yükseğe ayarla, barı avuçlar aşağı bakacak şekilde tut.",
   "Dirsekleri gövdene sabitle.",
   "Barı kolların tamamen uzanana kadar aşağı it, yavaşça geri bırak."
  ],
  "tips": [
   "Dirsekler öne-arkaya oynamasın."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/triceps-pushdown-0.mp4",
    "poster": "vid/triceps-pushdown-0.jpg"
   },
   {
    "src": "vid/triceps-pushdown-1.mp4",
    "poster": "vid/triceps-pushdown-1.jpg"
   },
   {
    "src": "vid/triceps-pushdown-2.mp4",
    "poster": "vid/triceps-pushdown-2.jpg"
   }
  ],
  "sub": "triceps",
  "equip": "cable",
  "alt": "Kabloda arka kol itiş",
  "aka": [
   "pushdown",
   "triceps",
   "arka kol"
  ]
 },
 {
  "id": "skull-crusher",
  "region": "kol",
  "name": "Skull Crusher",
  "type": "weight",
  "img": [
   "img/skull-crusher-0.jpg",
   "img/skull-crusher-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Sehpaya uzan, barı kollar düz şekilde göğsünün üzerinde tut.",
   "Üst kolları sabit tutarak barı alnına doğru indir.",
   "Dirsekten açarak barı yukarı it."
  ],
  "tips": [
   "Dirsekleri dışa açma."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/skull-crusher-0.mp4",
    "poster": "vid/skull-crusher-0.jpg"
   },
   {
    "src": "vid/skull-crusher-1.mp4",
    "poster": "vid/skull-crusher-1.jpg"
   },
   {
    "src": "vid/skull-crusher-2.mp4",
    "poster": "vid/skull-crusher-2.jpg"
   }
  ],
  "sub": "triceps",
  "equip": "barbell",
  "alt": "Yatarak alına indirme",
  "aka": [
   "skull crusher",
   "french press",
   "lying triceps"
  ]
 },
 {
  "id": "triceps-oh",
  "region": "kol",
  "name": "Overhead Triceps Extension",
  "type": "weight",
  "img": [
   "img/triceps-oh-0.jpg",
   "img/triceps-oh-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Tek dambılı iki elle, başının üstünde kollar uzanmış şekilde tut.",
   "Dirsekler yukarıyı gösterirken dambılı başının arkasına indir.",
   "Yalnızca dirsekten açarak dambılı tekrar yukarı it."
  ],
  "tips": [
   "Karnını sıkı tut."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/triceps-oh-0.mp4",
    "poster": "vid/triceps-oh-0.jpg"
   }
  ],
  "sub": "triceps",
  "equip": "dumbbell",
  "alt": "Baş üstü arka kol açma",
  "aka": [
   "overhead triceps",
   "french press"
  ]
 },
 {
  "id": "kickback",
  "region": "kol",
  "name": "Triceps Kickback",
  "type": "weight",
  "img": [
   "img/kickback-0.jpg",
   "img/kickback-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Gövdeyi öne eğ, üst kolları gövdeye paralel ve sabit tut.",
   "Dirsekten açarak dambılı geriye doğru uzat.",
   "Tepede sık, yavaşça 90°'ye dön."
  ],
  "tips": [
   "Üst kol hareket etmemeli."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/kickback-0.mp4",
    "poster": "vid/kickback-0.jpg"
   },
   {
    "src": "vid/kickback-1.mp4",
    "poster": "vid/kickback-1.jpg"
   },
   {
    "src": "vid/kickback-2.mp4",
    "poster": "vid/kickback-2.jpg"
   }
  ],
  "sub": "triceps",
  "equip": "dumbbell",
  "alt": "Arka kol geri açış",
  "aka": [
   "kickback",
   "triceps"
  ]
 },
 {
  "id": "cable-curl",
  "region": "kol",
  "name": "Kablo Biceps Curl",
  "type": "weight",
  "img": [
   "img/cable-curl-0.jpg",
   "img/cable-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Alt makaraya düz bar tak, avuçlar yukarı tut.",
   "Dirsekler sabit, barı omuzlarına doğru kaldır.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Hareket boyunca sabit gerilim sağlar."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/cable-curl-0.mp4",
    "poster": "vid/cable-curl-0.jpg"
   }
  ],
  "sub": "biceps",
  "equip": "cable",
  "alt": "Cable biceps curl",
  "aka": [
   "kablo pazı"
  ]
 },
 {
  "id": "lying-db-ext",
  "region": "kol",
  "name": "Yatarak Dumbbell Triceps Ext.",
  "type": "weight",
  "img": [
   "img/lying-db-ext-0.jpg",
   "img/lying-db-ext-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Göğüs",
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "Sehpaya uzan, dambılları kollar düz şekilde yukarıda tut.",
   "Üst kollar sabit, dambılları başının yanına indir.",
   "Dirsekten açarak yukarı it."
  ],
  "tips": [
   "Dirsekleri dışa açma."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/lying-db-ext-0.mp4",
    "poster": "vid/lying-db-ext-0.jpg"
   }
  ],
  "sub": "triceps",
  "equip": "dumbbell",
  "alt": "Lying dumbbell triceps extension",
  "aka": [
   "yatarak triceps"
  ]
 },
 {
  "id": "cable-hammer",
  "region": "kol",
  "name": "Kablo Hammer Curl (İp)",
  "type": "weight",
  "img": [
   "vid/cable-hammer-0.jpg",
   "vid/cable-hammer-0.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": null,
  "steps": [
   "Alt makaraya ip tak, uçlarından avuçlar karşılıklı tut.",
   "Dirsekler sabit, ipi omuzlarına doğru kaldır.",
   "Yavaşça indir."
  ],
  "tips": [
   "Bilekleri bükme."
  ],
  "met": 4.0,
  "videos": [
   {
    "src": "vid/cable-hammer-0.mp4",
    "poster": "vid/cable-hammer-0.jpg"
   }
  ],
  "sub": "biceps",
  "equip": "cable",
  "alt": "Rope hammer curl",
  "aka": [
   "ip hammer"
  ]
 },
 {
  "id": "concentration-curl",
  "region": "kol",
  "name": "Concentration Curl",
  "type": "weight",
  "img": [
   "img/concentration-curl-0.jpg",
   "img/concentration-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Sehpaya otur, bacakları aç; dirseğini uyluğunun iç tarafına daya.",
   "Dambılı yalnızca dirsekten bükerek omzuna doğru kaldır.",
   "Tepede sık, yavaşça indir. Seti bitirince kol değiştir."
  ],
  "tips": [
   "Üst kol hareket etmemeli."
  ],
  "met": 4.0,
  "sub": "biceps",
  "equip": "dumbbell",
  "alt": "Konsantrasyon curl",
  "aka": [
   "concentration"
  ]
 },
 {
  "id": "bench-dips",
  "region": "kol",
  "name": "Bench Dips",
  "type": "bodyweight",
  "img": [
   "img/bench-dips-0.jpg",
   "img/bench-dips-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Göğüs",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Ellerini arkandaki sehpanın kenarına koy, bacaklar önde uzanmış.",
   "Dirsekleri geriye bükerek kalçanı aşağı indir (~90°).",
   "Avuçlarından iterek yukarı çık."
  ],
  "tips": [
   "Dizleri bükersen hareket kolaylaşır."
  ],
  "met": 6.0,
  "sub": "triceps",
  "equip": "body",
  "alt": "Sehpada arka kol dips",
  "aka": [
   "bench dips",
   "sandalye dips"
  ]
 },
 {
  "id": "close-grip-bench",
  "region": "kol",
  "name": "Close-Grip Bench Press",
  "type": "weight",
  "img": [
   "img/close-grip-bench-0.jpg",
   "img/close-grip-bench-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Göğüs",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Barı omuz genişliğinde (daha dar) kavra.",
   "Dirsekleri gövdeye yakın tutarak barı göğsünün alt kısmına indir.",
   "Barı yukarı it, triceps'i sık."
  ],
  "tips": [
   "Çok dar tutuş bileği zorlar."
  ],
  "met": 6.0,
  "sub": "triceps",
  "equip": "barbell",
  "alt": "Dar tutuş göğüs presi",
  "aka": [
   "close grip",
   "dar bench"
  ]
 },
 {
  "id": "incline-curl",
  "region": "kol",
  "name": "Incline Dumbbell Curl",
  "type": "weight",
  "img": [
   "img/incline-curl-0.jpg",
   "img/incline-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Eğimli sehpaya yaslan, kollar aşağı sarkık.",
   "Dambılları omuza doğru bük.",
   "Yavaşça tamamen indir."
  ],
  "tips": [
   "Biceps'in uzun başını gerer."
  ],
  "met": 4.0,
  "sub": "biceps",
  "equip": "dumbbell",
  "alt": "Eğimli sehpada pazı",
  "aka": [
   "incline curl"
  ]
 },
 {
  "id": "ez-curl",
  "region": "kol",
  "name": "EZ Bar Curl",
  "type": "weight",
  "img": [
   "img/ez-curl-0.jpg",
   "img/ez-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "EZ barı eğimli kısımlarından tut.",
   "Dirsekler sabit, barı göğsüne doğru kaldır.",
   "Yavaşça indir."
  ],
  "tips": [
   "Bileklere düz bardan daha rahat gelir."
  ],
  "met": 4.0,
  "sub": "biceps",
  "equip": "barbell",
  "alt": "EZ barla pazı bükme",
  "aka": [
   "ez bar",
   "zigzag bar"
  ]
 },
 {
  "id": "alt-curl",
  "region": "kol",
  "name": "Dönüşümlü Dumbbell Curl",
  "type": "weight",
  "img": [
   "img/alt-curl-0.jpg",
   "img/alt-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları yanlarda tut.",
   "Bir kolu bükerken bileği dışa çevir.",
   "İndir ve diğer kolla tekrarla."
  ],
  "tips": [
   "Her kolun tekrarını ayrı say."
  ],
  "met": 4.0,
  "sub": "biceps",
  "equip": "dumbbell",
  "alt": "Alternating dumbbell curl",
  "aka": [
   "dönüşümlü curl"
  ]
 },
 {
  "id": "reverse-curl",
  "region": "kol",
  "name": "Ters Tutuş Barbell Curl",
  "type": "weight",
  "img": [
   "img/reverse-curl-0.jpg",
   "img/reverse-curl-1.jpg"
  ],
  "primary": [
   "Ön kol"
  ],
  "secondary": [
   "Biceps"
  ],
  "level": "beginner",
  "steps": [
   "Barı avuçlar aşağı bakacak şekilde tut.",
   "Dirsekler sabit, barı göğsüne kaldır.",
   "Yavaşça indir."
  ],
  "tips": [
   "Ön kol ve brachialis'i çalıştırır."
  ],
  "met": 4.0,
  "sub": "onkol",
  "equip": "barbell",
  "alt": "Reverse barbell curl",
  "aka": [
   "ters curl"
  ]
 },
 {
  "id": "rope-pushdown",
  "region": "kol",
  "name": "İpli Triceps Pushdown",
  "type": "weight",
  "img": [
   "img/rope-pushdown-0.jpg",
   "img/rope-pushdown-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Üst makaraya ip tak, iki ucundan tut.",
   "Dirsekler sabit, ipi aşağı itip uçları iki yana ayır.",
   "Yavaşça geri bırak."
  ],
  "tips": [
   "Altta triceps'i sık."
  ],
  "met": 4.0,
  "sub": "triceps",
  "equip": "cable",
  "alt": "Rope pushdown",
  "aka": [
   "ip pushdown"
  ]
 },
 {
  "id": "dips-triceps",
  "region": "kol",
  "name": "Triceps Dips",
  "type": "bodyweight",
  "img": [
   "img/dips-triceps-0.jpg",
   "img/dips-triceps-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Göğüs",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Paralel barlarda gövdeni dik tut.",
   "Dirsekleri geriye bükerek in.",
   "Kolları uzatarak yukarı it."
  ],
  "tips": [
   "Gövde dik kalırsa triceps daha çok çalışır."
  ],
  "met": 6.0,
  "sub": "triceps",
  "equip": "body",
  "alt": "Triceps dips",
  "aka": [
   "paralel arka kol"
  ]
 },
 {
  "id": "cable-oh-ext",
  "region": "kol",
  "name": "Kablo Overhead Triceps Ext.",
  "type": "weight",
  "img": [
   "img/cable-oh-ext-0.jpg",
   "img/cable-oh-ext-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makaraya sırtını dön, ipi başının arkasında tut.",
   "Kolları öne ve yukarı doğru uzat.",
   "Yavaşça geri bük."
  ],
  "tips": [
   "Triceps'in uzun başını gerer."
  ],
  "met": 4.0,
  "sub": "triceps",
  "equip": "cable",
  "alt": "Cable overhead extension",
  "aka": [
   "kablo baş üstü"
  ]
 },
 {
  "id": "wrist-curl",
  "region": "kol",
  "name": "Bilek Curl",
  "type": "weight",
  "img": [
   "img/wrist-curl-0.jpg",
   "img/wrist-curl-1.jpg"
  ],
  "primary": [
   "Ön kol"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Ön kollarını sehpaya koy, bilekler kenardan taşsın, avuçlar yukarı.",
   "Barı yalnızca bileklerini bükerek kaldır.",
   "Yavaşça indir."
  ],
  "tips": [
   "Ön kol ve kavrama gücü için."
  ],
  "met": 4.0,
  "sub": "onkol",
  "equip": "barbell",
  "alt": "Wrist curl",
  "aka": [
   "bilek",
   "ön kol"
  ]
 },
 {
  "id": "close-pushup",
  "region": "kol",
  "name": "Dar Şınav (Triceps)",
  "type": "bodyweight",
  "img": [
   "img/close-pushup-0.jpg",
   "img/close-pushup-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Göğüs",
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "Elleri göğsünün altında yakın koy.",
   "Dirsekleri gövdeye yakın tutarak in.",
   "Yeri iterek yukarı çık."
  ],
  "tips": [
   "Triceps'i hedefler."
  ],
  "met": 6.0,
  "sub": "triceps",
  "equip": "body",
  "alt": "Diamond push-up",
  "aka": [
   "dar şınav",
   "elmas şınav"
  ]
 },
 {
  "id": "reverse-wrist-curl",
  "region": "kol",
  "name": "Ters Bilek Curl",
  "type": "weight",
  "img": [
   "img/reverse-wrist-curl-0.jpg",
   "img/reverse-wrist-curl-1.jpg"
  ],
  "primary": [
   "Ön kol"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sehpanın önüne diz çök, ön kollarını sehpaya koy; bilekler kenardan taşsın, avuçlar aşağı baksın.",
   "Barı yalnızca bileklerini yukarı bükerek kaldır.",
   "Tepede kısa bir an bekle, kontrollü şekilde indir."
  ],
  "tips": [
   "Ön kolun üst kısmını çalıştırır; hafif ağırlıkla başla.",
   "Ön kollar sehpadan kalkmasın."
  ],
  "met": 3.5,
  "sub": "onkol",
  "equip": "barbell",
  "alt": "Reverse wrist curl",
  "aka": [
   "ters bilek",
   "ön kol"
  ]
 },
 {
  "id": "db-wrist-curl",
  "region": "kol",
  "name": "Dumbbell Bilek Curl",
  "type": "weight",
  "img": [
   "img/db-wrist-curl-0.jpg",
   "img/db-wrist-curl-1.jpg"
  ],
  "primary": [
   "Ön kol"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sehpaya otur, ön kollarını uyluklarına koy; avuçlar yukarı, bilekler dizlerinden taşsın.",
   "Dambılları parmak uçlarına doğru indir.",
   "Bileklerini bükerek dambılları olabildiğince yukarı kaldır, yavaşça indir."
  ],
  "tips": [
   "Hareket sadece bilekten gelsin, dirsekler sabit.",
   "Yüksek tekrar (15–20) ön kol için iyi çalışır."
  ],
  "met": 3.5,
  "sub": "onkol",
  "equip": "dumbbell",
  "alt": "Dumbbell wrist curl",
  "aka": [
   "bilek",
   "ön kol"
  ]
 },
 {
  "id": "farmers-walk",
  "region": "kol",
  "name": "Farmer's Walk (Ağırlıkla Yürüme)",
  "type": "time",
  "img": [
   "img/farmers-walk-0.jpg",
   "img/farmers-walk-1.jpg"
  ],
  "primary": [
   "Ön kol"
  ],
  "secondary": [
   "Trapez",
   "Karın",
   "Bacak"
  ],
  "level": "beginner",
  "steps": [
   "Ağır dambılları (veya farmer bar) iki yanında tut, dik dur.",
   "Omuzlar geride, karın sıkı; kısa ve hızlı adımlarla yürü.",
   "Belirlediğin süre veya mesafe bitince ağırlıkları dizlerini bükerek yere bırak."
  ],
  "tips": [
   "Kavrama, trapez ve core için en etkili hareketlerden biri.",
   "Sırtını yuvarlama, ağırlığı bacaklarla yerden al."
  ],
  "met": 6.0,
  "sub": "onkol",
  "equip": "dumbbell",
  "alt": "Farmer carry",
  "aka": [
   "çiftçi yürüyüşü",
   "taşıma",
   "kavrama"
  ]
 },
 {
  "id": "wrist-roller",
  "region": "kol",
  "name": "Bilek Silindiri (Wrist Roller)",
  "type": "weight",
  "img": [
   "img/wrist-roller-0.jpg",
   "img/wrist-roller-1.jpg"
  ],
  "primary": [
   "Ön kol"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Silindiri iki elinle tut, kollarını omuz hizasında öne uzat.",
   "Bileklerini sırayla çevirerek ipi sar, ağırlık yukarı çıksın.",
   "Ağırlık tepeye gelince ters yöne çevirerek yavaşça indir."
  ],
  "tips": [
   "İnişi de kontrollü yap; ön kolu iki yönde çalıştırır.",
   "Kollar yorulursa dirsekleri hafif bükebilirsin."
  ],
  "met": 3.5,
  "sub": "onkol",
  "equip": "other",
  "alt": "Wrist roller",
  "aka": [
   "bilek silindiri",
   "ön kol"
  ]
 },
 {
  "id": "plate-pinch",
  "region": "kol",
  "name": "Plaka Sıkıştırma (Plate Pinch)",
  "type": "time",
  "img": [
   "img/plate-pinch-0.jpg",
   "img/plate-pinch-1.jpg"
  ],
  "primary": [
   "Ön kol"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "İki plakayı düz yüzleri dışa bakacak şekilde yan yana koy.",
   "Parmak uçlarınla ve başparmağınla plakaları sıkıştırarak kaldır.",
   "Belirlediğin süre boyunca tut, kontrollü şekilde bırak."
  ],
  "tips": [
   "Parmak ve kavrama gücünü geliştirir.",
   "Hafif plakalarla başla, süreyi kademeli artır."
  ],
  "met": 3.0,
  "sub": "onkol",
  "equip": "other",
  "alt": "Plate pinch",
  "aka": [
   "plaka sıkma",
   "kavrama"
  ]
 },
 {
  "id": "crunch",
  "region": "karin",
  "name": "Crunch",
  "type": "bodyweight",
  "img": [
   "img/crunch-0.jpg",
   "img/crunch-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, dizler bükülü, ayaklar yerde.",
   "Karnını sıkarak omuzlarını ve üst sırtını yerden kaldır.",
   "Tepede kısa dur, yavaşça geri in."
  ],
  "tips": [
   "Boynundan çekme."
  ],
  "met": 3.8,
  "sub": "ust",
  "equip": "body",
  "alt": "Mekik (kısa)",
  "aka": [
   "mekik",
   "crunch",
   "karın"
  ]
 },
 {
  "id": "sit-up",
  "region": "karin",
  "name": "Sit-up",
  "type": "bodyweight",
  "img": [
   "img/sit-up-0.jpg",
   "img/sit-up-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, dizler bükülü, kollar göğsünde çapraz.",
   "Gövdeni tamamen yukarı, dizlerine doğru kaldır.",
   "Kontrollü şekilde geri uzan."
  ],
  "tips": [
   "Ayakların kalkıyorsa bir yere sabitle."
  ],
  "met": 3.8,
  "sub": "ust",
  "equip": "body",
  "alt": "Tam mekik",
  "aka": [
   "mekik",
   "sit up"
  ]
 },
 {
  "id": "plank",
  "region": "karin",
  "name": "Plank",
  "type": "time",
  "img": [
   "img/plank-0.jpg",
   "img/plank-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Dirsekler omuzların altında, ön kollar yerde.",
   "Vücudu başından topuğa düz bir çizgi halinde tut.",
   "Karnını ve kalçanı sık, nefes almaya devam et."
  ],
  "tips": [
   "Kalça düşmesin, çok da kalkmasın."
  ],
  "met": 3.8,
  "sub": "core",
  "equip": "body",
  "alt": "Plank",
  "aka": [
   "plank",
   "köprü duruş",
   "core"
  ]
 },
 {
  "id": "side-plank",
  "region": "karin",
  "name": "Yan Plank",
  "type": "time",
  "img": [
   "img/side-plank-0.jpg",
   "img/side-plank-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Yan yat, dirseğin omzunun altında, ayaklar üst üste.",
   "Kalçanı kaldırarak vücudunu düz bir çizgi yap.",
   "Süre boyunca tut; sonra diğer tarafa geç."
  ],
  "tips": [
   "Kalçanın öne veya arkaya kaçmasına izin verme."
  ],
  "met": 3.8,
  "sub": "yan",
  "equip": "body",
  "alt": "Side plank",
  "aka": [
   "yan plank",
   "oblik"
  ]
 },
 {
  "id": "leg-raise",
  "region": "karin",
  "name": "Bacak Kaldırma",
  "type": "bodyweight",
  "img": [
   "img/leg-raise-0.jpg",
   "img/leg-raise-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, eller yanlarda ya da kalçanın altında.",
   "Bacakları düz tutarak dikey olana kadar kaldır.",
   "Belini yerden ayırmadan bacakları yavaşça indir."
  ],
  "tips": [
   "Bel boşluğu açılıyorsa dizleri hafif bük."
  ],
  "met": 3.8,
  "sub": "alt",
  "equip": "body",
  "alt": "Lying leg raise",
  "aka": [
   "bacak kaldırma",
   "alt karın"
  ]
 },
 {
  "id": "hanging-leg-raise",
  "region": "karin",
  "name": "Asılı Bacak Kaldırma",
  "type": "bodyweight",
  "img": [
   "img/hanging-leg-raise-0.jpg",
   "img/hanging-leg-raise-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "expert",
  "steps": [
   "Barfiks barına tam sarkık şekilde asıl.",
   "Sallanmadan bacaklarını düz şekilde kalça hizasına (veya üstüne) kaldır.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Zor gelirse dizleri bükerek yap."
  ],
  "met": 3.8,
  "sub": "alt",
  "equip": "body",
  "alt": "Hanging leg raise",
  "aka": [
   "barda bacak kaldırma",
   "alt karın"
  ]
 },
 {
  "id": "russian-twist",
  "region": "karin",
  "name": "Russian Twist",
  "type": "weight",
  "img": [
   "img/russian-twist-0.jpg",
   "img/russian-twist-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Bel"
  ],
  "level": "intermediate",
  "steps": [
   "Yere otur, dizler bükülü, gövdeyi ~45° geriye yasla; ağırlığı göğüs önünde tut.",
   "Ayakları yerden kaldırabilirsen hareket zorlaşır.",
   "Gövdeni sağa-sola döndürerek ağırlığı iki yana götür."
  ],
  "tips": [
   "Kollarla değil gövdeyle döndür."
  ],
  "met": 3.8,
  "sub": "yan",
  "equip": "other",
  "alt": "Rus dönüşü",
  "aka": [
   "russian twist",
   "yan karın"
  ]
 },
 {
  "id": "bicycle-crunch",
  "region": "karin",
  "name": "Bicycle Crunch",
  "type": "bodyweight",
  "img": [
   "img/bicycle-crunch-0.jpg",
   "img/bicycle-crunch-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, eller başın arkasında, omuzlar yerden hafif kalkık.",
   "Sağ dirseği sol dizine yaklaştırırken sağ bacağı uzat.",
   "Taraf değiştirerek pedal çevirir gibi devam et."
  ],
  "tips": [
   "Hızdan çok dönüşe odaklan."
  ],
  "met": 3.8,
  "sub": "yan",
  "equip": "body",
  "alt": "Bisiklet mekik",
  "aka": [
   "bisiklet",
   "bicycle"
  ]
 },
 {
  "id": "mountain-climber",
  "region": "karin",
  "name": "Mountain Climber",
  "type": "time",
  "img": [
   "img/mountain-climber-0.jpg",
   "img/mountain-climber-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Göğüs",
   "Arka bacak",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Şınav başlangıç pozisyonuna geç.",
   "Bir dizini göğsüne çek, sonra hızla bacak değiştir.",
   "Kalçayı sabit tutarak koşar gibi devam et."
  ],
  "tips": [
   "Omuzlar ellerin üstünde kalsın."
  ],
  "met": 8.0,
  "sub": "core",
  "equip": "body",
  "alt": "Dağcı",
  "aka": [
   "mountain climber",
   "dağ tırmanışı"
  ]
 },
 {
  "id": "cable-crunch",
  "region": "karin",
  "name": "Cable Crunch",
  "type": "weight",
  "img": [
   "img/cable-crunch-0.jpg",
   "img/cable-crunch-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makaranın önünde diz çök, ipi başının iki yanında tut.",
   "Kalçayı sabit tutarak gövdeyi karın kaslarınla aşağı kıvır.",
   "Dirsekler uyluklara yaklaşınca yavaşça geri kalk."
  ],
  "tips": [
   "Kalçadan eğilme; hareket omurgadan."
  ],
  "met": 3.8,
  "sub": "ust",
  "equip": "cable",
  "alt": "Kabloda mekik",
  "aka": [
   "cable crunch",
   "diz çökerek mekik"
  ]
 },
 {
  "id": "reverse-crunch",
  "region": "karin",
  "name": "Ters Crunch",
  "type": "bodyweight",
  "img": [
   "img/reverse-crunch-0.jpg",
   "img/reverse-crunch-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, dizler bükülü ve havada.",
   "Kalçanı yerden kaldırarak dizlerini göğsüne çek.",
   "Yavaşça geri indir."
  ],
  "tips": [
   "Hareketi sallanmadan yap."
  ],
  "met": 3.8,
  "sub": "alt",
  "equip": "body",
  "alt": "Reverse crunch",
  "aka": [
   "ters mekik",
   "alt karın"
  ]
 },
 {
  "id": "oblique-crunch",
  "region": "karin",
  "name": "Oblik Crunch",
  "type": "bodyweight",
  "img": [
   "img/oblique-crunch-0.jpg",
   "img/oblique-crunch-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, dizler bükülü ve bir yana yatık.",
   "Omuzlarını yandaki kalçana doğru kaldır.",
   "Yavaşça in, taraf değiştir."
  ],
  "tips": [
   "Yan karın kaslarını hedefler."
  ],
  "met": 3.8,
  "sub": "yan",
  "equip": "body",
  "alt": "Oblique crunch",
  "aka": [
   "yan mekik",
   "oblik"
  ]
 },
 {
  "id": "ab-roller",
  "region": "karin",
  "name": "Ab Roller",
  "type": "bodyweight",
  "img": [
   "img/ab-roller-0.jpg",
   "img/ab-roller-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "Diz çök, tekerleği omuzlarının altında tut.",
   "Karnını sıkarak tekerleği öne yuvarla.",
   "Karın gücüyle geri çek."
  ],
  "tips": [
   "Belin çökmesine izin verme."
  ],
  "met": 3.8,
  "sub": "core",
  "equip": "other",
  "alt": "Karın tekerleği",
  "aka": [
   "ab wheel",
   "tekerlek"
  ]
 },
 {
  "id": "decline-crunch",
  "region": "karin",
  "name": "Decline Crunch",
  "type": "bodyweight",
  "img": [
   "img/decline-crunch-0.jpg",
   "img/decline-crunch-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Decline sehpaya ayaklarını sabitleyerek uzan.",
   "Omuzlarını kaldırarak karnını sık.",
   "Yavaşça geri in."
  ],
  "tips": [
   "Eğim arttıkça zorlaşır."
  ],
  "met": 3.8,
  "sub": "ust",
  "equip": "body",
  "alt": "Eğimli sehpada mekik",
  "aka": [
   "decline"
  ]
 },
 {
  "id": "side-bend",
  "region": "karin",
  "name": "Dumbbell Yan Eğilme",
  "type": "weight",
  "img": [
   "img/side-bend-0.jpg",
   "img/side-bend-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Bir elinde dambıl, dik dur.",
   "Gövdeni dambıl tarafına doğru yana eğ.",
   "Karşı yan kaslarla dik konuma dön."
  ],
  "tips": [
   "Öne-arkaya eğilme."
  ],
  "met": 3.8,
  "sub": "yan",
  "equip": "dumbbell",
  "alt": "Dumbbell side bend",
  "aka": [
   "yana eğilme",
   "oblik"
  ]
 },
 {
  "id": "knee-raise",
  "region": "karin",
  "name": "Paralel Barda Diz Çekme",
  "type": "bodyweight",
  "img": [
   "img/knee-raise-0.jpg",
   "img/knee-raise-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Paralel barlarda kollarınla gövdeni taşı.",
   "Dizlerini göğsüne doğru çek.",
   "Yavaşça indir."
  ],
  "tips": [
   "Sallanma."
  ],
  "met": 3.8,
  "sub": "alt",
  "equip": "body",
  "alt": "Captain's chair knee raise",
  "aka": [
   "diz çekme",
   "alt karın"
  ]
 },
 {
  "id": "dead-bug",
  "region": "karin",
  "name": "Dead Bug",
  "type": "bodyweight",
  "img": [
   "img/dead-bug-0.jpg",
   "img/dead-bug-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, kollar yukarıda, dizler 90° havada.",
   "Bir kolu ve karşı bacağı yere doğru uzat.",
   "Başlangıca dön, taraf değiştir."
  ],
  "tips": [
   "Belin yerden kalkmasın."
  ],
  "met": 3.8,
  "sub": "core",
  "equip": "body",
  "alt": "Ölü böcek",
  "aka": [
   "dead bug",
   "core"
  ]
 },
 {
  "id": "ab-machine",
  "region": "karin",
  "name": "Makine Crunch",
  "type": "weight",
  "img": [
   "img/ab-machine-0.jpg",
   "img/ab-machine-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Makineye otur, tutamakları ya da pedleri kavra.",
   "Gövdeni karın kaslarınla öne kıvır.",
   "Yavaşça geri gel."
  ],
  "tips": [
   "Kollarla çekme."
  ],
  "met": 3.8,
  "sub": "ust",
  "equip": "machine",
  "alt": "Ab crunch machine",
  "aka": [
   "karın makinesi"
  ]
 },
 {
  "id": "mb-twist",
  "region": "karin",
  "name": "Sağlık Topu Rotasyon Pası",
  "type": "weight",
  "img": [
   "img/mb-twist-0.jpg",
   "img/mb-twist-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Omuz",
   "Bel"
  ],
  "level": "beginner",
  "steps": [
   "Partnerinle sırt sırta veya yan yana dur, top sende.",
   "Gövdeni döndürerek topu partnerine ver.",
   "Ters yönden döndürerek topu geri al; yön değiştir."
  ],
  "tips": [
   "Forehand ve backhand'deki gövde rotasyonunu güçlendirir.",
   "Dönüş kalçadan başlasın, sadece kollarla verme."
  ],
  "met": 5.0,
  "sub": "yan",
  "equip": "other",
  "alt": "Medicine ball rotation pass",
  "aka": [
   "sağlık topu",
   "rotasyon"
  ]
 },
 {
  "id": "overhead-slam",
  "region": "karin",
  "name": "Sağlık Topu Yere Vurma",
  "type": "weight",
  "img": [
   "img/overhead-slam-0.jpg",
   "img/overhead-slam-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Sırt",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Topu başının üstüne kaldır, parmak uçlarına yüksel.",
   "Karın kaslarınla gücü yaratarak topu önüne, yere sertçe vur.",
   "Topu dizlerini bükerek al ve tekrarla."
  ],
  "tips": [
   "Servis ve smaçtaki gücün temelidir.",
   "Sıçrayan top kullanma; yüzüne gelebilir."
  ],
  "met": 7.0,
  "sub": "core",
  "equip": "other",
  "alt": "Medicine ball slam",
  "aka": [
   "top vurma",
   "slam"
  ]
 },
 {
  "id": "pallof-press",
  "region": "karin",
  "name": "Pallof Press",
  "type": "weight",
  "img": [
   "img/pallof-press-0.jpg",
   "img/pallof-press-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Kabloyu göğüs hizasına ayarla, makineye yan dur ve tutacağı göğsünde tut.",
   "Kolları öne uzatırken gövdenin dönmesine izin verme.",
   "2 sn tut, göğsüne geri getir; tekrarlar bitince taraf değiştir."
  ],
  "tips": [
   "Rotasyona direnç gösteren core gücü kazandırır.",
   "Kalça ve omuzlar hep önde kalsın."
  ],
  "met": 4.0,
  "sub": "core",
  "equip": "cable",
  "alt": "Rotasyon önleyici pres",
  "aka": [
   "pallof",
   "anti rotasyon"
  ]
 },
 {
  "id": "smith-incline-bench",
  "region": "gogus",
  "name": "Smith Makinede Eğimli Göğüs Presi",
  "type": "weight",
  "img": [
   "img/smith-incline-bench-0.jpg",
   "img/smith-incline-bench-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Eğimli sehpayı (30–45°) Smith makinesinin altına yerleştir; bar üst göğsünün hizasına gelsin.",
   "Barı omuz genişliğinden biraz geniş kavra, bileğini çevirip kilidi aç.",
   "Barı kontrollü şekilde üst göğsüne indir.",
   "Dirsekleri kilitlemeden barı yukarı it."
  ],
  "tips": [
   "Kürek kemiklerini sehpaya bastır, omuzlarını öne yuvarlama.",
   "Set bitince barı çevirip kancaya oturt."
  ],
  "met": 5.5,
  "sub": "ust",
  "equip": "smith",
  "alt": "Smith Machine Incline Bench Press",
  "en": "Smith Machine Incline Bench Press",
  "aka": [
   "incline bench smith",
   "smith egimli gogus presi",
   "smith incline",
   "smith machine incline bench press",
   "üst göğüs smith"
  ]
 },
 {
  "id": "incline-machine-press",
  "region": "gogus",
  "name": "Makinede Eğimli Göğüs Presi",
  "type": "weight",
  "img": [
   "img/incline-machine-press-0.jpg",
   "img/incline-machine-press-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğu, tutacaklar üst göğsünün hizasına gelecek şekilde ayarla.",
   "Sırtını pede yasla, kürek kemiklerini geriye sıkıştır ve tutacakları kavra.",
   "Tutacakları yukarı-ileri doğru it, dirsekleri kilitleme.",
   "Ağırlığı kontrollü şekilde başlangıca geri getir."
  ],
  "tips": [
   "Omuzlarını pedden ayırma.",
   "Ağırlık plakalarını set bitene kadar birbirine değdirme."
  ],
  "met": 5,
  "sub": "ust",
  "equip": "machine",
  "alt": "Incline Machine Chest Press",
  "en": "Incline Machine Chest Press",
  "aka": [
   "hammer incline press",
   "incline machine chest press",
   "incline machine press",
   "makinede egimli gogus presi",
   "üst göğüs makine"
  ]
 },
 {
  "id": "smith-bench",
  "region": "gogus",
  "name": "Smith Makinede Göğüs Presi",
  "type": "weight",
  "img": [
   "img/smith-bench-0.jpg",
   "img/smith-bench-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Düz sehpayı Smith makinesinin altına yerleştir; bar göğsünün orta hizasına gelsin.",
   "Barı omuz genişliğinden biraz geniş kavra, bileğini çevirip kilidi aç.",
   "Barı kontrollü şekilde göğsünün ortasına indir.",
   "Ayaklarını yere basıp barı yukarı it."
  ],
  "tips": [
   "Kalçanı sehpadan kaldırma.",
   "Güvenlik durdurucularını göğüs hizasının biraz altına ayarla."
  ],
  "met": 5.5,
  "sub": "orta",
  "equip": "smith",
  "alt": "Smith Machine Bench Press",
  "en": "Smith Machine Bench Press",
  "aka": [
   "smith bench",
   "smith bench press",
   "smith gogus presi",
   "smith machine bench press",
   "smith makinede bench"
  ]
 },
 {
  "id": "seated-cable-fly",
  "region": "gogus",
  "name": "Oturarak Kablo Göğüs Açma",
  "type": "weight",
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Sehpayı iki makaranın ortasına koy, makaraları omuz hizasına ayarla.",
   "Sırtını sehpaya yasla, tutacakları kavra ve kollarını dirsekler hafif bükük şekilde yana aç.",
   "Kollarını geniş bir yay çizerek göğsünün önünde birleştir.",
   "Göğsünde gerilme hissedene kadar kontrollü şekilde geri aç."
  ],
  "tips": [
   "Dirsek açını hareket boyunca sabit tut.",
   "Omuzlarını öne yuvarlama, göğsünü dik tut."
  ],
  "met": 4,
  "sub": "orta",
  "equip": "cable",
  "alt": "Seated Cable Chest Fly",
  "en": "Seated Cable Chest Fly",
  "aka": [
   "kablo gogus acma",
   "oturarak cable fly",
   "oturarak kablo fly",
   "seated cable chest fly",
   "seated cable fly"
  ]
 },
 {
  "id": "knee-pushup",
  "region": "gogus",
  "name": "Diz Üstü Şınav",
  "type": "bodyweight",
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Triceps",
   "Omuz",
   "Karın"
  ],
  "level": "beginner",
  "steps": [
   "Dizlerinin üzerine çök, ellerini omuz genişliğinden biraz geniş yere koy.",
   "Dizden başa kadar vücudunu düz bir çizgide tut, karnını sık.",
   "Dirseklerini bükerek göğsünü yere yaklaştır.",
   "Yeri iterek kollarını uzat."
  ],
  "tips": [
   "Kalçanı havaya dikme ya da belini çökertme.",
   "Dizlerinin altına mat koy."
  ],
  "met": 3.8,
  "sub": "orta",
  "equip": "body",
  "alt": "Kneeling Push-Up",
  "en": "Kneeling Push-Up",
  "aka": [
   "diz ustu sinav",
   "dizde şınav",
   "knee push up",
   "kneeling push-up",
   "kolay sinav",
   "kolay şınav"
  ]
 },
 {
  "id": "cable-chest-press",
  "region": "gogus",
  "name": "Kabloda Göğüs Presi",
  "type": "weight",
  "img": [
   "img/cable-chest-press-0.jpg",
   "img/cable-chest-press-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Makaraları göğüs hizasına ayarla, sırtını makineye dön ve tutacakları kavra.",
   "Bir adım öne çık, bir ayağını öne al; ellerin göğsünün yanında, dirseklerin bükülü olsun.",
   "Tutacakları öne doğru itip göğsünün önünde birbirine yaklaştır.",
   "Kontrollü şekilde başlangıca dön."
  ],
  "tips": [
   "Gövdeni sabit tut, belinden öne eğilme.",
   "Kürek kemiklerini geride tut."
  ],
  "met": 5,
  "sub": "orta",
  "equip": "cable",
  "alt": "Cable Chest Press",
  "en": "Cable Chest Press",
  "aka": [
   "ayakta kablo pres",
   "cable chest press",
   "kablo press",
   "kabloda gogus presi"
  ]
 },
 {
  "id": "weighted-pushup",
  "region": "gogus",
  "name": "Ağırlıklı Şınav",
  "type": "bodyweight",
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Triceps",
   "Omuz",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Şınav pozisyonu al; ağırlık plakasını sırtının üst kısmına koydur ya da ağırlık yeleği giy.",
   "Vücudunu baştan topuğa düz tut, karnını ve kalçanı sık.",
   "Dirseklerini gövdene ~45° açıyla bükerek göğsünü yere yaklaştır.",
   "Yeri güçlü şekilde iterek kollarını uzat."
  ],
  "tips": [
   "Plakayı bele değil kürek kemiklerinin üzerine yerleştir.",
   "Belin çökmeye başlarsa ağırlığı azalt."
  ],
  "met": 6,
  "sub": "orta",
  "equip": "body",
  "alt": "Weighted Push-Up",
  "en": "Weighted Push-Up",
  "aka": [
   "agirlikli sinav",
   "plakalı şınav",
   "weighted push up",
   "weighted push-up",
   "yelekli şınav"
  ]
 },
 {
  "id": "deficit-pushup",
  "region": "gogus",
  "name": "Derin Şınav (Yükseltili)",
  "type": "bodyweight",
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Triceps",
   "Omuz",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Ellerini iki plakanın, şınav barının ya da dambılın üzerine koyup şınav pozisyonu al.",
   "Vücudunu düz tut, karnını sık.",
   "Göğsünü ellerinin seviyesinin altına inecek kadar kontrollü indir.",
   "Yeri iterek kollarını uzat."
  ],
  "tips": [
   "Omzunda ağrı hissedersen derinliği azalt.",
   "Dirseklerini yana tam açma."
  ],
  "met": 5.5,
  "sub": "orta",
  "equip": "body",
  "alt": "Deficit Push-Up",
  "en": "Deficit Push-Up",
  "aka": [
   "deficit push up",
   "deficit push-up",
   "derin sinav",
   "derin şınav",
   "yukseltili sinav",
   "şınav barı"
  ]
 },
 {
  "id": "trx-chest-press",
  "region": "gogus",
  "name": "TRX Göğüs Presi",
  "type": "bodyweight",
  "img": [
   "img/trx-chest-press-0.jpg",
   "img/trx-chest-press-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Triceps",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "TRX'e sırtını dön, tutacakları kavra ve kollarını göğüs hizasında öne uzat.",
   "Ayaklarını geriye alıp vücudunu düz bir çizgide öne doğru eğ.",
   "Dirseklerini bükerek göğsünü ellerinin hizasına indir.",
   "Tutacakları iterek kollarını uzat."
  ],
  "tips": [
   "Ayaklarını ne kadar geriye alırsan hareket o kadar zorlaşır.",
   "Belini çökertme, karnını sıkı tut."
  ],
  "met": 5.5,
  "sub": "orta",
  "equip": "trx",
  "alt": "TRX Chest Press",
  "en": "TRX Chest Press",
  "aka": [
   "askıda şınav",
   "trx chest press",
   "trx gogus presi",
   "trx press",
   "trx push up",
   "trx şınav"
  ]
 },
 {
  "id": "band-chest-fly",
  "region": "gogus",
  "name": "Bantla Göğüs Açma",
  "type": "weight",
  "img": [
   "img/band-chest-fly-0.jpg",
   "img/band-chest-fly-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Bandı göğüs hizasında sağlam bir yere bağla, sırtını bağlantı noktasına dön.",
   "Uçları kavra, bir adım öne çık ve kollarını dirsekler hafif bükük şekilde yana aç.",
   "Kollarını geniş bir yay çizerek göğsünün önünde birleştir.",
   "Kontrollü şekilde geri aç."
  ],
  "tips": [
   "Bandın sağlam sabitlendiğinden emin ol.",
   "Dirsek açını sabit tut."
  ],
  "met": 3.5,
  "sub": "orta",
  "equip": "band",
  "alt": "Resistance Band Chest Fly",
  "en": "Resistance Band Chest Fly",
  "aka": [
   "band fly",
   "bantla gogus acma",
   "direnç bandı fly",
   "lastik fly",
   "lastikle göğüs açma",
   "resistance band chest fly"
  ]
 },
 {
  "id": "pushup-plus",
  "region": "gogus",
  "name": "Şınav Plus (Kürek Kemiği İtişi)",
  "type": "bodyweight",
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz",
   "Karın"
  ],
  "level": "beginner",
  "steps": [
   "Kolların düz, vücudun baştan topuğa tek çizgi olacak şekilde şınav pozisyonu al.",
   "Dirseklerini bükmeden kürek kemiklerini birbirine yaklaştırıp göğsünü biraz indir.",
   "Yeri iterek kürek kemiklerini birbirinden uzaklaştır, üst sırtını tavana doğru yuvarla.",
   "Tepede bir an bekle ve tekrarla."
  ],
  "tips": [
   "Hareket yalnızca kürek kemiklerinden gelsin, dirsekler düz kalsın.",
   "Boynunu omuzlarının arasına gömme."
  ],
  "met": 3.5,
  "sub": "orta",
  "equip": "body",
  "alt": "Push-Up Plus",
  "en": "Push-Up Plus",
  "aka": [
   "kurek kemigi sinavi",
   "push up plus",
   "push-up plus",
   "serratus şınavı",
   "sinav plus",
   "skapula şınavı"
  ]
 },
 {
  "id": "assisted-dip",
  "region": "gogus",
  "name": "Destekli Dips (Makine)",
  "type": "weight",
  "primary": [
   "Göğüs",
   "Triceps"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Destek ağırlığını seç, tutacakları kavra ve dizlerini pedin üzerine koy.",
   "Kollarını uzat, gövdeni hafifçe öne eğ.",
   "Dirseklerini bükerek üst kolların yere paralel olana kadar alçal.",
   "Tutacakları iterek kollarını uzat."
  ],
  "tips": [
   "Seçtiğin ağırlık arttıkça hareket kolaylaşır.",
   "Omuzlarını kulaklarına doğru çekme."
  ],
  "met": 5,
  "sub": "alt",
  "equip": "machine",
  "alt": "Assisted Dip (Machine)",
  "en": "Assisted Dip (Machine)",
  "aka": [
   "assisted dip",
   "assisted dip (machine)",
   "destekli dips",
   "dips makinesi",
   "makinede dips",
   "yardımlı dips"
  ]
 },
 {
  "id": "high-low-cable-fly",
  "region": "gogus",
  "name": "Üst Makara Göğüs Çaprazı",
  "type": "weight",
  "img": [
   "img/high-low-cable-fly-0.jpg",
   "img/high-low-cable-fly-1.jpg"
  ],
  "primary": [
   "Göğüs"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Makaraları en üst konuma ayarla, tutacakları kavra ve bir adım öne çık.",
   "Gövdeni hafifçe öne eğ, dirseklerini hafif bükük tut.",
   "Kollarını yukarıdan aşağıya yay çizerek kalça hizasında birleştir.",
   "Göğsünde gerilme hissedene kadar kontrollü şekilde geri aç."
  ],
  "tips": [
   "Alt göğsünü sık, hareketi omuzlarınla yapma.",
   "Dirsek açını sabit tut."
  ],
  "met": 4,
  "sub": "alt",
  "equip": "cable",
  "alt": "High-to-Low Cable Fly",
  "en": "High-to-Low Cable Fly",
  "aka": [
   "alt göğüs kablo",
   "cable crossover",
   "high to low fly",
   "high-to-low cable fly",
   "kablo çapraz",
   "ust makara gogus caprazi"
  ]
 },
 {
  "id": "weighted-dip",
  "region": "gogus",
  "name": "Ağırlıklı Dips",
  "type": "bodyweight",
  "primary": [
   "Göğüs",
   "Triceps"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "expert",
  "steps": [
   "Ağırlık kemerine plaka tak ya da ayaklarının arasına dambıl sıkıştır, paralel barlara çık.",
   "Kollarını uzat, gövdeni hafifçe öne eğ.",
   "Dirseklerini bükerek omuzların dirsek hizasına gelene kadar kontrollü alçal.",
   "Barları iterek kollarını uzat."
  ],
  "tips": [
   "Önce kendi vücut ağırlığınla temiz tekrar yapabildiğinden emin ol.",
   "Omzunda ağrı olursa derinliği azalt."
  ],
  "met": 7,
  "sub": "alt",
  "equip": "body",
  "alt": "Weighted Chest Dip",
  "en": "Weighted Chest Dip",
  "aka": [
   "agirlikli dips",
   "kemerli dips",
   "paralel bar ağırlıklı",
   "weighted chest dip",
   "weighted dip"
  ]
 },
 {
  "id": "neutral-pullup",
  "region": "sirt",
  "name": "Paralel Tutuş Barfiks",
  "type": "bodyweight",
  "img": [
   "img/neutral-pullup-0.jpg",
   "img/neutral-pullup-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt",
   "Ön kol"
  ],
  "level": "intermediate",
  "steps": [
   "Paralel tutacakları avuç içlerin birbirine bakacak şekilde kavra ve asıl.",
   "Kürek kemiklerini aşağı çek, göğsünü yukarı kaldır.",
   "Dirseklerini gövdene doğru çekerek çenen tutacakların üstüne gelene kadar yüksel.",
   "Kollarını tamamen uzatana kadar kontrollü in."
  ],
  "tips": [
   "Sallanma ve bacaklarından hız alma.",
   "Bilek ve dirsek için en rahat barfiks tutuşudur."
  ],
  "met": 7,
  "sub": "kanat",
  "equip": "body",
  "alt": "Neutral-Grip Pull-Up",
  "en": "Neutral-Grip Pull-Up",
  "aka": [
   "hammer barfiks",
   "neutral grip pull up",
   "neutral-grip pull-up",
   "nötr tutuş barfiks",
   "paralel tutus barfiks",
   "çekiç tutuş barfiks"
  ]
 },
 {
  "id": "one-arm-pulldown",
  "region": "sirt",
  "name": "Tek Kol Lat Çekiş",
  "type": "weight",
  "img": [
   "img/one-arm-pulldown-0.jpg",
   "img/one-arm-pulldown-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "Üst makaraya tek tutacak tak, dizlerini pedin altına sabitle.",
   "Tutacağı tek elle kavra, kolunu tamamen yukarı uzat.",
   "Dirseğini aşağı ve gövdenin yanına doğru çek.",
   "Kolunu kontrollü şekilde tekrar yukarı uzat."
  ],
  "tips": [
   "Gövdeni yana büküp ağırlığı kaçırma.",
   "Tepede kanadının esnemesine izin ver."
  ],
  "met": 4.5,
  "sub": "kanat",
  "equip": "cable",
  "alt": "Single-Arm Lat Pulldown",
  "en": "Single-Arm Lat Pulldown",
  "aka": [
   "single arm pulldown",
   "single-arm lat pulldown",
   "tek kol kanat çekiş",
   "tek kol lat cekis",
   "tek kol pulldown"
  ]
 },
 {
  "id": "underhand-pulldown",
  "region": "sirt",
  "name": "Ters Tutuş Lat Çekiş",
  "type": "weight",
  "img": [
   "img/underhand-pulldown-0.jpg",
   "img/underhand-pulldown-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "Dizlerini pedin altına sabitle, barı omuz genişliğinde avuç içlerin sana bakacak şekilde tut.",
   "Göğsünü dik tut, hafifçe geriye yaslan.",
   "Dirseklerini gövdenin yanına doğru çekerek barı üst göğsüne indir.",
   "Kollarını kontrollü şekilde tamamen uzat."
  ],
  "tips": [
   "Gövdeni sallayarak ağırlığı çekme.",
   "Dirsekler gövdeye yakın insin."
  ],
  "met": 5,
  "sub": "kanat",
  "equip": "cable",
  "alt": "Underhand Lat Pulldown",
  "en": "Underhand Lat Pulldown",
  "aka": [
   "chin up pulldown",
   "supine pulldown",
   "ters pulldown",
   "ters tutus lat cekis",
   "underhand lat pulldown",
   "underhand pulldown"
  ]
 },
 {
  "id": "machine-pulldown",
  "region": "sirt",
  "name": "Makinede Lat Çekiş",
  "type": "weight",
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğu ayarla, dizlerini pedin altına sabitle ve üstteki tutacakları kavra.",
   "Göğsünü dik tut, kürek kemiklerini aşağı çek.",
   "Dirseklerini aşağı ve gövdenin yanına doğru çekerek tutacakları omuz hizasına indir.",
   "Kollarını kontrollü şekilde tamamen uzat."
  ],
  "tips": [
   "Kalçanı koltuktan kaldırma.",
   "İstersen kolları tek tek çalıştırabilirsin."
  ],
  "met": 5,
  "sub": "kanat",
  "equip": "machine",
  "alt": "Machine Lat Pulldown (Plate-Loaded)",
  "en": "Machine Lat Pulldown (Plate-Loaded)",
  "aka": [
   "hammer pulldown",
   "iso lateral pulldown",
   "machine lat pulldown (plate-loaded)",
   "machine pulldown",
   "makinede lat cekis",
   "plakalı lat çekiş"
  ]
 },
 {
  "id": "wide-neutral-pulldown",
  "region": "sirt",
  "name": "Geniş Paralel Tutuş Lat Çekiş",
  "type": "weight",
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "Üst makaraya geniş paralel tutuşlu barı tak, dizlerini pedin altına sabitle.",
   "Tutacakları avuç içlerin birbirine bakacak şekilde kavra.",
   "Dirseklerini aşağı ve yana çekerek barı üst göğsüne indir; kürek kemiklerini sık.",
   "Kollarını kontrollü şekilde tamamen uzat."
  ],
  "tips": [
   "Barı göğsüne çek, gövdeni aşırı geriye yatırma."
  ],
  "met": 5,
  "sub": "kanat",
  "equip": "cable",
  "alt": "Wide Neutral-Grip Lat Pulldown",
  "en": "Wide Neutral-Grip Lat Pulldown",
  "aka": [
   "genis paralel tutus lat cekis",
   "mag grip pulldown",
   "neutral grip pulldown",
   "nötr tutuş pulldown",
   "wide neutral-grip lat pulldown"
  ]
 },
 {
  "id": "band-pullup",
  "region": "sirt",
  "name": "Bant Destekli Barfiks",
  "type": "bodyweight",
  "img": [
   "img/band-pullup-0.jpg",
   "img/band-pullup-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt"
  ],
  "level": "beginner",
  "steps": [
   "Direnç bandını barfiks barına düğümle, bir dizini ya da ayağını bandın içine yerleştir.",
   "Barı omuz genişliğinden biraz geniş, üstten kavra ve asıl.",
   "Dirseklerini aşağı çekerek çenen barın üstüne gelene kadar yüksel.",
   "Kollarını tamamen uzatana kadar kontrollü in."
  ],
  "tips": [
   "Güçlendikçe daha ince banda geç.",
   "Banda girip çıkarken dikkat et, bant geri fırlayabilir."
  ],
  "met": 5.5,
  "sub": "kanat",
  "equip": "band",
  "alt": "Band-Assisted Pull-Up",
  "en": "Band-Assisted Pull-Up",
  "aka": [
   "band assisted pull up",
   "band-assisted pull-up",
   "bant destekli barfiks",
   "bantlı barfiks",
   "lastikli barfiks",
   "yardımlı barfiks"
  ]
 },
 {
  "id": "weighted-pullup",
  "region": "sirt",
  "name": "Ağırlıklı Barfiks",
  "type": "bodyweight",
  "img": [
   "img/weighted-pullup-0.jpg",
   "img/weighted-pullup-1.jpg"
  ],
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Orta sırt",
   "Ön kol"
  ],
  "level": "expert",
  "steps": [
   "Ağırlık kemerine plaka tak ya da ayaklarının arasına dambıl sıkıştır.",
   "Barı omuz genişliğinden biraz geniş, üstten kavra ve asıl.",
   "Kürek kemiklerini aşağı çek, çenen barın üstüne gelene kadar yüksel.",
   "Kollarını tamamen uzatana kadar kontrollü in."
  ],
  "tips": [
   "Sallanmadan, tam hareket açıklığıyla çalış.",
   "Ağırlığı küçük adımlarla artır."
  ],
  "met": 8,
  "sub": "kanat",
  "equip": "body",
  "alt": "Weighted Pull-Up",
  "en": "Weighted Pull-Up",
  "aka": [
   "agirlikli barfiks",
   "ağırlıklı pull up",
   "kemerli barfiks",
   "weighted pull up",
   "weighted pull-up"
  ]
 },
 {
  "id": "machine-pullover",
  "region": "sirt",
  "name": "Makinede Pullover",
  "type": "weight",
  "primary": [
   "Latissimus"
  ],
  "secondary": [
   "Göğüs",
   "Triceps"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğu, omuzların makinenin dönme ekseniyle aynı hizaya gelecek şekilde ayarla ve kemeri bağla.",
   "Dirseklerini pedlere yerleştir, barı kavra.",
   "Dirseklerinle bastırarak barı yay çizip karnına kadar indir.",
   "Kolların başının üstüne gelene kadar kontrollü geri bırak."
  ],
  "tips": [
   "Ellerinle değil dirseklerinle it.",
   "Belini koltuktan ayırma."
  ],
  "met": 4.5,
  "sub": "kanat",
  "equip": "machine",
  "alt": "Machine Pullover",
  "en": "Machine Pullover",
  "aka": [
   "machine pullover",
   "makinede pullover",
   "nautilus pullover",
   "pullover makinesi"
  ]
 },
 {
  "id": "chest-supported-row",
  "region": "sirt",
  "name": "Göğüs Destekli Dambıl Kürek",
  "type": "weight",
  "img": [
   "img/chest-supported-row-0.jpg",
   "img/chest-supported-row-1.jpg"
  ],
  "primary": [
   "Orta sırt",
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Eğimli sehpaya (30–45°) yüzüstü uzan, göğsünü pede daya.",
   "Dambılları avuç içlerin birbirine bakacak şekilde tut, kollarını aşağı sarkıt.",
   "Dirseklerini geriye çekerek dambılları kalçana doğru kaldır; kürek kemiklerini sık.",
   "Kollarını kontrollü şekilde tamamen uzat."
  ],
  "tips": [
   "Göğsünü sehpadan kaldırma.",
   "Bele yük bindirmediği için bel hassasiyetinde iyi bir seçenektir."
  ],
  "met": 5,
  "sub": "orta",
  "equip": "dumbbell",
  "alt": "Chest-Supported Dumbbell Row",
  "en": "Chest-Supported Dumbbell Row",
  "aka": [
   "chest supported row",
   "chest-supported dumbbell row",
   "dumbbell row",
   "eğimli sehpada kürek",
   "gogus destekli dambil kurek",
   "incline dumbbell row"
  ]
 },
 {
  "id": "machine-row",
  "region": "sirt",
  "name": "Makinede Kürek",
  "type": "weight",
  "img": [
   "img/machine-row-0.jpg",
   "img/machine-row-1.jpg"
  ],
  "primary": [
   "Orta sırt",
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğu, tutacaklar göğüs hizasına gelecek şekilde ayarla ve göğsünü pede daya.",
   "Tutacakları kavra, kollarını tamamen uzat.",
   "Dirseklerini geriye çekerek tutacakları gövdene yaklaştır; kürek kemiklerini sık.",
   "Kollarını kontrollü şekilde uzat."
  ],
  "tips": [
   "Göğsünü pedden ayırıp geriye yaslanma.",
   "Omuzlarını kulaklarına çekme."
  ],
  "met": 5,
  "sub": "orta",
  "equip": "machine",
  "alt": "Seated Machine Row",
  "en": "Seated Machine Row",
  "aka": [
   "hammer row",
   "machine row",
   "makinede kurek",
   "oturarak kürek makine",
   "seated machine row",
   "seated row makine"
  ]
 },
 {
  "id": "high-row",
  "region": "sirt",
  "name": "Makinede Yüksek Kürek",
  "type": "weight",
  "img": [
   "img/high-row-0.jpg",
   "img/high-row-1.jpg"
  ],
  "primary": [
   "Latissimus",
   "Orta sırt"
  ],
  "secondary": [
   "Biceps",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğu ayarla, dizlerini pedin altına sabitle ve yukarıdaki tutacakları kavra.",
   "Göğsünü pede daya, kollarını tamamen yukarı uzat.",
   "Dirseklerini aşağı ve geriye çekerek tutacakları üst göğsünün yanına getir.",
   "Kollarını kontrollü şekilde tekrar yukarı uzat."
  ],
  "tips": [
   "Gövdeni geriye savurma.",
   "Kolları tek tek de çalıştırabilirsin."
  ],
  "met": 5,
  "sub": "orta",
  "equip": "machine",
  "alt": "Iso-Lateral High Row",
  "en": "Iso-Lateral High Row",
  "aka": [
   "hammer high row",
   "high row",
   "iso lateral high row",
   "iso-lateral high row",
   "makinede yuksek kurek",
   "yüksek row"
  ]
 },
 {
  "id": "chest-supported-tbar",
  "region": "sirt",
  "name": "Göğüs Destekli T-Bar Kürek",
  "type": "weight",
  "img": [
   "img/chest-supported-tbar-0.jpg",
   "img/chest-supported-tbar-1.jpg"
  ],
  "primary": [
   "Orta sırt",
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Omuz",
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Basamağa çık, göğsünü pede daya ve tutacakları kavra.",
   "Barı askıdan kaldır, kollarını tamamen uzat.",
   "Dirseklerini geriye çekerek barı göğsüne doğru kaldır; kürek kemiklerini sık.",
   "Barı kontrollü şekilde indir."
  ],
  "tips": [
   "Göğsünü pedden kaldırma.",
   "Boynunu geriye kırma, bakışın yere dönük olsun."
  ],
  "met": 5.5,
  "sub": "orta",
  "equip": "machine",
  "alt": "Chest-Supported T-Bar Row",
  "en": "Chest-Supported T-Bar Row",
  "aka": [
   "chest supported t-bar",
   "chest-supported t-bar row",
   "gogus destekli t-bar kurek",
   "lying t-bar row",
   "t bar row makine",
   "t-bar"
  ]
 },
 {
  "id": "wide-cable-row",
  "region": "sirt",
  "name": "Geniş Tutuş Kablo Kürek",
  "type": "weight",
  "primary": [
   "Orta sırt"
  ],
  "secondary": [
   "Latissimus",
   "Omuz",
   "Biceps"
  ],
  "level": "beginner",
  "steps": [
   "Alt makaraya geniş barı tak, ayaklarını platforma yerleştir ve dizlerini hafif bük.",
   "Barı omuz genişliğinden geniş, üstten kavra; sırtını dik tut.",
   "Dirseklerini yana açarak barı alt göğsüne çek; kürek kemiklerini sık.",
   "Kollarını kontrollü şekilde tamamen uzat."
  ],
  "tips": [
   "Gövdeni ileri geri sallama.",
   "Omuzlarını kulaklarına çekme."
  ],
  "met": 5,
  "sub": "orta",
  "equip": "cable",
  "alt": "Wide-Grip Seated Cable Row",
  "en": "Wide-Grip Seated Cable Row",
  "aka": [
   "genis tutus kablo kurek",
   "geniş bar kürek",
   "geniş seated row",
   "wide grip cable row",
   "wide-grip seated cable row"
  ]
 },
 {
  "id": "pendlay-row",
  "region": "sirt",
  "name": "Pendlay Kürek (Yerden)",
  "type": "weight",
  "primary": [
   "Orta sırt",
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Bel",
   "Arka bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Halter yerdeyken ayaklarını kalça genişliğinde aç, kalçadan eğil; gövden yere paralel olsun.",
   "Barı omuz genişliğinden biraz geniş, üstten kavra.",
   "Barı patlayıcı şekilde yerden alt göğsüne çek, gövdeni sabit tut.",
   "Barı yere geri bırak ve her tekrara durarak yerden başla."
  ],
  "tips": [
   "Gövdeni kaldırarak ağırlığı çalma.",
   "Belini düz, karnını sıkı tut."
  ],
  "met": 6.5,
  "sub": "orta",
  "equip": "barbell",
  "alt": "Pendlay Row",
  "en": "Pendlay Row",
  "aka": [
   "barbell row",
   "dead stop row",
   "pendlay kurek",
   "pendlay row",
   "yerden halter kürek"
  ]
 },
 {
  "id": "seal-row",
  "region": "sirt",
  "name": "Sehpada Yüzüstü Halter Kürek",
  "type": "weight",
  "img": [
   "img/seal-row-0.jpg",
   "img/seal-row-1.jpg"
  ],
  "primary": [
   "Orta sırt",
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Omuz",
   "Trapez"
  ],
  "level": "intermediate",
  "steps": [
   "Yüksek düz sehpaya yüzüstü uzan; halter sehpanın altında, kolların aşağı sarkık olsun.",
   "Barı omuz genişliğinden biraz geniş, üstten kavra.",
   "Dirseklerini geriye çekerek barı sehpanın altına değene kadar kaldır.",
   "Kollarını kontrollü şekilde tamamen uzat."
  ],
  "tips": [
   "Göğsünü ve çeneni sehpadan kaldırma.",
   "Bacaklarınla hız alma."
  ],
  "met": 5.5,
  "sub": "orta",
  "equip": "barbell",
  "alt": "Seal Row",
  "en": "Seal Row",
  "aka": [
   "prone row",
   "seal kürek",
   "seal row",
   "sehpada yuzustu halter kurek",
   "yüzüstü kürek"
  ]
 },
 {
  "id": "meadows-row",
  "region": "sirt",
  "name": "Meadows Kürek (Landmine)",
  "type": "weight",
  "primary": [
   "Latissimus",
   "Orta sırt"
  ],
  "secondary": [
   "Biceps",
   "Omuz",
   "Ön kol"
  ],
  "level": "intermediate",
  "steps": [
   "Halterin bir ucunu landmine aparatına ya da köşeye sabitle, diğer ucuna plaka tak.",
   "Bara dik açıyla dur, bara yakın ayağını geriye al ve kalçadan eğil; boştaki dirseğini öndeki dizine daya.",
   "Barın kalın ucunu üstten kavra, dirseğini yana açarak barı kalçana doğru çek.",
   "Kolunu kontrollü şekilde uzat, kanadının esnemesine izin ver."
  ],
  "tips": [
   "Küçük çaplı plaka kullanırsan hareket açıklığın artar.",
   "Barın ucu kalın olduğu için kayış (strap) kullanabilirsin."
  ],
  "met": 5.5,
  "sub": "orta",
  "equip": "barbell",
  "alt": "Meadows Row",
  "en": "Meadows Row",
  "aka": [
   "landmine row",
   "landmine tek kol kürek",
   "meadows kurek",
   "meadows row"
  ]
 },
 {
  "id": "smith-row",
  "region": "sirt",
  "name": "Smith Makinede Eğilerek Kürek",
  "type": "weight",
  "img": [
   "img/smith-row-0.jpg",
   "img/smith-row-1.jpg"
  ],
  "primary": [
   "Orta sırt",
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Bel",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Barı diz hizasının biraz altına ayarla, ayaklarını omuz genişliğinde aç.",
   "Kalçadan eğil, sırtını düz tut ve barı omuz genişliğinden biraz geniş, üstten kavra.",
   "Kilidi aç, dirseklerini geriye çekerek barı karnına doğru çek.",
   "Barı kontrollü şekilde kollar uzayana kadar indir."
  ],
  "tips": [
   "Belini yuvarlama.",
   "Gövde açını hareket boyunca sabit tut."
  ],
  "met": 5.5,
  "sub": "orta",
  "equip": "smith",
  "alt": "Smith Machine Bent-Over Row",
  "en": "Smith Machine Bent-Over Row",
  "aka": [
   "smith bent over row",
   "smith kurek",
   "smith machine bent-over row",
   "smith makinede egilerek kurek",
   "smith row"
  ]
 },
 {
  "id": "trx-row",
  "region": "sirt",
  "name": "TRX Kürek",
  "type": "bodyweight",
  "img": [
   "img/trx-row-0.jpg",
   "img/trx-row-1.jpg"
  ],
  "primary": [
   "Orta sırt",
   "Latissimus"
  ],
  "secondary": [
   "Biceps",
   "Omuz",
   "Karın"
  ],
  "level": "beginner",
  "steps": [
   "TRX'e yüzünü dön, tutacakları kavra ve kolların uzayana kadar geriye yaslan.",
   "Vücudunu baştan topuğa düz tut, topukların yerde olsun.",
   "Dirseklerini geriye çekerek göğsünü tutacaklara yaklaştır; kürek kemiklerini sık.",
   "Kollarını kontrollü şekilde uzat."
  ],
  "tips": [
   "Ayaklarını ne kadar öne alırsan hareket o kadar zorlaşır.",
   "Kalçanı düşürme."
  ],
  "met": 5,
  "sub": "orta",
  "equip": "trx",
  "alt": "TRX Row",
  "en": "TRX Row",
  "aka": [
   "askıda kürek",
   "suspension row",
   "trx kurek",
   "trx row",
   "trx çekiş"
  ]
 },
 {
  "id": "smith-shrug",
  "region": "sirt",
  "name": "Smith Makinede Omuz Silkme",
  "type": "weight",
  "primary": [
   "Trapez"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Barı uyluk ortası hizasına ayarla, omuz genişliğinde üstten kavra ve kilidi aç.",
   "Kolların düz, sırtın dik dur.",
   "Omuzlarını kulaklarına doğru dümdüz yukarı çek.",
   "Tepede bir an sık, kontrollü şekilde indir."
  ],
  "tips": [
   "Omuzlarını döndürme, yalnızca yukarı-aşağı hareket et.",
   "Dirseklerini bükerek ağırlığı çekme."
  ],
  "met": 4,
  "sub": "trapez",
  "equip": "smith",
  "alt": "Smith Machine Shrug",
  "en": "Smith Machine Shrug",
  "aka": [
   "shrug",
   "smith machine shrug",
   "smith omuz silkme",
   "smith shrug",
   "smith trapez"
  ]
 },
 {
  "id": "scapular-pullup",
  "region": "sirt",
  "name": "Kürek Kemiği Barfiksi",
  "type": "bodyweight",
  "img": [
   "img/scapular-pullup-0.jpg",
   "img/scapular-pullup-1.jpg"
  ],
  "primary": [
   "Trapez",
   "Latissimus"
  ],
  "secondary": [
   "Orta sırt",
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Barfiks barını omuz genişliğinden biraz geniş, üstten kavra ve kolların düz asıl.",
   "Dirseklerini bükmeden kürek kemiklerini aşağı ve geriye çek; göğsün biraz yükselsin.",
   "Tepede bir an bekle.",
   "Omuzlarını kontrollü şekilde gevşetip tam asılmaya dön."
  ],
  "tips": [
   "Hareket kısa ve kontrollü olsun, kollar hep düz kalsın.",
   "Barfikse başlamadan önce iyi bir ısınma ve hazırlık hareketidir."
  ],
  "met": 3.5,
  "sub": "trapez",
  "equip": "body",
  "alt": "Scapular Pull-Up",
  "en": "Scapular Pull-Up",
  "aka": [
   "kurek kemigi barfiksi",
   "omuz çekişi",
   "scap pull up",
   "scapular pull up",
   "scapular pull-up",
   "skapula barfiks"
  ]
 },
 {
  "id": "neck-curl",
  "region": "sirt",
  "name": "Yatarak Boyun Bükme",
  "type": "weight",
  "img": [
   "img/neck-curl-0.jpg",
   "img/neck-curl-1.jpg"
  ],
  "primary": [
   "Boyun"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Düz sehpaya sırtüstü uzan; başın ve boynun sehpanın ucundan dışarıda kalsın.",
   "Havluya sardığın hafif bir plakayı alnına koy ve iki elinle sabitle.",
   "Başını kontrollü şekilde geriye doğru indir.",
   "Çeneni göğsüne doğru çekerek başını kaldır."
  ],
  "tips": [
   "Çok hafif ağırlıkla başla, ani hareket yapma.",
   "Boynunda ağrı ya da uyuşma olursa bırak."
  ],
  "met": 3,
  "sub": "trapez",
  "equip": "other",
  "alt": "Lying Neck Curl",
  "en": "Lying Neck Curl",
  "aka": [
   "boyun bukme",
   "boyun curl",
   "boyun fleksiyonu",
   "lying neck curl",
   "neck curl",
   "yatarak boyun bukme"
  ]
 },
 {
  "id": "neck-extension",
  "region": "sirt",
  "name": "Yatarak Boyun Ekstansiyonu",
  "type": "weight",
  "img": [
   "img/neck-extension-0.jpg",
   "img/neck-extension-1.jpg"
  ],
  "primary": [
   "Boyun"
  ],
  "secondary": [
   "Trapez"
  ],
  "level": "intermediate",
  "steps": [
   "Düz sehpaya yüzüstü uzan; başın ve boynun sehpanın ucundan dışarıda kalsın.",
   "Havluya sardığın hafif bir plakayı başının arkasına koy ve iki elinle sabitle.",
   "Çeneni göğsüne doğru kontrollü şekilde indir.",
   "Başını yukarı kaldırıp boynunu omurganla aynı hizaya getir."
  ],
  "tips": [
   "Çok hafif ağırlıkla başla, ani hareket yapma.",
   "Başını aşırı geriye atma."
  ],
  "met": 3,
  "sub": "trapez",
  "equip": "other",
  "alt": "Lying Neck Extension",
  "en": "Lying Neck Extension",
  "aka": [
   "boyun ekstansiyonu",
   "boyun germe ağırlıklı",
   "ense çalışması",
   "lying neck extension",
   "neck extension",
   "yatarak boyun ekstansiyonu"
  ]
 },
 {
  "id": "superman",
  "region": "sirt",
  "name": "Süpermen",
  "type": "bodyweight",
  "img": [
   "img/superman-0.jpg",
   "img/superman-1.jpg"
  ],
  "primary": [
   "Bel"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Mata yüzüstü uzan, kollarını başının ilerisine uzat.",
   "Kollarını, göğsünü ve bacaklarını aynı anda yerden kaldır.",
   "Tepede 1–2 saniye bekle; belini ve kalçanı sık.",
   "Kontrollü şekilde yere in."
  ],
  "tips": [
   "Boynunu geriye kırma, bakışın yere dönük olsun.",
   "Hızlı yaylanma yapma."
  ],
  "met": 3,
  "sub": "bel",
  "equip": "body",
  "alt": "Superman",
  "en": "Superman",
  "aka": [
   "bel hareketi",
   "superman",
   "supermen",
   "süpermen",
   "yüzüstü bel kaldırma"
  ]
 },
 {
  "id": "machine-back-ext",
  "region": "sirt",
  "name": "Makinede Bel Ekstansiyonu",
  "type": "weight",
  "primary": [
   "Bel"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Makineye otur, sırtının üst kısmını pede yasla ve ayaklarını platforma sabitle.",
   "Kollarını göğsünde çaprazla ya da tutacakları kavra.",
   "Belinden geriye doğru iterek gövdeni kontrollü şekilde düzleştir.",
   "Yavaşça öne dönerek başlangıca gel."
  ],
  "tips": [
   "Hareketi savurarak yapma.",
   "Sonda belini aşırı geriye bükme."
  ],
  "met": 4,
  "sub": "bel",
  "equip": "machine",
  "alt": "Machine Back Extension",
  "en": "Machine Back Extension",
  "aka": [
   "back extension machine",
   "bel makinesi",
   "lower back machine",
   "machine back extension",
   "makinede bel ekstansiyonu"
  ]
 },
 {
  "id": "reverse-hyper",
  "region": "sirt",
  "name": "Ters Hiperekstansiyon",
  "type": "weight",
  "img": [
   "img/reverse-hyper-0.jpg",
   "img/reverse-hyper-1.jpg"
  ],
  "primary": [
   "Kalça",
   "Bel"
  ],
  "secondary": [
   "Arka bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Makinenin pedine yüzüstü uzan; kalçan pedin ucunda, bacakların aşağı sarkık olsun.",
   "Tutacakları kavra, ayak bileklerini kayışa ya da pedin arkasına yerleştir.",
   "Kalçanı sıkarak bacaklarını gövdenle aynı hizaya gelene kadar geriye kaldır.",
   "Bacaklarını kontrollü şekilde indir."
  ],
  "tips": [
   "Bacaklarını savurma, belini aşırı bükme.",
   "Hareketi kalçandan başlat."
  ],
  "met": 4.5,
  "sub": "bel",
  "equip": "machine",
  "alt": "Reverse Hyperextension",
  "en": "Reverse Hyperextension",
  "aka": [
   "reverse hyper",
   "reverse hyperextension",
   "ters hiperekstansiyon",
   "ters hyper"
  ]
 },
 {
  "id": "smith-shoulder-press",
  "region": "omuz",
  "name": "Smith Makinede Omuz Presi",
  "type": "weight",
  "img": [
   "img/smith-shoulder-press-0.jpg",
   "img/smith-shoulder-press-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Triceps",
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Dik sehpayı Smith makinesinin altına yerleştir; bar yüzünün hemen önünden insin.",
   "Barı omuz genişliğinden biraz geniş kavra, kilidi aç.",
   "Barı kontrollü şekilde çene hizasına indir.",
   "Barı başının üstüne doğru it, dirsekleri kilitleme."
  ],
  "tips": [
   "Belini sehpadan ayırıp aşırı kavis yapma.",
   "Barı ensenin arkasına indirme."
  ],
  "met": 5.5,
  "sub": "on",
  "equip": "smith",
  "alt": "Smith Machine Shoulder Press",
  "en": "Smith Machine Shoulder Press",
  "aka": [
   "smith machine shoulder press",
   "smith military press",
   "smith omuz presi",
   "smith overhead press",
   "smith shoulder press"
  ]
 },
 {
  "id": "landmine-press",
  "region": "omuz",
  "name": "Landmine Omuz Presi",
  "type": "weight",
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Göğüs",
   "Triceps",
   "Karın"
  ],
  "level": "beginner",
  "steps": [
   "Halterin bir ucunu landmine aparatına ya da köşeye sabitle, diğer ucunu tek elle omuz hizasında tut.",
   "Ayaklarını omuz genişliğinde aç ya da bir ayağını geriye al; karnını sık.",
   "Barı yukarı ve ileri doğru kolun uzayana kadar it.",
   "Kontrollü şekilde omzuna geri indir."
  ],
  "tips": [
   "Belini geriye bükme, kaburgalarını aşağıda tut.",
   "Baş üstü preste omzu rahatsız olanlar için iyi bir seçenektir."
  ],
  "met": 5.5,
  "sub": "on",
  "equip": "barbell",
  "alt": "Landmine Press",
  "en": "Landmine Press",
  "aka": [
   "köşe presi",
   "landmine omuz presi",
   "landmine press",
   "tek kol landmine"
  ]
 },
 {
  "id": "one-arm-db-press",
  "region": "omuz",
  "name": "Tek Kol Dambıl Omuz Presi",
  "type": "weight",
  "img": [
   "img/one-arm-db-press-0.jpg",
   "img/one-arm-db-press-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Triceps",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Dambılı tek elle omuz hizasına getir; avuç için öne ya da içe baksın.",
   "Boştaki elini beline koy ya da sabit bir yere tutun, karnını sık.",
   "Dambılı başının üstüne doğru kolun uzayana kadar it.",
   "Kontrollü şekilde omuz hizasına indir."
  ],
  "tips": [
   "Gövdeni yana eğme.",
   "Belini aşırı kavislendirme."
  ],
  "met": 5,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "One-Arm Dumbbell Shoulder Press",
  "en": "One-Arm Dumbbell Shoulder Press",
  "aka": [
   "one arm shoulder press",
   "one-arm dumbbell shoulder press",
   "tek kol dambil omuz presi",
   "tek kol overhead press",
   "tek kol shoulder press"
  ]
 },
 {
  "id": "cable-front-raise",
  "region": "omuz",
  "name": "Kabloda Öne Kaldırma",
  "type": "weight",
  "img": [
   "img/cable-front-raise-0.jpg",
   "img/cable-front-raise-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Göğüs"
  ],
  "level": "beginner",
  "steps": [
   "Makarayı en alta ayarla, sırtını makineye dön ve tutacağı tek elle üstten kavra.",
   "Kolunu uyluğunun önünde, dirseğin hafif bükük tut.",
   "Kolunu öne doğru omuz hizasına kadar kaldır.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Gövdenle sallanma.",
   "Omuz hizasının üstüne çıkmana gerek yok."
  ],
  "met": 3.5,
  "sub": "on",
  "equip": "cable",
  "alt": "Cable Front Raise",
  "en": "Cable Front Raise",
  "aka": [
   "cable front raise",
   "front raise kablo",
   "kablo ön omuz",
   "kabloda one kaldirma"
  ]
 },
 {
  "id": "pike-pushup",
  "region": "omuz",
  "name": "Pike Şınav",
  "type": "bodyweight",
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Triceps",
   "Göğüs"
  ],
  "level": "intermediate",
  "steps": [
   "Şınav pozisyonundan kalçanı yukarı kaldır; vücudun ters V şeklini alsın.",
   "Ellerin omuz genişliğinden biraz geniş, bacakların mümkün olduğunca düz olsun.",
   "Dirseklerini bükerek başının tepesini ellerinin biraz önüne, yere doğru indir.",
   "Yeri iterek kollarını uzat."
  ],
  "tips": [
   "Ayaklarını bir yükseltiye koyarsan hareket zorlaşır.",
   "Dirseklerini yana tam açma."
  ],
  "met": 5.5,
  "sub": "on",
  "equip": "body",
  "alt": "Pike Push-Up",
  "en": "Pike Push-Up",
  "aka": [
   "omuz sinavi",
   "omuz şınavı",
   "pike push up",
   "pike push-up",
   "pike sinav",
   "ters v şınav"
  ]
 },
 {
  "id": "machine-lateral-raise",
  "region": "omuz",
  "name": "Makinede Yana Açış",
  "type": "weight",
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğu, omuzların makinenin dönme ekseniyle aynı hizaya gelecek şekilde ayarla.",
   "Kollarını pedlerin iç tarafına yerleştir, tutacakları kavra.",
   "Dirseklerinle iterek kollarını yana doğru omuz hizasına kadar kaldır.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Omuzlarını kulaklarına çekme.",
   "Gövdeni sallayarak hız alma."
  ],
  "met": 3.5,
  "sub": "yan",
  "equip": "machine",
  "alt": "Machine Lateral Raise",
  "en": "Machine Lateral Raise",
  "aka": [
   "lateral raise makinesi",
   "machine lateral raise",
   "makinede yana acis",
   "yan omuz makinesi"
  ]
 },
 {
  "id": "cable-y-raise",
  "region": "omuz",
  "name": "Kabloda Y Kaldırış",
  "type": "weight",
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Trapez",
   "Orta sırt"
  ],
  "level": "intermediate",
  "steps": [
   "İki makarayı en alta ayarla, ortada dur ve tutacakları çapraz kavra (sağ el sol makarayı, sol el sağ makarayı).",
   "Kolların önünde çapraz, dirseklerin hafif bükük dur.",
   "Kollarını yukarı ve yana doğru açarak başının üstünde Y şekli oluştur.",
   "Kontrollü şekilde başlangıca indir."
  ],
  "tips": [
   "Hafif ağırlık seç, belini geriye bükme.",
   "Omuzlarını kulaklarına çekmeden kaldır."
  ],
  "met": 3.5,
  "sub": "yan",
  "equip": "cable",
  "alt": "Cable Y-Raise",
  "en": "Cable Y-Raise",
  "aka": [
   "cable y raise",
   "cable y-raise",
   "kablo y açış",
   "kabloda y kaldiris",
   "y raise"
  ]
 },
 {
  "id": "leaning-lateral-raise",
  "region": "omuz",
  "name": "Yaslanarak Tek Kol Yana Açış",
  "type": "weight",
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Trapez"
  ],
  "level": "intermediate",
  "steps": [
   "Bir elinle direğe ya da makineye tutun, ayaklarını direğin dibine koy ve gövdeni yana doğru yasla.",
   "Diğer elinde dambılı uyluğunun yanında, kolun aşağı sarkık tut.",
   "Dirseğin hafif bükük, kolunu yana doğru omuz hizasına kadar kaldır.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Yaslanmak hareket açıklığını artırır; normalden hafif ağırlık seç.",
   "Gövdenle savurma."
  ],
  "met": 3.5,
  "sub": "yan",
  "equip": "dumbbell",
  "alt": "Leaning Dumbbell Lateral Raise",
  "en": "Leaning Dumbbell Lateral Raise",
  "aka": [
   "eğik yana açış",
   "leaning dumbbell lateral raise",
   "leaning lateral raise",
   "tek kol lateral raise",
   "yaslanarak yana acis"
  ]
 },
 {
  "id": "band-lateral-raise",
  "region": "omuz",
  "name": "Bantla Yana Açış",
  "type": "weight",
  "img": [
   "img/band-lateral-raise-0.jpg",
   "img/band-lateral-raise-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Bandın ortasına iki ayağınla bas, uçlarını iki elinle kavra.",
   "Dik dur, kolların yanda ve dirseklerin hafif bükük olsun.",
   "Kollarını yana doğru omuz hizasına kadar kaldır.",
   "Bandın çekişine direnerek kontrollü indir."
  ],
  "tips": [
   "Omuzlarını kulaklarına çekme.",
   "Bandı kısaltarak direnci artırabilirsin."
  ],
  "met": 3,
  "sub": "yan",
  "equip": "band",
  "alt": "Resistance Band Lateral Raise",
  "en": "Resistance Band Lateral Raise",
  "aka": [
   "band lateral raise",
   "bantla yana acis",
   "direnç bandı lateral raise",
   "lastikle yana açış",
   "resistance band lateral raise"
  ]
 },
 {
  "id": "cable-upright-row",
  "region": "omuz",
  "name": "Kabloda Dik Çekiş",
  "type": "weight",
  "img": [
   "img/cable-upright-row-0.jpg",
   "img/cable-upright-row-1.jpg"
  ],
  "primary": [
   "Omuz",
   "Trapez"
  ],
  "secondary": [
   "Biceps",
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Alt makaraya düz bar ya da ip tak, omuz genişliğinden biraz dar üstten kavra.",
   "Dik dur, kolların uzun ve bar uyluklarının önünde olsun.",
   "Dirseklerini yukarı ve yana açarak barı göğüs hizasına çek.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Dirseklerini omuz hizasının üstüne çıkarma.",
   "Omzunda sıkışma hissedersen tutuşu genişlet."
  ],
  "met": 4.5,
  "sub": "yan",
  "equip": "cable",
  "alt": "Cable Upright Row",
  "en": "Cable Upright Row",
  "aka": [
   "cable upright row",
   "kablo çeneye çekiş",
   "kabloda dik cekis",
   "upright row"
  ]
 },
 {
  "id": "incline-reverse-fly",
  "region": "omuz",
  "name": "Eğimli Sehpada Arka Omuz Açış",
  "type": "weight",
  "img": [
   "img/incline-reverse-fly-0.jpg",
   "img/incline-reverse-fly-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Orta sırt",
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Eğimli sehpaya (30–45°) yüzüstü uzan, göğsünü pede daya.",
   "Dambılları avuç içlerin birbirine bakacak şekilde tut, kollarını aşağı sarkıt.",
   "Dirseklerin hafif bükük, kollarını yana doğru omuz hizasına kadar aç.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Hafif ağırlık seç, savurma.",
   "Göğsünü sehpadan kaldırma."
  ],
  "met": 3.5,
  "sub": "arka",
  "equip": "dumbbell",
  "alt": "Chest-Supported Reverse Fly",
  "en": "Chest-Supported Reverse Fly",
  "aka": [
   "arka omuz açış",
   "chest supported reverse fly",
   "chest-supported reverse fly",
   "egimli sehpada arka omuz acis",
   "rear delt fly",
   "reverse fly"
  ]
 },
 {
  "id": "rear-delt-row",
  "region": "omuz",
  "name": "Dambılla Arka Omuz Kürek",
  "type": "weight",
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Orta sırt",
   "Trapez",
   "Biceps"
  ],
  "level": "intermediate",
  "steps": [
   "Dambılları al, kalçadan eğil; gövden yere neredeyse paralel, sırtın düz olsun.",
   "Dambılları üstten tutuşla omuzlarının altında tut.",
   "Dirseklerini yana açarak (gövdeye ~70–90°) dambılları göğüs hizasına çek.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Normal kürekten daha hafif ağırlık kullan.",
   "Dirseklerin gövdeye yaklaşırsa yük kanada kayar."
  ],
  "met": 4.5,
  "sub": "arka",
  "equip": "dumbbell",
  "alt": "Dumbbell Rear Delt Row",
  "en": "Dumbbell Rear Delt Row",
  "aka": [
   "arka omuz row",
   "dambilla arka omuz kurek",
   "dumbbell rear delt row",
   "geniş dirsek kürek",
   "rear delt row"
  ]
 },
 {
  "id": "band-face-pull",
  "region": "omuz",
  "name": "Bantla Yüze Çekiş",
  "type": "weight",
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Orta sırt",
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Bandı yüz hizasında sağlam bir yere bağla, uçlarını iki elinle kavra.",
   "Kolların uzun, bant gergin olacak kadar geriye adım at.",
   "Dirseklerini yüksek tutarak bandı yüzüne doğru çek, ellerini kulaklarının yanına ayır.",
   "Kürek kemiklerini sık, kontrollü geri bırak."
  ],
  "tips": [
   "Belini geriye bükme.",
   "Isınmada yüksek tekrarla yapılabilir."
  ],
  "met": 3,
  "sub": "arka",
  "equip": "band",
  "alt": "Banded Face Pull",
  "en": "Banded Face Pull",
  "aka": [
   "band face pull",
   "banded face pull",
   "bantla yuze cekis",
   "direnç bandı face pull",
   "lastikle face pull"
  ]
 },
 {
  "id": "side-lying-ext-rot",
  "region": "omuz",
  "name": "Yan Yatarak Dambıl Dış Rotasyon",
  "type": "weight",
  "img": [
   "img/side-lying-ext-rot-0.jpg",
   "img/side-lying-ext-rot-1.jpg"
  ],
  "primary": [
   "Omuz"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Yan yat, üstteki elinde hafif bir dambıl tut; dirseğin 90° bükülü ve gövdene yapışık olsun.",
   "Ön kolun karnının önünde, yere doğru dursun.",
   "Dirseğini gövdenden ayırmadan ön kolunu yukarı doğru döndür.",
   "Kontrollü şekilde başlangıca indir."
  ],
  "tips": [
   "Çok hafif ağırlık yeterlidir (1–3 kg).",
   "Dirseğinle gövden arasına katlanmış havlu koyabilirsin."
  ],
  "met": 2.5,
  "sub": "rotator",
  "equip": "dumbbell",
  "alt": "Side-Lying Dumbbell External Rotation",
  "en": "Side-Lying Dumbbell External Rotation",
  "aka": [
   "dış rotasyon dambıl",
   "external rotation",
   "rotator cuff",
   "side lying external rotation",
   "side-lying dumbbell external rotation",
   "yan yatarak dis rotasyon"
  ]
 },
 {
  "id": "int-rot-cable",
  "region": "omuz",
  "name": "Kablo Omuz İç Rotasyon",
  "type": "weight",
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Göğüs"
  ],
  "level": "beginner",
  "steps": [
   "Makarayı dirsek hizasına ayarla, makineye yan dön ve tutacağı makineye yakın elinle kavra.",
   "Dirseğini 90° bük ve gövdene yapıştır; ön kolun makaraya doğru baksın.",
   "Dirseğini ayırmadan ön kolunu karnına doğru içe döndür.",
   "Kontrollü şekilde başlangıca dön."
  ],
  "tips": [
   "Hafif ağırlık kullan, gövdeni döndürme.",
   "Dirseğinle gövden arasına katlanmış havlu koyabilirsin."
  ],
  "met": 2.5,
  "sub": "rotator",
  "equip": "cable",
  "alt": "Cable Internal Rotation",
  "en": "Cable Internal Rotation",
  "aka": [
   "cable internal rotation",
   "internal rotation",
   "iç rotasyon",
   "kablo ic rotasyon",
   "rotator cuff kablo"
  ]
 },
 {
  "id": "ext-rot-9090",
  "region": "omuz",
  "name": "Dambılla 90 Derece Dış Rotasyon",
  "type": "weight",
  "primary": [
   "Omuz"
  ],
  "secondary": [
   "Trapez"
  ],
  "level": "intermediate",
  "steps": [
   "Hafif dambılları al; üst kollarını yana, omuz hizasına kaldır ve dirseklerini 90° bük.",
   "Ön kolların öne, yere paralel baksın.",
   "Dirseklerinin yerini değiştirmeden ön kollarını yukarı, dikey konuma döndür.",
   "Kontrollü şekilde yere paralel konuma indir."
  ],
  "tips": [
   "Çok hafif ağırlık kullan (1–3 kg).",
   "Dirseklerin omuz hizasının altına düşmesin."
  ],
  "met": 3,
  "sub": "rotator",
  "equip": "dumbbell",
  "alt": "Dumbbell 90/90 External Rotation",
  "en": "Dumbbell 90/90 External Rotation",
  "aka": [
   "90 derece dis rotasyon",
   "90/90 external rotation",
   "9090 rotasyon",
   "dumbbell 90/90 external rotation",
   "dış rotasyon",
   "rotator cuff dambıl"
  ]
 },
 {
  "id": "bayesian-curl",
  "region": "kol",
  "name": "Arkadan Kablo Pazı Bükme (Bayesian)",
  "type": "weight",
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "intermediate",
  "steps": [
   "Makarayı en alta ayarla, tutacağı tek elle kavra ve sırtını makineye dön.",
   "Bir adım öne çık; kolun gövdenin biraz gerisinde, uzun kalsın.",
   "Dirseğini sabit tutarak tutacağı omzuna doğru bük.",
   "Kolunu kontrollü şekilde arkaya doğru tamamen uzat."
  ],
  "tips": [
   "Dirseğin öne kaymasın, gövdenin gerisinde kalsın.",
   "Altta pazının gerildiğini hisset."
  ],
  "met": 3.5,
  "sub": "biceps",
  "equip": "cable",
  "alt": "Bayesian Cable Curl",
  "en": "Bayesian Cable Curl",
  "aka": [
   "arkadan kablo curl",
   "bayesian cable curl",
   "bayesian curl",
   "bayesian kablo pazi bukme",
   "behind body cable curl",
   "kablo curl"
  ]
 },
 {
  "id": "machine-curl",
  "region": "kol",
  "name": "Makinede Pazı Bükme",
  "type": "weight",
  "img": [
   "img/machine-curl-0.jpg",
   "img/machine-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğu, üst kolların pede tam oturacak şekilde ayarla.",
   "Tutacakları alttan kavra, kollarını uzat.",
   "Dirseklerini bükerek tutacakları omuzlarına doğru çek.",
   "Kontrollü şekilde indir, dirsekleri tam kilitleme."
  ],
  "tips": [
   "Dirseklerini pedden kaldırma.",
   "Omuzlarını öne yuvarlama."
  ],
  "met": 3.5,
  "sub": "biceps",
  "equip": "machine",
  "alt": "Machine Biceps Curl",
  "en": "Machine Biceps Curl",
  "aka": [
   "biceps makinesi",
   "machine biceps curl",
   "machine curl",
   "makine curl",
   "makinede pazi bukme",
   "pazı makinesi"
  ]
 },
 {
  "id": "db-preacher-curl",
  "region": "kol",
  "name": "Scott Sehpasında Dambıl Pazı Bükme",
  "type": "weight",
  "img": [
   "img/db-preacher-curl-0.jpg",
   "img/db-preacher-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Scott sehpasına otur, tek kolunun arkasını pede yasla ve dambılı alttan kavra.",
   "Kolunu neredeyse tamamen uzatana kadar kontrollü indir.",
   "Üst kolunu pedden ayırmadan dambılı omzuna doğru bük.",
   "Tepede pazını sık ve diğer kolla tekrarla."
  ],
  "tips": [
   "Altta dirseğini sertçe kilitleme.",
   "Omzunu öne düşürerek ağırlığı çalma."
  ],
  "met": 3.5,
  "sub": "biceps",
  "equip": "dumbbell",
  "alt": "Dumbbell Preacher Curl",
  "en": "Dumbbell Preacher Curl",
  "aka": [
   "dumbbell preacher curl",
   "preacher curl",
   "scott curl",
   "scott dambil curl",
   "tek kol scott"
  ]
 },
 {
  "id": "spider-curl",
  "region": "kol",
  "name": "Örümcek Curl (Yüzüstü Eğimli)",
  "type": "weight",
  "img": [
   "img/spider-curl-0.jpg",
   "img/spider-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "intermediate",
  "steps": [
   "Eğimli sehpaya (45°) yüzüstü uzan, göğsünü pede daya.",
   "Dambılları alttan kavra, kollarını yere dik şekilde aşağı sarkıt.",
   "Üst kollarını sabit tutarak dambılları omuzlarına doğru bük.",
   "Kollarını kontrollü şekilde tamamen uzat."
  ],
  "tips": [
   "Dirseklerini geriye çekme, üst kol yere dik kalsın.",
   "Sallanmadan, tepede pazını sık."
  ],
  "met": 3.5,
  "sub": "biceps",
  "equip": "dumbbell",
  "alt": "Spider Curl",
  "en": "Spider Curl",
  "aka": [
   "eğimli sehpada yüzüstü curl",
   "orumcek curl",
   "prone incline curl",
   "spider curl",
   "yüzüstü curl"
  ]
 },
 {
  "id": "one-arm-cable-curl",
  "region": "kol",
  "name": "Tek Kol Kablo Pazı Bükme",
  "type": "weight",
  "img": [
   "img/one-arm-cable-curl-0.jpg",
   "img/one-arm-cable-curl-1.jpg"
  ],
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Makarayı en alta ayarla, tek tutacağı avucun yukarı bakacak şekilde kavra ve makinenin önünde dik dur.",
   "Dirseğini gövdene yapıştır, kolun aşağıda tam uzasın.",
   "Üst kolunu sabit tutarak tutacağı omzuna doğru bük ve pazını sık.",
   "Kontrollü şekilde indir; seti bitirince kol değiştir."
  ],
  "tips": [
   "Dirseği öne kaydırma, gövdeyi sallama."
  ],
  "met": 3.5,
  "sub": "biceps",
  "equip": "cable",
  "alt": "Single-Arm Cable Curl",
  "en": "Single-Arm Cable Curl",
  "aka": [
   "one arm cable curl",
   "single arm cable curl",
   "single-arm cable curl",
   "tek kol kablo curl",
   "tek kol kablo pazi bukme"
  ]
 },
 {
  "id": "high-cable-curl",
  "region": "kol",
  "name": "Üst Makarada Çift Kol Pazı Bükme",
  "type": "weight",
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol",
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "İki makarayı omuz hizasının biraz üstüne ayarla ve ortada durup tutacakları avuçların yukarı bakacak şekilde kavra.",
   "Kollarını yanlara aç; üst kolların yere paralel olsun.",
   "Üst kolları sabit tutarak tutacakları kulaklarına doğru bük ve pazılarını sık.",
   "Kollarını kontrollü şekilde yeniden yana uzat."
  ],
  "tips": [
   "Dirsekleri aşağı düşürme; sadece ön kollar hareket etsin."
  ],
  "met": 3.5,
  "sub": "biceps",
  "equip": "cable",
  "alt": "High Cable Curl",
  "en": "High Cable Curl",
  "aka": [
   "crossover curl",
   "high cable curl",
   "ust makara pazi bukme",
   "çift kol kablo curl",
   "üst makara curl"
  ]
 },
 {
  "id": "preacher-hammer-curl",
  "region": "kol",
  "name": "Scott Sehpasında Çekiç Tutuş",
  "type": "weight",
  "img": [
   "img/preacher-hammer-curl-0.jpg",
   "img/preacher-hammer-curl-1.jpg"
  ],
  "primary": [
   "Biceps",
   "Ön kol"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Scott sehpasına otur, üst kollarını yastığa yasla ve dambılları avuç içleri birbirine bakacak şekilde tut.",
   "Dambılları kolların neredeyse tam uzayana kadar yavaşça indir.",
   "Bilekleri çevirmeden dambılları omuz hizasına doğru bük.",
   "Tepede kısa bir an sık, kontrollü şekilde indir."
  ],
  "tips": [
   "Üst kolları yastıktan kaldırma.",
   "Altta dirseği sertçe kilitleme."
  ],
  "met": 3.5,
  "sub": "biceps",
  "equip": "dumbbell",
  "alt": "Preacher Hammer Curl",
  "en": "Preacher Hammer Curl",
  "aka": [
   "larry scott çekiç",
   "preacher hammer curl",
   "scott cekic curl",
   "scott hammer",
   "scott çekiç curl"
  ]
 },
 {
  "id": "band-curl",
  "region": "kol",
  "name": "Bantla Pazı Bükme",
  "type": "weight",
  "primary": [
   "Biceps"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Bandın ortasına iki ayağınla omuz genişliğinde bas ve uçlarını avuçların öne bakacak şekilde kavra.",
   "Dik dur, dirseklerini gövdene yapıştır.",
   "Üst kolları sabit tutarak ellerini omuzlarına doğru bük.",
   "Bandın çekişine direnerek yavaşça indir."
  ],
  "tips": [
   "Direnci artırmak için bandı daha kısa tut veya ayaklarını aç.",
   "Gövdeyi geriye yatırma."
  ],
  "met": 3.5,
  "sub": "biceps",
  "equip": "band",
  "alt": "Resistance Band Curl",
  "en": "Resistance Band Curl",
  "aka": [
   "band curl",
   "bant curl",
   "direnc bandi pazi",
   "direnç bandı pazı",
   "lastik curl",
   "resistance band curl"
  ]
 },
 {
  "id": "zottman-curl",
  "region": "kol",
  "name": "Zottman Curl",
  "type": "weight",
  "img": [
   "img/zottman-curl-0.jpg",
   "img/zottman-curl-1.jpg"
  ],
  "primary": [
   "Biceps",
   "Ön kol"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Dambılları avuçların öne bakacak şekilde tutarak dik dur, dirsekler gövdeye yakın.",
   "Üst kolları sabit tutarak dambılları omuzlarına doğru bük.",
   "Tepede bileklerini çevir; avuçların aşağı baksın.",
   "Bu ters tutuşla yavaşça indir, altta bilekleri yeniden çevirip tekrarla."
  ],
  "tips": [
   "İnişi yavaş yap; ön kolu asıl çalıştıran kısım bu.",
   "Normal curl'den daha hafif ağırlık seç."
  ],
  "met": 3.5,
  "sub": "biceps",
  "equip": "dumbbell",
  "alt": "Zottman Curl",
  "en": "Zottman Curl",
  "aka": [
   "zotman curl",
   "zottman",
   "zottman curl",
   "zottman pazi bukme",
   "zottman pazı bükme"
  ]
 },
 {
  "id": "one-arm-pushdown",
  "region": "kol",
  "name": "Tek Kol Kablo Arka Kol İtiş",
  "type": "weight",
  "img": [
   "img/one-arm-pushdown-0.jpg",
   "img/one-arm-pushdown-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makarayı en üste ayarla, tek tutacağı kavra ve makineye dönük dik dur.",
   "Dirseğini gövdene yapıştır; ön kolun yere paralelden biraz yukarıda olsun.",
   "Üst kolu sabit tutarak tutacağı kolun tam uzayana kadar aşağı it.",
   "Altta arka kolu sık, kontrollü şekilde geri dön; sonra kol değiştir."
  ],
  "tips": [
   "Dirseği gövdeden ayırma, omzunla bastırma."
  ],
  "met": 3.5,
  "sub": "triceps",
  "equip": "cable",
  "alt": "Single-Arm Cable Pushdown",
  "en": "Single-Arm Cable Pushdown",
  "aka": [
   "one arm pushdown",
   "single arm pushdown",
   "single-arm cable pushdown",
   "tek kol arka kol itis",
   "tek kol pushdown",
   "tek kol triceps itiş"
  ]
 },
 {
  "id": "machine-triceps",
  "region": "kol",
  "name": "Makinede Arka Kol Açma",
  "type": "weight",
  "img": [
   "img/machine-triceps-0.jpg",
   "img/machine-triceps-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Koltuğu, üst kolların yastığa tam oturacağı yüksekliğe ayarla ve tutacakları kavra.",
   "Dirseklerini yastığa bastır; kolların bükülü olsun.",
   "Dirseklerini açarak tutacakları kolların uzayana kadar it.",
   "Kısa bir an sık, ağırlığı kontrollü şekilde geri getir."
  ],
  "tips": [
   "Üst kolları yastıktan kaldırma.",
   "Ağırlık plakalarını tekrarlar arasında yere bırakma."
  ],
  "met": 3.5,
  "sub": "triceps",
  "equip": "machine",
  "alt": "Machine Triceps Extension",
  "en": "Machine Triceps Extension",
  "aka": [
   "arka kol makinesi",
   "machine triceps extension",
   "makine triceps extension",
   "triceps extension",
   "triceps makinesi"
  ]
 },
 {
  "id": "dip-machine",
  "region": "kol",
  "name": "Makinede Dips (Oturarak)",
  "type": "weight",
  "img": [
   "img/dip-machine-0.jpg",
   "img/dip-machine-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Göğüs",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Makineye otur, varsa kemeri veya diz yastığını sabitle ve tutacakları yanlardan kavra.",
   "Dirseklerini gövdene yakın tut, gövdeni dik konumda sabitle.",
   "Tutacakları kolların neredeyse tam uzayana kadar aşağı it.",
   "Dirsekler yaklaşık 90° olana kadar kontrollü şekilde geri bırak."
  ],
  "tips": [
   "Omuzlarını kulaklarına doğru kaldırma.",
   "Altta dirseği sertçe kilitleme."
  ],
  "met": 4.5,
  "sub": "triceps",
  "equip": "machine",
  "alt": "Seated Dip Machine",
  "en": "Seated Dip Machine",
  "aka": [
   "dip machine",
   "dips makinesi",
   "makine dips",
   "oturarak dips",
   "seated dip",
   "seated dip machine"
  ]
 },
 {
  "id": "cross-cable-triceps",
  "region": "kol",
  "name": "Kabloda Çapraz Arka Kol Açma",
  "type": "weight",
  "primary": [
   "Triceps"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "İki makarayı baş hizasının biraz üstüne ayarla, tutacakları çıkar ve kabloların ucunu çapraz kavra: sağ el sol kabloyu, sol el sağ kabloyu.",
   "Ortada dik dur; dirseklerini gövdenin yanında sabitle, kablolar göğsünün önünde çaprazlansın.",
   "Kollarını aşağı ve yanlara doğru tam uzayana kadar aç.",
   "Arka kolu sık, eller yeniden çaprazlanana kadar kontrollü şekilde geri dön."
  ],
  "tips": [
   "Dirsekler sabit; sadece ön kollar hareket etsin.",
   "Hafif ağırlıkla başla."
  ],
  "met": 3.5,
  "sub": "triceps",
  "equip": "cable",
  "alt": "Cross-Body Cable Triceps Extension",
  "en": "Cross-Body Cable Triceps Extension",
  "aka": [
   "capraz kablo arka kol",
   "cross body triceps extension",
   "cross cable triceps",
   "cross-body cable triceps extension",
   "x pushdown",
   "çapraz kablo triceps"
  ]
 },
 {
  "id": "cable-kickback-triceps",
  "region": "kol",
  "name": "Kabloda Arka Kol Geri Açış",
  "type": "weight",
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Makarayı alta ayarla, tutacağı veya kablonun ucunu tek elle kavra.",
   "Makineye dönük dur, kalçadan öne eğil ve üst kolunu gövdene paralel olacak şekilde kaldır.",
   "Üst kolu sabit tutarak elini kolun tam uzayana kadar geriye aç.",
   "Tepede arka kolu sık, yavaşça geri bük; sonra kol değiştir."
  ],
  "tips": [
   "Dirseği aşağı düşürme.",
   "Sırtını düz tut, kolu savurma."
  ],
  "met": 3.5,
  "sub": "triceps",
  "equip": "cable",
  "alt": "Cable Triceps Kickback",
  "en": "Cable Triceps Kickback",
  "aka": [
   "arka kol geri acis",
   "cable kickback",
   "cable triceps kickback",
   "kablo kickback",
   "kablo triceps kickback",
   "triceps kickback"
  ]
 },
 {
  "id": "ez-oh-ext",
  "region": "kol",
  "name": "EZ Barla Baş Üstü Arka Kol Açma",
  "type": "weight",
  "img": [
   "img/ez-oh-ext-0.jpg",
   "img/ez-oh-ext-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "EZ barı dar tutuşla kavra ve başının üstüne, kolların tam uzayacak şekilde kaldır.",
   "Dirseklerini başına yakın ve öne bakar konumda sabitle.",
   "Sadece dirsekleri bükerek barı başının arkasına indir.",
   "Arka kolu sıkarak barı yeniden yukarı aç."
  ],
  "tips": [
   "Dirsekleri yanlara açma.",
   "Belini çukurlaştırma; karnını sıkı tut."
  ],
  "met": 4,
  "sub": "triceps",
  "equip": "barbell",
  "alt": "EZ-Bar Overhead Triceps Extension",
  "en": "EZ-Bar Overhead Triceps Extension",
  "aka": [
   "ez bar bas ustu arka kol",
   "ez bar baş üstü triceps",
   "ez-bar overhead triceps extension",
   "fransız pres",
   "french press",
   "overhead triceps extension"
  ]
 },
 {
  "id": "one-arm-oh-ext",
  "region": "kol",
  "name": "Tek Kol Dambıl Baş Üstü Açma",
  "type": "weight",
  "img": [
   "img/one-arm-oh-ext-0.jpg",
   "img/one-arm-oh-ext-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Dambılı tek elle kavra ve başının üstüne, kolun tam uzayacak şekilde kaldır.",
   "Üst kolunu başına yakın tut; diğer elinle dirseğini destekleyebilirsin.",
   "Dirseği bükerek dambılı başının arkasına indir.",
   "Üst kolu oynatmadan kolu yeniden yukarı aç; sonra kol değiştir."
  ],
  "tips": [
   "Dirsek tavana baksın, yana kaçmasın.",
   "Belini çukurlaştırma."
  ],
  "met": 3.5,
  "sub": "triceps",
  "equip": "dumbbell",
  "alt": "One-Arm Dumbbell Overhead Extension",
  "en": "One-Arm Dumbbell Overhead Extension",
  "aka": [
   "one arm overhead extension",
   "one-arm dumbbell overhead extension",
   "tek kol baş üstü triceps",
   "tek kol dambil bas ustu acma",
   "tek kol french press"
  ]
 },
 {
  "id": "weighted-triceps-dip",
  "region": "kol",
  "name": "Ağırlıklı Arka Kol Dips",
  "type": "bodyweight",
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Göğüs",
   "Omuz"
  ],
  "level": "expert",
  "steps": [
   "Ağırlık kemerini beline tak veya dambılı ayaklarının arasına sıkıştır.",
   "Paralel barlara çık; kolların düz, gövden dik olsun.",
   "Dirseklerini gövdeye yakın tutarak üst kolların yere paralel olana kadar in.",
   "Avuçlarınla barı iterek kolların uzayana kadar yüksel."
  ],
  "tips": [
   "Vücut ağırlığıyla temiz 10+ tekrar yapmadan ağırlık ekleme.",
   "Omuzlarını öne düşürme, çok derine inme."
  ],
  "met": 7,
  "sub": "triceps",
  "equip": "body",
  "alt": "Weighted Triceps Dip",
  "en": "Weighted Triceps Dip",
  "aka": [
   "agirlikli dips",
   "ağırlıklı dips",
   "kemerli dips",
   "triceps dips",
   "weighted dip",
   "weighted triceps dip"
  ]
 },
 {
  "id": "jm-press",
  "region": "kol",
  "name": "JM Pres",
  "type": "weight",
  "img": [
   "img/jm-press-0.jpg",
   "img/jm-press-1.jpg"
  ],
  "primary": [
   "Triceps"
  ],
  "secondary": [
   "Göğüs",
   "Omuz"
  ],
  "level": "expert",
  "steps": [
   "Sehpaya uzan, barı omuz genişliğinden dar kavra ve göğsünün üst kısmının üstünde kollar düz tut.",
   "Dirseklerini öne ve yaklaşık 45° dışa doğru bükerek barı çenene-boynuna doğru indir.",
   "Ön kolların pazılarına değince dur; bar göğse inmez.",
   "Arka kolunla barı aynı çizgide yukarı it."
  ],
  "tips": [
   "Dar bench press ile skull crusher arası bir harekettir; hafif ağırlıkla öğren.",
   "Bar yüzünün üstünde olduğu için güvenlik barı veya spotter kullan."
  ],
  "met": 5,
  "sub": "triceps",
  "equip": "barbell",
  "alt": "JM Press",
  "en": "JM Press",
  "aka": [
   "j.m. press",
   "jm pres",
   "jm press",
   "jm triceps pres"
  ]
 },
 {
  "id": "dead-hang",
  "region": "kol",
  "name": "Barda Asılı Kalma",
  "type": "time",
  "primary": [
   "Ön kol"
  ],
  "secondary": [
   "Latissimus",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Barı omuz genişliğinde, avuçlar öne bakacak şekilde kavra.",
   "Ayaklarını yerden kes, kollarını tam uzat ve vücudunu serbest bırak.",
   "Omuzlarını hafifçe aşağı çek, karnını sıkı tut ve sallanmadan asılı kal.",
   "Süre dolunca kontrollü şekilde yere in."
  ],
  "tips": [
   "Tutuş kaymaya başlayınca bırak; düşerek inme.",
   "Sallanmayı önlemek için bacaklarını birleştir."
  ],
  "met": 3.5,
  "sub": "onkol",
  "equip": "body",
  "alt": "Dead Hang",
  "en": "Dead Hang",
  "aka": [
   "asılı durma",
   "barda asili kalma",
   "barda asılma",
   "dead hang",
   "hang"
  ]
 },
 {
  "id": "db-reverse-wrist-curl",
  "region": "kol",
  "name": "Dambılla Ters Bilek Bükme",
  "type": "weight",
  "img": [
   "img/db-reverse-wrist-curl-0.jpg",
   "img/db-reverse-wrist-curl-1.jpg"
  ],
  "primary": [
   "Ön kol"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sehpanın ucuna otur, dambılları avuçların aşağı bakacak şekilde tut.",
   "Ön kollarını uyluklarına yasla; bileklerin dizlerinin önünde boşta kalsın.",
   "Sadece bileklerini bükerek dambılları yukarı kaldır.",
   "Tepede kısa bir an tut, yavaşça indir."
  ],
  "tips": [
   "Ön kollarını uyluklardan kaldırma.",
   "Hafif ağırlık kullan, hareketi savurma."
  ],
  "met": 3,
  "sub": "onkol",
  "equip": "dumbbell",
  "alt": "Dumbbell Reverse Wrist Curl",
  "en": "Dumbbell Reverse Wrist Curl",
  "aka": [
   "bilek ekstansiyonu",
   "dambıl ters wrist curl",
   "dumbbell reverse wrist curl",
   "reverse wrist curl",
   "ters bilek bukme",
   "ters bilek bükme"
  ]
 },
 {
  "id": "behind-back-wrist-curl",
  "region": "kol",
  "name": "Arkadan Halterle Bilek Bükme",
  "type": "weight",
  "img": [
   "img/behind-back-wrist-curl-0.jpg",
   "img/behind-back-wrist-curl-1.jpg"
  ],
  "primary": [
   "Ön kol"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Dik dur, halteri kalçanın arkasında omuz genişliğinde, avuçların arkaya bakacak şekilde tut.",
   "Kollarını düz tut; bar parmaklarına doğru hafifçe yuvarlansın.",
   "Parmaklarını kapat ve bileklerini bükerek barı yukarı doğru kaldır.",
   "Tepede sık, yavaşça indir."
  ],
  "tips": [
   "Dirsekleri bükme; hareket sadece bilekten.",
   "Barı raftan kalça hizasından almak işini kolaylaştırır."
  ],
  "met": 3,
  "sub": "onkol",
  "equip": "barbell",
  "alt": "Behind-the-Back Wrist Curl",
  "en": "Behind-the-Back Wrist Curl",
  "aka": [
   "arkadan bilek bukme",
   "arkadan bilek bükme",
   "arkadan wrist curl",
   "behind the back wrist curl",
   "behind-the-back wrist curl",
   "halter bilek bükme"
  ]
 },
 {
  "id": "hand-gripper",
  "region": "kol",
  "name": "El Yayı (Gripper)",
  "type": "weight",
  "primary": [
   "Ön kol"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "El yayını avucuna yerleştir; bir kol avuç içine, diğeri parmaklarına otursun.",
   "Dört parmağınla yayı iki kol birbirine değene kadar sık.",
   "Kapalı konumda kısa bir an tut.",
   "Kontrollü şekilde aç; tekrarları bitirince el değiştir."
  ],
  "tips": [
   "Yayı bırakırken fırlatma, yavaş aç.",
   "Temiz kapatabildiğin sertlikte bir yay seç."
  ],
  "met": 3,
  "sub": "onkol",
  "equip": "other",
  "alt": "Hand Gripper",
  "en": "Hand Gripper",
  "aka": [
   "el yayi",
   "el yayı",
   "gripper",
   "hand grip",
   "hand gripper",
   "kavrama yayı"
  ]
 },
 {
  "id": "split-squat",
  "region": "bacak",
  "name": "Split Squat (Sabit Hamle)",
  "type": "weight",
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "İç bacak"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları yanlarında tut, bir ayağını öne, diğerini geriye alarak geniş bir adım pozisyonunda dur.",
   "Gövdeni dik tut; arka topuğun yerden kalksın.",
   "Arka dizin yere yaklaşana kadar dümdüz aşağı in.",
   "Ön ayağının tabanıyla yere iterek ayakların yerini değiştirmeden kalk."
  ],
  "tips": [
   "Ön diz ayak ucuyla aynı yöne baksın, içe düşmesin.",
   "Seti bitirince bacak değiştir."
  ],
  "met": 5,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Split Squat",
  "en": "Split Squat",
  "aka": [
   "sabit hamle",
   "sabit lunge",
   "split squat",
   "statik lunge",
   "yerinde hamle"
  ]
 },
 {
  "id": "seated-leg-press",
  "region": "bacak",
  "name": "Oturarak Bacak Presi (Yatay)",
  "type": "weight",
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Koltuğa otur, sırtını ve kalçanı yastığa yasla, ayaklarını platforma omuz genişliğinde yerleştir.",
   "Koltuğu dizlerin yaklaşık 90° bükülü olacak şekilde ayarla ve yan tutacakları kavra.",
   "Ayak tabanlarınla iterek bacaklarını dizleri kilitlemeden uzat.",
   "Ağırlığı kontrollü şekilde başlangıca geri getir."
  ],
  "tips": [
   "Kalçanı koltuktan kaldırma.",
   "Dizlerini içe düşürme."
  ],
  "met": 5,
  "sub": "on",
  "equip": "machine",
  "alt": "Seated Leg Press",
  "en": "Seated Leg Press",
  "aka": [
   "horizontal leg press",
   "oturarak leg press",
   "seated leg press",
   "yatay bacak presi",
   "yatay leg press"
  ]
 },
 {
  "id": "sumo-squat",
  "region": "bacak",
  "name": "Sumo Squat",
  "type": "weight",
  "img": [
   "img/sumo-squat-0.jpg",
   "img/sumo-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "İç bacak"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Tek dambılı iki elinle bir ucundan tut ve kollarını bacaklarının arasında aşağı sarkıt.",
   "Ayaklarını omuz genişliğinden belirgin şekilde geniş aç, ayak uçların dışa baksın.",
   "Göğsün dik, dizlerin ayak uçları yönünde açılarak uylukların yere paralel olana kadar çök.",
   "Topuklarınla yere iterek kalk ve tepede kalçanı sık."
  ],
  "tips": [
   "Dizlerini içe düşürme.",
   "Sırtını yuvarlama, gövdeyi öne yatırma."
  ],
  "met": 5,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Sumo Squat",
  "en": "Sumo Squat",
  "aka": [
   "genis squat",
   "geniş squat",
   "plie squat",
   "sumo squat",
   "sumo çömelme"
  ]
 },
 {
  "id": "wall-sit",
  "region": "bacak",
  "name": "Duvarda Oturuş",
  "type": "time",
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "Baldır"
  ],
  "level": "beginner",
  "steps": [
   "Sırtını duvara yasla ve ayaklarını duvardan yaklaşık yarım metre öne al.",
   "Sırtını duvardan ayırmadan uylukların yere paralel olana kadar kay.",
   "Dizlerin 90° ve bileklerinin üstünde olsun; karnını sıkıp bu pozisyonda bekle.",
   "Süre dolunca duvardan destek alarak kalk."
  ],
  "tips": [
   "Ellerini uyluklarına dayama.",
   "Belini duvara yasla, nefesini tutma."
  ],
  "met": 3.5,
  "sub": "on",
  "equip": "body",
  "alt": "Wall Sit",
  "en": "Wall Sit",
  "aka": [
   "duvar oturuşu",
   "duvar squat",
   "duvarda oturus",
   "sandalye duruşu",
   "wall sit"
  ]
 },
 {
  "id": "single-leg-press",
  "region": "bacak",
  "name": "Tek Bacak Presi",
  "type": "weight",
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Leg press makinesine otur ve tek ayağını platformun ortasına yerleştir; diğer ayağın yerde kalsın.",
   "Platformu it, emniyet kollarını aç.",
   "Dizin yaklaşık 90° bükülene kadar platformu kontrollü şekilde indir.",
   "Tüm ayak tabanınla iterek bacağını dizi kilitlemeden uzat; sonra bacak değiştir."
  ],
  "tips": [
   "Kalçanı yastıktan kaldırma ve yana döndürme.",
   "İki bacakla bastığın ağırlığın yarısından azıyla başla."
  ],
  "met": 5,
  "sub": "on",
  "equip": "machine",
  "alt": "Single-Leg Leg Press",
  "en": "Single-Leg Leg Press",
  "aka": [
   "single leg press",
   "single-leg leg press",
   "tek ayak leg press",
   "tek bacak leg press",
   "tek bacak presi"
  ]
 },
 {
  "id": "pendulum-squat",
  "region": "bacak",
  "name": "Pendulum Squat",
  "type": "weight",
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "İç bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Sırtını yastığa, omuzlarını omuz yastıklarının altına yerleştir ve ayaklarını platforma omuz genişliğinde bas.",
   "Bacaklarını uzat ve emniyet kolunu aç.",
   "Sırtını yastıktan ayırmadan, makinenin yay çizen yolunu izleyerek olabildiğince derine çök.",
   "Tüm ayak tabanınla iterek dizleri kilitlemeden kalk."
  ],
  "tips": [
   "Topuklarını platformdan kaldırma.",
   "Dipte zıplatma; inişi kontrollü yap."
  ],
  "met": 6,
  "sub": "on",
  "equip": "machine",
  "alt": "Pendulum Squat",
  "en": "Pendulum Squat",
  "aka": [
   "pendulum",
   "pendulum makinesi",
   "pendulum squat",
   "sarkac squat",
   "sarkaç squat"
  ]
 },
 {
  "id": "belt-squat",
  "region": "bacak",
  "name": "Kemerli Squat",
  "type": "weight",
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "İç bacak",
   "Arka bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Platforma çık, kemeri kalçanın üstüne tak ve ağırlık koluna veya kabloya bağla.",
   "Ayaklarını omuz genişliğinde aç, dik durup emniyet kolunu aç.",
   "Gövden dik, ağırlık bacaklarının arasında kalacak şekilde uylukların paralelin altına inene kadar çök.",
   "Ayak tabanlarınla yere iterek kalk."
  ],
  "tips": [
   "Tutacaklardan sadece denge için destek al, kendini kollarınla çekme.",
   "Yük omurgaya binmez; yine de sırtını düz tut."
  ],
  "met": 6,
  "sub": "on",
  "equip": "machine",
  "alt": "Belt Squat",
  "en": "Belt Squat",
  "aka": [
   "belt squat",
   "hip belt squat",
   "kemer squat",
   "kemerli squat"
  ]
 },
 {
  "id": "pistol-squat",
  "region": "bacak",
  "name": "Pistol Squat (Tek Bacak)",
  "type": "bodyweight",
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "Karın",
   "Baldır"
  ],
  "level": "expert",
  "steps": [
   "Tek ayağının üstünde dur, diğer bacağını düz şekilde öne uzat ve kollarını denge için öne aç.",
   "Kalçanı geriye vererek yerdeki bacağının üstünde yavaşça çök.",
   "Topuğun yerde, öndeki bacağın havada kalacak şekilde en dibe in.",
   "Tüm ayak tabanınla yere iterek tek bacakla kalk."
  ],
  "tips": [
   "Önce bir direğe tutunarak veya kutuya oturarak çalış.",
   "Dizin içe düşmesin, topuğun kalkmasın."
  ],
  "met": 6,
  "sub": "on",
  "equip": "body",
  "alt": "Pistol Squat",
  "en": "Pistol Squat",
  "aka": [
   "pistol",
   "pistol squat",
   "tabanca squat",
   "tek ayak squat",
   "tek bacak squat"
  ]
 },
 {
  "id": "reverse-nordic",
  "region": "bacak",
  "name": "Ters Nordic",
  "type": "bodyweight",
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Yumuşak bir zeminde dizlerinin üstüne çök; dizler kalça genişliğinde, ayak sırtların yerde olsun.",
   "Kalçanı ve karnını sık; dizden omuza gövden düz bir çizgi olsun.",
   "Kalçadan kırılmadan, sadece dizlerden bükülerek gövdeni yavaşça geriye yatır.",
   "Kontrol edebildiğin en uzak noktada dur ve ön bacaklarınla kendini yeniden dik konuma çek."
  ],
  "tips": [
   "Belini çukurlaştırma, kalçanı geriye düşürme.",
   "Dizinde ağrı olursa hareket açıklığını kısalt."
  ],
  "met": 4.5,
  "sub": "on",
  "equip": "body",
  "alt": "Reverse Nordic",
  "en": "Reverse Nordic",
  "aka": [
   "diz üstü geriye yatma",
   "reverse nordic",
   "reverse nordic curl",
   "ters nordic",
   "ters nordik"
  ]
 },
 {
  "id": "sissy-squat",
  "region": "bacak",
  "name": "Sissy Squat",
  "type": "bodyweight",
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Ayaklarını kalça genişliğinde aç ve denge için bir elinle sabit bir yere tutun.",
   "Topuklarını kaldırıp parmak uçlarına yüksel.",
   "Dizlerini öne doğru iterken gövdeni geriye yatır; dizden omuza gövden düz kalsın.",
   "Kontrol edebildiğin derinlikte dur ve ön bacaklarını sıkarak başlangıca dön."
  ],
  "tips": [
   "Kalçadan kırılma; kalça öne itili kalsın.",
   "Dizlere çok yük biner; kısa hareket açıklığıyla başla."
  ],
  "met": 4.5,
  "sub": "on",
  "equip": "body",
  "alt": "Sissy Squat",
  "en": "Sissy Squat",
  "aka": [
   "sisi squat",
   "sissy",
   "sissy squat",
   "sissy çömelme"
  ]
 },
 {
  "id": "db-squat",
  "region": "bacak",
  "name": "Dambıllı Squat",
  "type": "weight",
  "img": [
   "img/db-squat-0.jpg",
   "img/db-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "İç bacak"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları yanlarında, avuçların bacaklarına bakacak şekilde tut ve ayaklarını omuz genişliğinde aç.",
   "Göğsün dik, bakışın karşıda olsun.",
   "Kalçanı geriye vererek uylukların yere paralel olana kadar çök.",
   "Topuklarınla yere iterek kalk."
  ],
  "tips": [
   "Dizlerin ayak uçlarıyla aynı yöne baksın.",
   "Sırtını yuvarlama."
  ],
  "met": 5,
  "sub": "on",
  "equip": "dumbbell",
  "alt": "Dumbbell Squat",
  "en": "Dumbbell Squat",
  "aka": [
   "dambil squat",
   "dambıl squat",
   "dambılla çömelme",
   "dumbbell squat"
  ]
 },
 {
  "id": "barbell-lunge",
  "region": "bacak",
  "name": "Halterle Lunge",
  "type": "weight",
  "img": [
   "img/barbell-lunge-0.jpg",
   "img/barbell-lunge-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "İç bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Barı raftan sırtının üst kısmına al ve ayakların kalça genişliğinde dik dur.",
   "Bir ayağınla öne doğru uzun bir adım at.",
   "Gövden dik kalacak şekilde arka dizin yere yaklaşana kadar in.",
   "Ön ayağınla yere iterek başlangıca dön ve diğer bacakla tekrarla."
  ],
  "tips": [
   "Ön diz içe düşmesin.",
   "Dengen bozulursa barı güvenle bırakabilmek için kafes içinde çalış."
  ],
  "met": 6,
  "sub": "on",
  "equip": "barbell",
  "alt": "Barbell Lunge",
  "en": "Barbell Lunge",
  "aka": [
   "bar lunge",
   "barbell lunge",
   "halter lunge",
   "halterle öne adım",
   "halterli hamle"
  ]
 },
 {
  "id": "smith-lunge",
  "region": "bacak",
  "name": "Smith Makinede Lunge",
  "type": "weight",
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "İç bacak"
  ],
  "level": "beginner",
  "steps": [
   "Barı sırtının üst kısmına al ve bir ayağını öne, diğerini geriye alarak adım pozisyonunda dur.",
   "Barı çevirerek kilidini aç.",
   "Arka dizin yere yaklaşana kadar dümdüz aşağı in.",
   "Ön ayağının tabanıyla iterek kalk; tekrarları bitirince bacak değiştir."
  ],
  "tips": [
   "Ön ayağını barın biraz önüne yerleştir.",
   "Arka bacakla itme; yük öndeki bacakta olsun."
  ],
  "met": 5,
  "sub": "on",
  "equip": "smith",
  "alt": "Smith Machine Split Squat",
  "en": "Smith Machine Split Squat",
  "aka": [
   "smith hamle",
   "smith lunge",
   "smith machine split squat",
   "smith makine lunge",
   "smith split squat"
  ]
 },
 {
  "id": "landmine-squat",
  "region": "bacak",
  "name": "Landmine Squat",
  "type": "weight",
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Karın",
   "İç bacak"
  ],
  "level": "beginner",
  "steps": [
   "Barın bir ucunu landmine yuvasına veya köşeye sabitle, serbest ucunu iki elinle göğsünün önünde tut.",
   "Ayaklarını omuz genişliğinde aç ve bara doğru hafifçe yaslan.",
   "Dirseklerin dizlerinin arasına gelecek şekilde, göğsün dik çök.",
   "Topuklarınla yere iterek kalk."
  ],
  "tips": [
   "Barın ucunu göğsünden uzaklaştırma.",
   "Sırtını düz tut, topuklarını kaldırma."
  ],
  "met": 5.5,
  "sub": "on",
  "equip": "barbell",
  "alt": "Landmine Squat",
  "en": "Landmine Squat",
  "aka": [
   "kose bar squat",
   "köşe bar squat",
   "landmine goblet squat",
   "landmine squat",
   "landmine çömelme"
  ]
 },
 {
  "id": "trap-bar-dl",
  "region": "bacak",
  "name": "Trap Bar Deadlift (Altıgen Bar)",
  "type": "weight",
  "img": [
   "img/trap-bar-dl-0.jpg",
   "img/trap-bar-dl-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "Bel",
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Altıgen barın ortasına gir, ayaklarını kalça genişliğinde aç.",
   "Kalçanı geriye verip dizlerini bükerek yan tutacakları kavra; göğsün dik, sırtın düz olsun.",
   "Ayaklarınla yere iterek kalçanı ve dizlerini aynı anda aç, dik konuma gel.",
   "Kalçanı geriye vererek barı kontrollü şekilde yere indir."
  ],
  "tips": [
   "Sırtını yuvarlama.",
   "Kalkarken kalçan omuzlarından önce yükselmesin."
  ],
  "met": 6.5,
  "sub": "arka",
  "equip": "barbell",
  "alt": "Trap Bar Deadlift",
  "en": "Trap Bar Deadlift",
  "aka": [
   "altigen bar deadlift",
   "altıgen bar",
   "hex bar",
   "hex bar deadlift",
   "trap bar",
   "trap bar deadlift"
  ]
 },
 {
  "id": "single-leg-rdl",
  "region": "bacak",
  "name": "Tek Bacak Romen Deadlift",
  "type": "weight",
  "primary": [
   "Arka bacak",
   "Kalça"
  ],
  "secondary": [
   "Bel",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Dambılları uyluklarının önünde tutarak tek ayağının üstünde dur; dizin hafif bükülü olsun.",
   "Kalçanı geriye iterek gövdeni öne eğ, boştaki bacağını arkaya doğru düz uzat.",
   "Sırtın düz, dambıllar bacağına yakın kalacak şekilde arka bacakta gerilme hissedene kadar in.",
   "Kalçanı öne sürerek dik konuma dön; tekrarları bitirince bacak değiştir."
  ],
  "tips": [
   "Kalçanı yana açma; iki kalça kemiği de yere baksın.",
   "Dengen için yerde sabit bir noktaya bak."
  ],
  "met": 5,
  "sub": "arka",
  "equip": "dumbbell",
  "alt": "Single-Leg Romanian Deadlift",
  "en": "Single-Leg Romanian Deadlift",
  "aka": [
   "single leg rdl",
   "single-leg romanian deadlift",
   "tek ayak deadlift",
   "tek bacak deadlift",
   "tek bacak rdl",
   "tek bacak romen deadlift"
  ]
 },
 {
  "id": "nordic-curl",
  "region": "bacak",
  "name": "Nordic Curl",
  "type": "bodyweight",
  "img": [
   "img/nordic-curl-0.jpg",
   "img/nordic-curl-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Kalça",
   "Baldır",
   "Bel"
  ],
  "level": "expert",
  "steps": [
   "Yumuşak bir zeminde dizlerinin üstüne çök ve ayak bileklerini bir partnere tutturarak veya sabit bir yerin altına sıkıştırarak sabitle.",
   "Gövdeni dik tut; dizden başa kadar düz bir çizgi oluştur.",
   "Kalçadan kırılmadan gövdeni arka bacaklarınla frenleyerek olabildiğince yavaş öne indir.",
   "Tutamadığın noktada ellerinle yere düş, hafifçe itip arka bacaklarınla geri çekil."
  ],
  "tips": [
   "Kalçanı geriye çıkarma.",
   "Önce sadece yavaş iniş kısmını çalış."
  ],
  "met": 5.5,
  "sub": "arka",
  "equip": "body",
  "alt": "Nordic Hamstring Curl",
  "en": "Nordic Hamstring Curl",
  "aka": [
   "nordic",
   "nordic curl",
   "nordic hamstring",
   "nordic hamstring curl",
   "nordik arka bacak",
   "nordik curl"
  ]
 },
 {
  "id": "db-deadlift",
  "region": "bacak",
  "name": "Dambılla Deadlift",
  "type": "weight",
  "primary": [
   "Arka bacak",
   "Kalça"
  ],
  "secondary": [
   "Ön bacak",
   "Bel",
   "Trapez"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları uyluklarının önünde tutarak ayakların kalça genişliğinde dik dur.",
   "Kalçanı geriye verip dizlerini bükerek dambılları bacaklarına yakın şekilde kaval kemiğinin ortasına kadar indir.",
   "Sırtın düz, göğsün dik kalsın.",
   "Ayaklarınla yere itip kalçanı öne sürerek dik konuma dön."
  ],
  "tips": [
   "Sırtını yuvarlama.",
   "Dambılları vücudundan uzaklaştırma."
  ],
  "met": 5.5,
  "sub": "arka",
  "equip": "dumbbell",
  "alt": "Dumbbell Deadlift",
  "en": "Dumbbell Deadlift",
  "aka": [
   "dambil deadlift",
   "dambıl deadlift",
   "dambılla ölü kaldırış",
   "dumbbell deadlift"
  ]
 },
 {
  "id": "pull-through",
  "region": "bacak",
  "name": "Kabloda Pull-Through",
  "type": "weight",
  "img": [
   "img/pull-through-0.jpg",
   "img/pull-through-1.jpg"
  ],
  "primary": [
   "Kalça",
   "Arka bacak"
  ],
  "secondary": [
   "Bel"
  ],
  "level": "beginner",
  "steps": [
   "Makarayı en alta ayarla, halat tutacağı tak ve makineye sırtını dönerek halatı bacaklarının arasından iki elinle kavra.",
   "Birkaç adım öne çık, ayaklarını omuz genişliğinden biraz geniş aç, dizlerin hafif bükülü olsun.",
   "Sırtın düz kalacak şekilde kalçanı geriye iterek öne eğil; ellerin bacaklarının arasından geriye gitsin.",
   "Kalçanı öne sürerek dik konuma gel ve tepede kalçanı sık."
  ],
  "tips": [
   "Halatı kollarınla çekme; kollar sadece kanca görevi görsün.",
   "Tepede belini geriye bükme."
  ],
  "met": 4.5,
  "sub": "arka",
  "equip": "cable",
  "alt": "Cable Pull-Through",
  "en": "Cable Pull-Through",
  "aka": [
   "bacak arası kablo çekiş",
   "cable pull-through",
   "kablo kalca cekisi",
   "kablo kalça çekişi",
   "kablo pull through",
   "pull through"
  ]
 },
 {
  "id": "glute-ham-raise",
  "region": "bacak",
  "name": "Glute-Ham Raise (GHD)",
  "type": "bodyweight",
  "img": [
   "img/glute-ham-raise-0.jpg",
   "img/glute-ham-raise-1.jpg"
  ],
  "primary": [
   "Arka bacak",
   "Kalça"
  ],
  "secondary": [
   "Baldır",
   "Bel"
  ],
  "level": "expert",
  "steps": [
   "GHD sehpasında ayaklarını makaraların arasına sabitle, ayak tabanlarını plakaya bas ve uyluklarının alt kısmını yastığa yerleştir.",
   "Gövden yere paralel, vücudun düz şekilde uzan.",
   "Ayak parmaklarını plakaya bastırıp dizlerini bükerek gövdeni dik konuma kaldır.",
   "Vücudunu düz tutarak kontrollü şekilde yeniden öne uzan."
  ],
  "tips": [
   "Kalçadan kırılma; kalça ve karın sıkı kalsın.",
   "Zorlanıyorsan çıkışta ellerinle destek al."
  ],
  "met": 5.5,
  "sub": "arka",
  "equip": "machine",
  "alt": "Glute-Ham Raise",
  "en": "Glute-Ham Raise",
  "aka": [
   "ghd",
   "ghd arka bacak",
   "ghr",
   "glute ham",
   "glute ham raise",
   "glute-ham raise"
  ]
 },
 {
  "id": "hip-ext-45",
  "region": "bacak",
  "name": "45° Kalça Ekstansiyonu",
  "type": "bodyweight",
  "primary": [
   "Kalça",
   "Arka bacak"
  ],
  "secondary": [
   "Bel"
  ],
  "level": "beginner",
  "steps": [
   "45° sehpada ayak bileklerini yastıkların altına sabitle; üst yastık kalça kemiğinin hemen altında kalsın.",
   "Kollarını göğsünde çaprazla ve kalçadan bükülerek gövdeni aşağı indir.",
   "Kalçanı sıkıp yastığa doğru iterek gövdeni bacaklarınla aynı hizaya gelene kadar kaldır.",
   "Tepede kısa bir an sık, kontrollü şekilde in."
  ],
  "tips": [
   "Tepede belini geriye bükme; düz çizgide dur.",
   "Kalçayı daha çok çalıştırmak için ayak uçlarını hafif dışa çevir."
  ],
  "met": 4,
  "sub": "arka",
  "equip": "machine",
  "alt": "45° Hip Extension",
  "en": "45° Hip Extension",
  "aka": [
   "45 derece kalca",
   "45 derece kalça ekstansiyonu",
   "45° hip extension",
   "hip extension",
   "hyperextension",
   "ters mekik"
  ]
 },
 {
  "id": "ball-leg-curl",
  "region": "bacak",
  "name": "Pilates Topunda Bacak Bükme",
  "type": "bodyweight",
  "img": [
   "img/ball-leg-curl-0.jpg",
   "img/ball-leg-curl-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Kalça",
   "Baldır",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Sırtüstü uzan, kollarını yanlara koy ve topuklarını pilates topunun üstüne yerleştir.",
   "Kalçanı kaldır; omuzdan topuğa vücudun düz bir çizgi olsun.",
   "Kalçanı düşürmeden dizlerini bükerek topu topuklarınla kalçana doğru çek.",
   "Bacaklarını kontrollü şekilde yeniden uzat."
  ],
  "tips": [
   "Hareket boyunca kalçan yukarıda kalsın.",
   "Topun yana kaçmaması için karnını sıkı tut."
  ],
  "met": 4,
  "sub": "arka",
  "equip": "other",
  "alt": "Stability Ball Leg Curl",
  "en": "Stability Ball Leg Curl",
  "aka": [
   "pilates topu leg curl",
   "stability ball leg curl",
   "swiss ball curl",
   "top ile bacak bükme",
   "topla arka bacak"
  ]
 },
 {
  "id": "slider-leg-curl",
  "region": "bacak",
  "name": "Kaydırarak Bacak Bükme",
  "type": "bodyweight",
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Kalça",
   "Baldır",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Sırtüstü uzan, topuklarının altına kaydırma diski veya havlu koy ve dizlerini bük.",
   "Kalçanı kaldırıp köprü pozisyonuna gel.",
   "Kalçanı yerden kesik tutarak topuklarını bacakların neredeyse düzleşene kadar yavaşça ileri kaydır.",
   "Topuklarını yere bastırıp arka bacaklarınla kalçana doğru geri çek."
  ],
  "tips": [
   "Kalçanı yere düşürme.",
   "Geri çekiş zor gelirse önce sadece yavaş uzatma kısmını çalış."
  ],
  "met": 4,
  "sub": "arka",
  "equip": "body",
  "alt": "Slider Leg Curl",
  "en": "Slider Leg Curl",
  "aka": [
   "havlu ile leg curl",
   "kayan leg curl",
   "kaydirarak bacak bukme",
   "kaydırmalı bacak bükme",
   "slider leg curl"
  ]
 },
 {
  "id": "sldl",
  "region": "bacak",
  "name": "Düz Bacak Deadlift (Halter)",
  "type": "weight",
  "img": [
   "img/sldl-0.jpg",
   "img/sldl-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Kalça",
   "Bel"
  ],
  "level": "intermediate",
  "steps": [
   "Barı üstten tutuşla omuz genişliğinde kavra ve ayakların kalça genişliğinde dik dur.",
   "Dizlerini neredeyse düz, sadece hafif bükülü konumda sabitle.",
   "Sırtın düz kalacak şekilde kalçadan eğilerek barı ayaklarının üstüne doğru indir.",
   "Arka bacakta güçlü bir gerilme hissedince kalçanı öne sürerek kalk."
  ],
  "tips": [
   "Sırtını yuvarlama; esnekliğinin izin verdiği kadar in.",
   "Romen deadlift'e göre dizler daha düz kalır; daha hafif yükle çalış."
  ],
  "met": 6,
  "sub": "arka",
  "equip": "barbell",
  "alt": "Stiff-Leg Deadlift",
  "en": "Stiff-Leg Deadlift",
  "aka": [
   "duz bacak deadlift",
   "düz bacak deadlift",
   "sldl",
   "stiff leg deadlift",
   "stiff legged deadlift",
   "stiff-leg deadlift"
  ]
 },
 {
  "id": "smith-rdl",
  "region": "bacak",
  "name": "Smith Makinede Romen Deadlift",
  "type": "weight",
  "img": [
   "img/smith-rdl-0.jpg",
   "img/smith-rdl-1.jpg"
  ],
  "primary": [
   "Arka bacak"
  ],
  "secondary": [
   "Kalça",
   "Bel"
  ],
  "level": "beginner",
  "steps": [
   "Barı uyluk ortası yüksekliğine ayarla, üstten tutuşla omuz genişliğinde kavra ve çevirerek kilidini aç.",
   "Ayakların kalça genişliğinde, barın hemen altında, dizlerin hafif bükülü dik dur.",
   "Kalçanı geriye iterek barı bacaklarına yakın şekilde kaval kemiğinin ortasına kadar indir.",
   "Arka bacakta gerilme hissedince kalçanı öne sürerek kalk."
  ],
  "tips": [
   "Sırtını düz tut, dizleri daha fazla bükme.",
   "Bar sabit çizgide gittiği için ayak yerini ilk tekrarlarda ayarla."
  ],
  "met": 5.5,
  "sub": "arka",
  "equip": "smith",
  "alt": "Smith Machine Romanian Deadlift",
  "en": "Smith Machine Romanian Deadlift",
  "aka": [
   "smith deadlift",
   "smith machine romanian deadlift",
   "smith makine rdl",
   "smith rdl",
   "smith romen deadlift"
  ]
 },
 {
  "id": "hip-thrust-machine",
  "region": "bacak",
  "name": "Makinede Kalça İtme",
  "type": "weight",
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "Ön bacak"
  ],
  "level": "beginner",
  "steps": [
   "Makineye otur, sırtının üst kısmını yastığa yasla ve kemeri veya yastığı kalça kemiklerinin üstüne sabitle.",
   "Ayaklarını platforma omuz genişliğinde, dizlerin tepede 90° olacak şekilde yerleştir.",
   "Topuklarınla iterek kalçanı gövden yere paralel olana kadar kaldır ve sık.",
   "Kontrollü şekilde indir."
  ],
  "tips": [
   "Tepede belini çukurlaştırma; çeneni hafifçe göğsüne çek.",
   "Dizlerini içe düşürme."
  ],
  "met": 5,
  "sub": "kalca",
  "equip": "machine",
  "alt": "Hip Thrust Machine",
  "en": "Hip Thrust Machine",
  "aka": [
   "glute drive",
   "hip thrust machine",
   "hip thrust makinesi",
   "kalca itme",
   "kalça itme makinesi",
   "makine hip thrust"
  ]
 },
 {
  "id": "smith-hip-thrust",
  "region": "bacak",
  "name": "Smith Makinede Kalça İtme",
  "type": "weight",
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "Ön bacak"
  ],
  "level": "beginner",
  "steps": [
   "Sehpayı Smith makinesine dik yerleştir, kürek kemiklerini sehpanın kenarına yasla ve barı kalça kıvrımına al; arada bar pedi olsun.",
   "Ayaklarını omuz genişliğinde, dizlerin tepede 90° olacak şekilde bas ve barın kilidini aç.",
   "Topuklarınla iterek kalçanı gövden yere paralel olana kadar kaldır ve sık.",
   "Barı kontrollü şekilde indir."
  ],
  "tips": [
   "Tepede belini geriye bükme; kaburgaların aşağıda kalsın.",
   "Bakışın karşıda, çenen hafif içeride olsun."
  ],
  "met": 5.5,
  "sub": "kalca",
  "equip": "smith",
  "alt": "Smith Machine Hip Thrust",
  "en": "Smith Machine Hip Thrust",
  "aka": [
   "smith hip thrust",
   "smith kalca itme",
   "smith kalça itme",
   "smith machine hip thrust",
   "smith makine hip thrust"
  ]
 },
 {
  "id": "cable-glute-kickback",
  "region": "bacak",
  "name": "Kabloda Geri Kalça Tekmesi",
  "type": "weight",
  "img": [
   "img/cable-glute-kickback-0.jpg",
   "img/cable-glute-kickback-1.jpg"
  ],
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Makarayı en alta ayarla ve bilekliği ayak bileğine tak.",
   "Makineye dönük dur, gövdeni hafifçe öne eğ ve iki elinle makineye tutun.",
   "Dizini hafif bükülü tutarak bacağını kalçandan geriye ve yukarı doğru it.",
   "Tepede kalçanı sık, yavaşça geri getir; sonra bacak değiştir."
  ],
  "tips": [
   "Belini çukurlaştırıp bacağı savurma.",
   "Kalçanı yana açma; hareket düz arkaya olsun."
  ],
  "met": 3.5,
  "sub": "kalca",
  "equip": "cable",
  "alt": "Cable Glute Kickback",
  "en": "Cable Glute Kickback",
  "aka": [
   "cable glute kickback",
   "cable kickback",
   "glute kickback",
   "kablo kalca tekmesi",
   "kablo kalça tekmesi",
   "kablo kickback"
  ]
 },
 {
  "id": "machine-glute-kickback",
  "region": "bacak",
  "name": "Makinede Geri Kalça Tekmesi",
  "type": "weight",
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Makineye yerleş, göğsünü veya ön kollarını yastığa yasla ve tutacakları kavra.",
   "Tek ayağının tabanını pedala yerleştir; dizin bükülü olsun.",
   "Topuğunla pedalı bacağın neredeyse tam uzayana kadar geriye it ve kalçanı sık.",
   "Kontrollü şekilde geri getir; tekrarları bitirince bacak değiştir."
  ],
  "tips": [
   "Belini çukurlaştırma; karnını sıkı tut.",
   "Ağırlığı dipte zıplatma."
  ],
  "met": 4,
  "sub": "kalca",
  "equip": "machine",
  "alt": "Machine Glute Kickback",
  "en": "Machine Glute Kickback",
  "aka": [
   "donkey kick makine",
   "glute kickback machine",
   "kalça tekme makinesi",
   "kickback makinesi",
   "machine glute kickback",
   "makine kickback"
  ]
 },
 {
  "id": "single-leg-hip-thrust",
  "region": "bacak",
  "name": "Tek Bacak Kalça İtme",
  "type": "bodyweight",
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Kürek kemiklerini sehpanın kenarına yasla; ayakların yerde, dizlerin bükülü olsun.",
   "Bir bacağını yerden kaldır ve dizini göğsüne doğru çek.",
   "Yerdeki topuğunla iterek kalçanı gövden yere paralel olana kadar kaldır ve sık.",
   "Kontrollü şekilde indir; tekrarları bitirince bacak değiştir."
  ],
  "tips": [
   "Kalçanın bir tarafı aşağı düşmesin; leğen kemiğin düz kalsın.",
   "Tepede belini geriye bükme."
  ],
  "met": 4.5,
  "sub": "kalca",
  "equip": "body",
  "alt": "Single-Leg Hip Thrust",
  "en": "Single-Leg Hip Thrust",
  "aka": [
   "single leg hip thrust",
   "single-leg hip thrust",
   "tek bacak hip thrust",
   "tek bacak kalca itme",
   "tek bacak kalça itme"
  ]
 },
 {
  "id": "curtsy-lunge",
  "region": "bacak",
  "name": "Çapraz Geri Lunge (Curtsy)",
  "type": "weight",
  "primary": [
   "Kalça",
   "Ön bacak"
  ],
  "secondary": [
   "İç bacak",
   "Arka bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Dambılları yanlarında tutarak ayakların kalça genişliğinde dik dur.",
   "Bir ayağını diğer bacağının arkasından çapraz geriye at.",
   "Göğsün ve kalçan karşıya bakar şekilde arka dizin yere yaklaşana kadar in.",
   "Ön ayağının topuğuyla iterek başlangıca dön ve diğer tarafla tekrarla."
  ],
  "tips": [
   "Ön diz ayak ucuyla aynı yöne baksın, içe düşmesin.",
   "Gövdeni döndürme."
  ],
  "met": 5,
  "sub": "kalca",
  "equip": "dumbbell",
  "alt": "Curtsy Lunge",
  "en": "Curtsy Lunge",
  "aka": [
   "capraz geri lunge",
   "curtsy",
   "curtsy lunge",
   "reverans lunge",
   "çapraz lunge"
  ]
 },
 {
  "id": "cable-hip-abduction",
  "region": "bacak",
  "name": "Kabloda Bacağı Yana Açma",
  "type": "weight",
  "primary": [
   "Kalça"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makarayı en alta ayarla ve bilekliği makineye uzak olan ayak bileğine tak.",
   "Makineye yan dur, yakın elinle makineye tutun; kablo destek bacağının önünden geçsin.",
   "Bacağını düz tutarak gövdeni eğmeden yana doğru aç.",
   "Tepede kısa bir an tut, yavaşça geri getir; sonra taraf değiştir."
  ],
  "tips": [
   "Gövdeni karşı tarafa yatırma.",
   "Ayak ucun öne baksın, dışa dönmesin."
  ],
  "met": 3.5,
  "sub": "diskalca",
  "equip": "cable",
  "alt": "Cable Hip Abduction",
  "en": "Cable Hip Abduction",
  "aka": [
   "bacagi yana acma",
   "cable hip abduction",
   "kablo abduction",
   "kablo bacak açma",
   "kablo dış kalça",
   "kablo hip abduction"
  ]
 },
 {
  "id": "band-lateral-walk",
  "region": "bacak",
  "name": "Bantla Yan Yürüyüş",
  "type": "bodyweight",
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Ön bacak"
  ],
  "level": "beginner",
  "steps": [
   "Halka bandı dizlerinin hemen üstüne veya ayak bileklerine geçir.",
   "Ayaklarını kalça genişliğinde aç, dizlerini hafif bük ve kalçanı biraz geriye ver.",
   "Bandı gergin tutarak bir ayağınla yana adım at, diğer ayağını kontrollü şekilde yaklaştır.",
   "Belirlediğin adım sayısını tamamlayınca aynı şekilde diğer yöne yürü."
  ],
  "tips": [
   "Ayaklarını tam birleştirme; bant hep gergin kalsın.",
   "Dizlerini içe düşürme, gövdeni sallama."
  ],
  "met": 4,
  "sub": "diskalca",
  "equip": "band",
  "alt": "Banded Lateral Walk",
  "en": "Banded Lateral Walk",
  "aka": [
   "banded lateral walk",
   "bantla yan yuruyus",
   "bantlı yan yürüyüş",
   "lateral band walk",
   "monster walk",
   "yengeç yürüyüşü"
  ]
 },
 {
  "id": "clamshell",
  "region": "bacak",
  "name": "İstiridye (Clamshell)",
  "type": "bodyweight",
  "primary": [
   "Kalça"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Yan yat; kalça ve dizlerin bükülü, ayakların üst üste, başın alttaki kolunun üstünde olsun.",
   "Karnını sık ve kalçalarını üst üste hizala.",
   "Ayaklarını birbirinden ayırmadan üstteki dizini olabildiğince yukarı aç.",
   "Tepede kalçanı sık, yavaşça kapat; tekrarları bitirince diğer yana dön."
  ],
  "tips": [
   "Dizini açarken kalçanı geriye devirme.",
   "Zorlaştırmak için dizlerinin üstüne bant tak."
  ],
  "met": 3,
  "sub": "diskalca",
  "equip": "body",
  "alt": "Clamshell",
  "en": "Clamshell",
  "aka": [
   "clam shell",
   "clamshell",
   "istiridye",
   "istiridye hareketi",
   "midye"
  ]
 },
 {
  "id": "side-lying-abduction",
  "region": "bacak",
  "name": "Yan Yatarak Bacak Kaldırma",
  "type": "bodyweight",
  "primary": [
   "Kalça"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Yan yat; bacakların düz ve üst üste, başın alttaki kolunun üstünde olsun.",
   "Karnını sık; üstteki ayağının ucu öne baksın.",
   "Üstteki bacağını düz tutarak yaklaşık 45° yukarı kaldır.",
   "Yavaşça indir; tekrarları bitirince diğer yana dön."
  ],
  "tips": [
   "Bacağı hafifçe geride tut; öne kaçmasın.",
   "Kalçanı geriye devirme, ayak ucunu tavana çevirme."
  ],
  "met": 3,
  "sub": "diskalca",
  "equip": "body",
  "alt": "Side-Lying Hip Abduction",
  "en": "Side-Lying Hip Abduction",
  "aka": [
   "hip abduction",
   "side lying leg raise",
   "side-lying hip abduction",
   "yan bacak kaldırma",
   "yan yatarak bacak kaldirma",
   "yan yatarak bacak kaldırma"
  ]
 },
 {
  "id": "fire-hydrant",
  "region": "bacak",
  "name": "Yana Diz Kaldırma (Fire Hydrant)",
  "type": "bodyweight",
  "primary": [
   "Kalça"
  ],
  "secondary": [
   "Karın"
  ],
  "level": "beginner",
  "steps": [
   "Ellerin omuzlarının, dizlerin kalçalarının altında olacak şekilde dört ayak pozisyonuna gel.",
   "Karnını sık, sırtını düz tut.",
   "Dizin 90° bükülü kalacak şekilde bir bacağını yana doğru kalça hizasına kadar kaldır.",
   "Yavaşça indir; tekrarları bitirince bacak değiştir."
  ],
  "tips": [
   "Gövdeni karşı tarafa yatırma, kalçanı döndürme.",
   "Dirseklerini bükme."
  ],
  "met": 3,
  "sub": "diskalca",
  "equip": "body",
  "alt": "Fire Hydrant",
  "en": "Fire Hydrant",
  "aka": [
   "dört ayak yana bacak",
   "fire hydrant",
   "yana diz kaldirma",
   "yana diz kaldırma",
   "yangın musluğu"
  ]
 },
 {
  "id": "side-lunge",
  "region": "bacak",
  "name": "Yana Lunge",
  "type": "weight",
  "primary": [
   "İç bacak",
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Dambılları yanlarında veya tek dambılı göğsünün önünde tutarak ayakların kalça genişliğinde dik dur.",
   "Bir ayağınla yana doğru geniş bir adım at; iki ayak ucun da öne baksın.",
   "Adım attığın bacağın dizini bükerek kalçanı geriye ver; diğer bacağın düz kalsın.",
   "Bükülü bacağınla yere iterek başlangıca dön ve diğer tarafla tekrarla."
  ],
  "tips": [
   "Bükülen diz ayak ucunun yönünde kalsın.",
   "Topuklarını yerden kaldırma, sırtını yuvarlama."
  ],
  "met": 5,
  "sub": "ic",
  "equip": "dumbbell",
  "alt": "Lateral Lunge",
  "en": "Lateral Lunge",
  "aka": [
   "lateral lunge",
   "side lunge",
   "yan lunge",
   "yana adım",
   "yana hamle"
  ]
 },
 {
  "id": "copenhagen-plank",
  "region": "bacak",
  "name": "Kopenhag Plank",
  "type": "time",
  "primary": [
   "İç bacak"
  ],
  "secondary": [
   "Karın",
   "Kalça"
  ],
  "level": "expert",
  "steps": [
   "Sehpanın yanına yan yat, dirseğini omzunun altına koy ve üstteki bacağının iç kısmını sehpanın üstüne yerleştir.",
   "Üstteki bacağınla sehpaya bastırarak kalçanı kaldır; vücudun baştan ayağa düz bir çizgi olsun.",
   "Alttaki bacağını kaldırıp sehpanın altında üstteki bacağına yaklaştır ve bu pozisyonda bekle.",
   "Süre dolunca kontrollü şekilde in ve diğer tarafı çalış."
  ],
  "tips": [
   "Kalçanı düşürme veya geriye çıkarma.",
   "Kolaylaştırmak için sehpaya bileğini değil dizini koy."
  ],
  "met": 4,
  "sub": "ic",
  "equip": "body",
  "alt": "Copenhagen Plank",
  "en": "Copenhagen Plank",
  "aka": [
   "adduktor plank",
   "copenhagen",
   "copenhagen plank",
   "kopenhag",
   "kopenhag plank"
  ]
 },
 {
  "id": "cable-hip-adduction",
  "region": "bacak",
  "name": "Kabloda Bacağı İçe Çekme",
  "type": "weight",
  "img": [
   "img/cable-hip-adduction-0.jpg",
   "img/cable-hip-adduction-1.jpg"
  ],
  "primary": [
   "İç bacak"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makarayı en alta ayarla ve bilekliği makineye yakın olan ayak bileğine tak.",
   "Makineye yan dur, bir adım uzaklaş ve elinle sabit bir yere tutun; bileklikli bacağın makineye doğru açık olsun.",
   "Bacağını düz tutarak destek bacağının önünden karşı tarafa doğru çek.",
   "Kısa bir an sık, yavaşça geri bırak; sonra taraf değiştir."
  ],
  "tips": [
   "Gövdeni dik tut, kalçanı döndürme.",
   "Bacağı savurma; hareket yavaş olsun."
  ],
  "met": 3.5,
  "sub": "ic",
  "equip": "cable",
  "alt": "Cable Hip Adduction",
  "en": "Cable Hip Adduction",
  "aka": [
   "bacagi ice cekme",
   "cable hip adduction",
   "kablo adduction",
   "kablo bacak kapama",
   "kablo hip adduction",
   "kablo iç bacak"
  ]
 },
 {
  "id": "cossack-squat",
  "region": "bacak",
  "name": "Kazak Squat",
  "type": "bodyweight",
  "primary": [
   "İç bacak",
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak"
  ],
  "level": "intermediate",
  "steps": [
   "Ayaklarını omuz genişliğinin yaklaşık iki katı aç, ayak uçların hafif dışa baksın.",
   "Ağırlığını bir bacağına aktar ve o dizini bükerek topuğun yerde kalacak şekilde derine çök.",
   "Diğer bacağın düz kalsın; ayak ucunu tavana çevirip topuğunun üstünde döndür.",
   "Bükülü bacağınla iterek ortaya dön ve diğer tarafa çök."
  ],
  "tips": [
   "Göğsünü dik tut; denge için kollarını öne uzat.",
   "Esnekliğin izin verdiği kadar in, topuğu kaldırma."
  ],
  "met": 5,
  "sub": "ic",
  "equip": "body",
  "alt": "Cossack Squat",
  "en": "Cossack Squat",
  "aka": [
   "cossack",
   "cossack squat",
   "kazak squat",
   "kazak çömelme",
   "yan squat"
  ]
 },
 {
  "id": "step-calf-raise",
  "region": "bacak",
  "name": "Basamakta Baldır Kaldırma",
  "type": "bodyweight",
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Basamağın kenarına ayak parmak köklerinle bas; topukların boşta kalsın ve denge için bir yere tutun.",
   "Topuklarını basamak hizasının altına indirip baldırını ger.",
   "Parmak uçlarında olabildiğince yükseğe çık ve tepede bir an sık.",
   "Yavaşça yeniden aşağı in."
  ],
  "tips": [
   "Dizlerini düz tut, alttan zıplatma.",
   "Zorlaştırmak için tek ayakla yap."
  ],
  "met": 3.5,
  "sub": "baldir",
  "equip": "body",
  "alt": "Bodyweight Calf Raise on Step",
  "en": "Bodyweight Calf Raise on Step",
  "aka": [
   "baldır kaldırma",
   "basamakta baldir kaldirma",
   "basamakta kalf",
   "bodyweight calf raise on step",
   "calf raise",
   "parmak ucu yükselme"
  ]
 },
 {
  "id": "single-leg-calf",
  "region": "bacak",
  "name": "Tek Ayak Baldır Kaldırma",
  "type": "bodyweight",
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Bir basamağın kenarına tek ayağının ön kısmıyla bas, dengen için bir yere tutun.",
   "Diğer ayağını arkaya al, topuğunu basamağın altına doğru indirip baldırını ger.",
   "Parmak ucuna olabildiğince yüksel, tepede bir an bekle.",
   "Yavaşça in; tekrarları bitirince ayak değiştir."
  ],
  "tips": [
   "Dizini bükme, hareketi sadece ayak bileğinden yap.",
   "Sekerek değil, kontrollü ve tam hareket açıklığında çalış."
  ],
  "met": 3.5,
  "sub": "baldir",
  "equip": "body",
  "alt": "Single-Leg Calf Raise",
  "en": "Single-Leg Calf Raise",
  "aka": [
   "parmak ucu yükselme",
   "single leg calf raise",
   "single-leg calf raise",
   "tek ayak baldir kaldirma",
   "tek ayak calf raise",
   "tek bacak baldır"
  ]
 },
 {
  "id": "tibialis-raise",
  "region": "bacak",
  "name": "Kaval Önü Kaldırma (Tibialis)",
  "type": "bodyweight",
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sırtını ve kalçanı duvara yasla, ayaklarını duvardan bir-iki ayak boyu öne koy.",
   "Bacakların düz, topukların yerde kalsın.",
   "Ayak uçlarını kaval kemiğine doğru olabildiğince yukarı çek.",
   "Tepede bir an bekle, ayak uçlarını yavaşça yere indir."
  ],
  "tips": [
   "Ayakların duvardan uzaklaştıkça hareket zorlaşır.",
   "Dizlerini bükme, kalçanı duvardan ayırma."
  ],
  "met": 3,
  "sub": "baldir",
  "equip": "body",
  "alt": "Tibialis Raise",
  "en": "Tibialis Raise",
  "aka": [
   "ayak ucu kaldırma",
   "kaval kası",
   "kaval onu kaldirma",
   "tib raise",
   "tibialis",
   "tibialis raise"
  ]
 },
 {
  "id": "donkey-calf",
  "region": "bacak",
  "name": "Donkey Baldır Kaldırma",
  "type": "weight",
  "img": [
   "img/donkey-calf-0.jpg",
   "img/donkey-calf-1.jpg"
  ],
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Makinede öne eğil, ön kollarını desteğe koy, yastığı belinin alt kısmına ve kalçana yerleştir.",
   "Ayaklarının ön kısmıyla basamağa bas, topukların boşta kalsın.",
   "Topuklarını indirip baldırını ger, sonra parmak ucuna olabildiğince yüksel.",
   "Tepede bir an sık, kontrollü şekilde in."
  ],
  "tips": [
   "Dizlerini düz tut ama kilitleme.",
   "Sırtını düz tut, hareketi yaylanarak yapma."
  ],
  "met": 4,
  "sub": "baldir",
  "equip": "machine",
  "alt": "Donkey Calf Raise",
  "en": "Donkey Calf Raise",
  "aka": [
   "donkey baldir",
   "donkey calf raise",
   "esek baldir",
   "eğilerek baldır kaldırma",
   "eşek baldır"
  ]
 },
 {
  "id": "seated-db-calf",
  "region": "bacak",
  "name": "Oturarak Dambılla Baldır",
  "type": "weight",
  "primary": [
   "Baldır"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sehpanın ucuna otur, ayaklarının ön kısmını bir basamağa veya plakaya koy.",
   "Dambılları dik şekilde uyluklarının dize yakın kısmına yerleştir ve ellerinle tut.",
   "Topuklarını indirip baldırını ger, sonra olabildiğince yukarı kaldır.",
   "Tepede bir an sık, yavaşça in."
  ],
  "tips": [
   "Dambılları diz kapağının üstüne değil, biraz gerisine koy.",
   "Tam hareket açıklığında, yaylanmadan çalış."
  ],
  "met": 3.5,
  "sub": "baldir",
  "equip": "dumbbell",
  "alt": "Seated Dumbbell Calf Raise",
  "en": "Seated Dumbbell Calf Raise",
  "aka": [
   "dambılla calf raise",
   "oturarak baldır",
   "oturarak dambil baldir",
   "seated calf raise",
   "seated dumbbell calf raise",
   "soleus"
  ]
 },
 {
  "id": "hollow-hold",
  "region": "karin",
  "name": "Hollow Hold (Kayık Duruşu)",
  "type": "time",
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Sırtüstü uzan, kollarını başının üstüne, bacaklarını düz uzat.",
   "Belini yere bastır, karnını sık.",
   "Omuzlarını ve bacaklarını yerden biraz kaldırıp vücudunu kayık şekline getir.",
   "Belin yerden ayrılmadan bu duruşu koru, nefes almaya devam et."
  ],
  "tips": [
   "Belin yerden kalkıyorsa bacaklarını yükselt veya dizlerini bük.",
   "Çeneni hafifçe göğsüne yaklaştır, boynunu kasma."
  ],
  "met": 3.8,
  "sub": "ust",
  "equip": "body",
  "alt": "Hollow Body Hold",
  "en": "Hollow Body Hold",
  "aka": [
   "hollow body",
   "hollow body hold",
   "hollow hold",
   "kayik durusu",
   "kayık duruşu",
   "muz duruşu"
  ]
 },
 {
  "id": "v-up",
  "region": "karin",
  "name": "V Mekik",
  "type": "bodyweight",
  "img": [
   "img/v-up-0.jpg",
   "img/v-up-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "intermediate",
  "steps": [
   "Sırtüstü uzan, kollarını başının üstüne, bacaklarını düz uzat.",
   "Gövdeni ve düz bacaklarını aynı anda kaldır, vücudun V şeklini alsın.",
   "Tepede ellerinle ayak uçlarına uzan.",
   "Kontrollü şekilde başlangıca in, yere tamamen bırakma."
  ],
  "tips": [
   "Hareketi savrularak değil, karnınla yap.",
   "Zor geliyorsa dizlerini bükerek başla."
  ],
  "met": 4.5,
  "sub": "ust",
  "equip": "body",
  "alt": "V-Up",
  "en": "V-Up",
  "aka": [
   "caki mekik",
   "jackknife",
   "v mekik",
   "v up",
   "v-up",
   "çakı mekik"
  ]
 },
 {
  "id": "ball-crunch",
  "region": "karin",
  "name": "Pilates Topunda Mekik",
  "type": "bodyweight",
  "img": [
   "img/ball-crunch-0.jpg",
   "img/ball-crunch-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Pilates topuna bel boşluğun topa oturacak şekilde uzan, ayakların yere tam bassın.",
   "Ellerini göğsünde çaprazla veya şakaklarına koy.",
   "Karnını sıkarak omuzlarını ve üst sırtını toptan kaldır.",
   "Tepede bir an sık, yavaşça geri uzanıp karnını ger."
  ],
  "tips": [
   "Kalçanı sabit tut, top yuvarlanmasın.",
   "Boynundan çekme; çenenle göğsün arasında boşluk kalsın."
  ],
  "met": 3.5,
  "sub": "ust",
  "equip": "other",
  "alt": "Stability Ball Crunch",
  "en": "Stability Ball Crunch",
  "aka": [
   "pilates topu mekik",
   "pilates topunda crunch",
   "stability ball crunch",
   "swiss ball crunch",
   "topta mekik"
  ]
 },
 {
  "id": "hanging-knee-raise",
  "region": "karin",
  "name": "Asılı Diz Çekme",
  "type": "bodyweight",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Barı omuz genişliğinde üstten kavra ve kolların düz şekilde asıl.",
   "Karnını sık, dizlerini bükerek göğsüne doğru çek.",
   "Tepede kalçanı hafifçe öne kıvır ve bir an bekle.",
   "Bacaklarını sallanmadan yavaşça indir."
  ],
  "tips": [
   "Sallanarak hız alma; her tekrara durarak başla.",
   "Omuzlarını kulaklarından uzak tut."
  ],
  "met": 4,
  "sub": "alt",
  "equip": "body",
  "alt": "Hanging Knee Raise",
  "en": "Hanging Knee Raise",
  "aka": [
   "asili diz cekme",
   "asılı diz çekme",
   "barda diz çekme",
   "barda karın",
   "hanging knee raise"
  ]
 },
 {
  "id": "flutter-kicks",
  "region": "karin",
  "name": "Makas (Flutter Kick)",
  "type": "time",
  "img": [
   "img/flutter-kicks-0.jpg",
   "img/flutter-kicks-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Ön bacak"
  ],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, ellerini kalçanın yanına veya altına koy.",
   "Belini yere bastır, düz bacaklarını yerden biraz kaldır.",
   "Bacaklarını küçük ve hızlı hareketlerle sırayla yukarı aşağı çırp.",
   "Süre boyunca topuklarını yere değdirme."
  ],
  "tips": [
   "Belin yerden kalkıyorsa bacaklarını biraz daha yükselt.",
   "Nefesini tutma."
  ],
  "met": 4,
  "sub": "alt",
  "equip": "body",
  "alt": "Flutter Kicks",
  "en": "Flutter Kicks",
  "aka": [
   "alt karın makas",
   "bacak cirpma",
   "bacak çırpma",
   "flutter kick",
   "flutter kicks",
   "makas"
  ]
 },
 {
  "id": "toes-to-bar",
  "region": "karin",
  "name": "Ayak Uçları Bara",
  "type": "bodyweight",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Latissimus",
   "Ön kol"
  ],
  "level": "expert",
  "steps": [
   "Barı omuz genişliğinden biraz geniş, üstten kavra ve asıl.",
   "Karnını sık, sırt kaslarınla barı hafifçe aşağı bastır.",
   "Bacaklarını düz tutarak kaldır ve ayak uçlarını bara değdir.",
   "Bacaklarını kontrollü şekilde indir, sallanmayı durdur."
  ],
  "tips": [
   "Önce asılı diz çekme ve asılı bacak kaldırmada ustalaş.",
   "Tutuşun yoruluyorsa seti kes; bardan kayma."
  ],
  "met": 5,
  "sub": "alt",
  "equip": "body",
  "alt": "Toes-to-Bar",
  "en": "Toes-to-Bar",
  "aka": [
   "asılı bacak kaldırma",
   "ayak uclari bara",
   "ayaklar bara",
   "t2b",
   "toes to bar",
   "toes-to-bar"
  ]
 },
 {
  "id": "captain-leg-raise",
  "region": "karin",
  "name": "Paralel Barda Düz Bacak Kaldırma",
  "type": "bodyweight",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Ön bacak"
  ],
  "level": "intermediate",
  "steps": [
   "İstasyona çık, sırtını yastığa yasla, ön kollarını desteklere koyup tutacakları kavra.",
   "Omuzlarını aşağıda tut, bacaklarını düz şekilde aşağı sarkıt.",
   "Karnını sıkarak düz bacaklarını yere paralel olana kadar kaldır.",
   "Tepede bir an bekle, sallanmadan yavaşça indir."
  ],
  "tips": [
   "Belini yastıktan ayırma, hız alarak savurma.",
   "Zor geliyorsa dizlerini bükerek yap."
  ],
  "met": 4,
  "sub": "alt",
  "equip": "body",
  "alt": "Captain's Chair Leg Raise",
  "en": "Captain's Chair Leg Raise",
  "aka": [
   "captain chair",
   "captain's chair leg raise",
   "dikey bacak kaldırma",
   "kaptan sandalyesi",
   "paralel barda bacak kaldırma",
   "paralel barda duz bacak kaldirma"
  ]
 },
 {
  "id": "seated-knee-tuck",
  "region": "karin",
  "name": "Oturarak Diz Çekme",
  "type": "bodyweight",
  "img": [
   "img/seated-knee-tuck-0.jpg",
   "img/seated-knee-tuck-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Ön bacak"
  ],
  "level": "beginner",
  "steps": [
   "Sehpanın veya minderin kenarına otur, ellerinle arkadan kenarı tut.",
   "Gövdeni hafifçe geriye yatır, bacaklarını öne uzatıp yerden kaldır.",
   "Dizlerini göğsüne çekerken gövdeni dizlerine yaklaştır.",
   "Bacaklarını yere değdirmeden tekrar uzat."
  ],
  "tips": [
   "Sırtını yuvarlama, göğsün açık kalsın.",
   "Hareketi yavaş ve kontrollü yap."
  ],
  "met": 3.8,
  "sub": "alt",
  "equip": "body",
  "alt": "Seated Knee Tuck",
  "en": "Seated Knee Tuck",
  "aka": [
   "knee tuck",
   "oturarak diz cekme",
   "oturarak diz çekme",
   "seated knee tuck",
   "sehpada diz çekme"
  ]
 },
 {
  "id": "wood-chop-high",
  "region": "karin",
  "name": "Kabloda Odun Kesme (Yukarıdan Aşağı)",
  "type": "weight",
  "img": [
   "img/wood-chop-high-0.jpg",
   "img/wood-chop-high-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Makarayı en üst seviyeye ayarla, makineye yan dur ve tutacağı iki elinle kavra.",
   "Ayakların omuz genişliğinde, kolların düz, ellerin makara tarafındaki omzunun üstünde olsun.",
   "Gövdeni döndürerek tutacağı çapraz şekilde karşı dizinin dışına doğru indir.",
   "Kontrollü şekilde başlangıca dön; tekrarları bitirince yön değiştir."
  ],
  "tips": [
   "Kollarınla çekme; hareket gövdenin dönüşünden gelsin.",
   "Arka ayağının topuğunu kaldırıp kalçanla birlikte dön, belini bükme."
  ],
  "met": 4,
  "sub": "yan",
  "equip": "cable",
  "alt": "Cable Wood Chop (High to Low)",
  "en": "Cable Wood Chop (High to Low)",
  "aka": [
   "cable wood chop (high to low)",
   "kabloda odun kesme",
   "odun kesme",
   "wood chop",
   "woodchopper",
   "yukarıdan aşağı odun kesme"
  ]
 },
 {
  "id": "wood-chop-low",
  "region": "karin",
  "name": "Kabloda Odun Kesme (Aşağıdan Yukarı)",
  "type": "weight",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Omuz",
   "Kalça"
  ],
  "level": "beginner",
  "steps": [
   "Makarayı en alt seviyeye ayarla, makineye yan dur ve tutacağı iki elinle kavra.",
   "Hafifçe çömel, ellerin makara tarafındaki dizinin dışında olsun.",
   "Bacaklarınla itip gövdeni döndürerek tutacağı çapraz şekilde karşı omzunun üstüne kaldır.",
   "Kontrollü şekilde başlangıca dön; tekrarları bitirince yön değiştir."
  ],
  "tips": [
   "Kolların düz kalsın; güç bacak ve gövdeden gelsin.",
   "Belini yuvarlama, göğsün dik olsun."
  ],
  "met": 4,
  "sub": "yan",
  "equip": "cable",
  "alt": "Cable Wood Chop (Low to High)",
  "en": "Cable Wood Chop (Low to High)",
  "aka": [
   "aşağıdan yukarı odun kesme",
   "cable wood chop (low to high)",
   "kabloda odun kesme",
   "low to high",
   "reverse wood chop",
   "ters odun kesme"
  ]
 },
 {
  "id": "cable-twist",
  "region": "karin",
  "name": "Kabloda Gövde Rotasyonu",
  "type": "weight",
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makarayı göğüs hizasına ayarla, makineye yan dur ve tutacağı iki elinle kavra.",
   "Kollarını göğsünün önünde düz uzat, ayakların omuz genişliğinde, dizlerin hafif bükük olsun.",
   "Kalçanı sabit tutup gövdeni makaradan uzağa doğru döndür.",
   "Yavaşça başlangıca dön; tekrarları bitirince yön değiştir."
  ],
  "tips": [
   "Kollarını bükme; eller hep göğsünün önünde kalsın.",
   "Ağırlığı düşük tut, hareketi savurmadan yap."
  ],
  "met": 3.5,
  "sub": "yan",
  "equip": "cable",
  "alt": "Cable Torso Twist",
  "en": "Cable Torso Twist",
  "aka": [
   "cable rotation",
   "cable torso twist",
   "cable twist",
   "govde rotasyonu",
   "kabloda dönüş",
   "kabloda twist"
  ]
 },
 {
  "id": "torso-rotation-machine",
  "region": "karin",
  "name": "Gövde Rotasyon Makinesi",
  "type": "weight",
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Makineye otur, dizlerini yastıkların arasına yerleştir ve tutacakları kavra.",
   "Başlangıç açısını gövden bir yana rahatça dönük olacak şekilde ayarla.",
   "Karnının yan kaslarını sıkarak gövdeni karşı tarafa doğru döndür.",
   "Yavaşça geri dön; tekrarları bitirince diğer yöne ayarla."
  ],
  "tips": [
   "Hafif ağırlıkla ve yavaş çalış, ağırlığı savurma.",
   "Dönüş açısını zorlama; bel ağrısı hissedersen bırak."
  ],
  "met": 3,
  "sub": "yan",
  "equip": "machine",
  "alt": "Torso Rotation Machine",
  "en": "Torso Rotation Machine",
  "aka": [
   "govde rotasyon makinesi",
   "rotary torso",
   "rotasyon makinesi",
   "torso rotation",
   "torso rotation machine",
   "twist makinesi"
  ]
 },
 {
  "id": "landmine-rotation",
  "region": "karin",
  "name": "Landmine Rotasyon",
  "type": "weight",
  "img": [
   "img/landmine-rotation-0.jpg",
   "img/landmine-rotation-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "Halterin bir ucunu landmine aparatına veya köşeye sabitle, diğer ucunu iki elinle kavra.",
   "Ayaklarını omuzdan geniş aç, barın ucunu kolların düz şekilde yüz hizasına kaldır.",
   "Gövdeni ve kalçanı döndürerek barı yay çizerek bir kalçanın yanına indir.",
   "Aynı yaydan geri kaldırıp diğer tarafa indir."
  ],
  "tips": [
   "Kollarını düz tut, karnını sıkı tut.",
   "Dönerken arka ayağının topuğunu kaldır, dizin burkulmasın."
  ],
  "met": 5,
  "sub": "yan",
  "equip": "barbell",
  "alt": "Landmine Rotation",
  "en": "Landmine Rotation",
  "aka": [
   "barla gövde dönüşü",
   "landmine 180",
   "landmine rotasyon",
   "landmine rotation",
   "landmine twist",
   "russian twist landmine"
  ]
 },
 {
  "id": "windshield-wiper",
  "region": "karin",
  "name": "Yatarak Silecek",
  "type": "bodyweight",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Bel"
  ],
  "level": "intermediate",
  "steps": [
   "Sırtüstü uzan, kollarını yanlara açıp avuçlarını yere bastır.",
   "Bacaklarını birleştirip düz şekilde yukarı kaldır; kalça 90° olsun.",
   "Bacaklarını yere değdirmeden yavaşça bir yana indir.",
   "Karnınla geri kaldır ve diğer yana indir."
  ],
  "tips": [
   "Omuzların yerden kalkmasın.",
   "Zor geliyorsa dizlerini 90° bükerek yap."
  ],
  "met": 4,
  "sub": "yan",
  "equip": "body",
  "alt": "Lying Windshield Wiper",
  "en": "Lying Windshield Wiper",
  "aka": [
   "cam silecegi",
   "cam sileceği",
   "lying windshield wiper",
   "silecek",
   "windshield wiper",
   "yatarak silecek"
  ]
 },
 {
  "id": "hanging-oblique-raise",
  "region": "karin",
  "name": "Asılı Çapraz Diz Çekme",
  "type": "bodyweight",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Ön kol"
  ],
  "level": "intermediate",
  "steps": [
   "Barı omuz genişliğinde üstten kavra ve asıl.",
   "Karnını sık, dizlerini bükerek bir yana, omzuna doğru çapraz çek.",
   "Tepede kalçanı o yana kıvırıp bir an bekle.",
   "Yavaşça indir ve diğer yana tekrarla."
  ],
  "tips": [
   "Sallanarak hız alma.",
   "Dönüş belden ve kalçadan gelsin, omuzların sabit kalsın."
  ],
  "met": 4.5,
  "sub": "yan",
  "equip": "body",
  "alt": "Hanging Oblique Knee Raise",
  "en": "Hanging Oblique Knee Raise",
  "aka": [
   "asili capraz diz cekme",
   "asılı yan diz çekme",
   "barda yan karın",
   "hanging oblique knee raise",
   "hanging oblique raise",
   "oblik diz çekme"
  ]
 },
 {
  "id": "heel-touches",
  "region": "karin",
  "name": "Topuk Dokunma",
  "type": "bodyweight",
  "img": [
   "img/heel-touches-0.jpg",
   "img/heel-touches-1.jpg"
  ],
  "primary": [
   "Karın"
  ],
  "secondary": [],
  "level": "beginner",
  "steps": [
   "Sırtüstü uzan, dizlerini bük, ayaklarını kalça genişliğinden biraz açık yere bas.",
   "Kollarını yanlarında uzat, omuzlarını yerden hafifçe kaldır.",
   "Gövdeni yana bükerek sağ elinle sağ topuğuna dokun.",
   "Ortaya dön ve sol elinle sol topuğuna dokun; sırayla devam et."
  ],
  "tips": [
   "Omuzların set boyunca yerden kalkık kalsın.",
   "Boynunu kasma, bakışın tavana dönük olsun."
  ],
  "met": 3.5,
  "sub": "yan",
  "equip": "body",
  "alt": "Heel Touches",
  "en": "Heel Touches",
  "aka": [
   "heel taps",
   "heel touch",
   "heel touches",
   "topuga dokunma",
   "topuk dokunma",
   "yan mekik"
  ]
 },
 {
  "id": "bird-dog",
  "region": "karin",
  "name": "Bird Dog (Çapraz Uzanış)",
  "type": "bodyweight",
  "primary": [
   "Karın",
   "Bel"
  ],
  "secondary": [
   "Kalça",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Eller omuzların, dizler kalçanın altında olacak şekilde dört ayak pozisyonu al.",
   "Karnını sık, sırtını düz tut.",
   "Sağ kolunu öne, sol bacağını arkaya yere paralel olana kadar uzat.",
   "Bir an bekle, yavaşça indir ve diğer çaprazla tekrarla."
  ],
  "tips": [
   "Kalçan yana dönmesin, belin çukurlaşmasın.",
   "Hareketi yavaş yap; amaç denge ve kontrol."
  ],
  "met": 3,
  "sub": "core",
  "equip": "body",
  "alt": "Bird Dog",
  "en": "Bird Dog",
  "aka": [
   "bird dog",
   "capraz uzanis",
   "dört ayak çapraz uzanma",
   "kuş köpek",
   "çapraz uzanış"
  ]
 },
 {
  "id": "plank-shoulder-tap",
  "region": "karin",
  "name": "Omuz Dokunuşlu Plank",
  "type": "bodyweight",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Omuz",
   "Triceps"
  ],
  "level": "intermediate",
  "steps": [
   "Eller omuzların altında, kollar düz, şınav pozisyonunda dur.",
   "Ayaklarını kalça genişliğinden biraz geniş aç, karnını ve kalçanı sık.",
   "Bir elini kaldırıp karşı omzuna dokun ve yere geri koy.",
   "Diğer elinle tekrarla; sırayla devam et."
  ],
  "tips": [
   "Kalçan sağa sola sallanmasın.",
   "Ayaklarını açtıkça denge kolaylaşır."
  ],
  "met": 4,
  "sub": "core",
  "equip": "body",
  "alt": "Plank with Shoulder Taps",
  "en": "Plank with Shoulder Taps",
  "aka": [
   "omuz dokunuslu plank",
   "omuz dokunuşlu plank",
   "omuza dokunma",
   "plank shoulder taps",
   "plank with shoulder taps",
   "shoulder tap"
  ]
 },
 {
  "id": "knee-plank",
  "region": "karin",
  "name": "Diz Üstü Plank",
  "type": "time",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Dirsekler omuzların altında, ön kollar yerde, dizlerinin üstünde dur.",
   "Kalçanı öne indirip vücudunu başından dizlerine düz bir çizgi yap.",
   "Karnını ve kalçanı sık, nefes almaya devam et."
  ],
  "tips": [
   "Kalçanı havaya dikme, belin de çökmesin.",
   "Rahat gelince tam plank'e geç."
  ],
  "met": 3,
  "sub": "core",
  "equip": "body",
  "alt": "Kneeling Plank",
  "en": "Kneeling Plank",
  "aka": [
   "diz ustu plank",
   "diz üstü plank",
   "dizde plank",
   "knee plank",
   "kneeling plank",
   "kolay plank"
  ]
 },
 {
  "id": "dragon-flag",
  "region": "karin",
  "name": "Dragon Flag",
  "type": "bodyweight",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Latissimus",
   "Bel",
   "Kalça"
  ],
  "level": "expert",
  "steps": [
   "Sehpaya sırtüstü uzan, başının arkasından sehpanın kenarını sıkıca kavra.",
   "Bacaklarını ve kalçanı kaldır; ağırlığın üst sırtında ve omuzlarında olsun.",
   "Vücudunu omuzdan ayağa düz tutarak yavaşça sehpaya doğru indir.",
   "Sehpaya değmeden hemen önce dur ve kalçanı bükmeden tekrar yukarı kaldır."
  ],
  "tips": [
   "Ağırlığı boynuna değil üst sırtına ver; belin çukurlaşıyorsa seti kes.",
   "Önce dizler bükülü veya yalnızca iniş (negatif) tekrarlarıyla çalış."
  ],
  "met": 6,
  "sub": "core",
  "equip": "body",
  "alt": "Dragon Flag",
  "en": "Dragon Flag",
  "aka": [
   "bruce lee karın",
   "dragon flag",
   "dragon flag karin",
   "ejderha bayragi",
   "ejderha bayrağı"
  ]
 },
 {
  "id": "l-sit",
  "region": "karin",
  "name": "L Oturuşu",
  "type": "time",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Ön bacak",
   "Triceps",
   "Omuz"
  ],
  "level": "expert",
  "steps": [
   "Paralel barların veya iki tutacağın arasında dur, barları kavra.",
   "Kollarını kilitleyip omuzlarını aşağı bastırarak vücudunu kaldır.",
   "Düz bacaklarını birleştirip yere paralel olana kadar kaldır; gövdenle L şekli oluştur.",
   "Dizlerini bükmeden bu duruşu koru."
  ],
  "tips": [
   "Omuzların kulaklarına çıkmasın, göğsün dik olsun.",
   "Önce dizler bükülü veya tek bacak uzatarak çalış."
  ],
  "met": 5,
  "sub": "core",
  "equip": "body",
  "alt": "L-Sit",
  "en": "L-Sit",
  "aka": [
   "l duruşu",
   "l oturusu",
   "l oturuşu",
   "l sit",
   "l-sit",
   "paralel barda l"
  ]
 },
 {
  "id": "power-clean",
  "region": "tum",
  "name": "Power Clean (Güç Omuzlama)",
  "type": "weight",
  "img": [
   "img/power-clean-0.jpg",
   "img/power-clean-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak",
   "Trapez"
  ],
  "level": "expert",
  "steps": [
   "Ayakların kalça genişliğinde, bar ayak ortasının üstünde; barı omuzdan biraz geniş üstten kavra, sırtın düz, göğsün dik olsun.",
   "Bacaklarınla iterek barı vücuduna yakın şekilde dizlerinin üstüne kaldır.",
   "Bar uyluk ortasına gelince kalça, diz ve ayak bileklerini patlayıcı şekilde aç, omuzlarını silk.",
   "Dirseklerini hızla öne çevirip barı hafif çömelerek omuzlarında karşıla ve dik dur."
  ],
  "tips": [
   "Tekniği bir antrenörle ve boş barla öğren.",
   "Barı kollarınla çekme; güç kalçadan gelir, kollar en son bükülür."
  ],
  "met": 7,
  "sub": "olimpik",
  "equip": "barbell",
  "alt": "Power Clean",
  "en": "Power Clean",
  "aka": [
   "guc omuzlama",
   "güç omuzlama",
   "olimpik kaldırış",
   "omuzlama",
   "power clean"
  ]
 },
 {
  "id": "hang-power-clean",
  "region": "tum",
  "name": "Askıdan Power Clean",
  "type": "weight",
  "img": [
   "img/hang-power-clean-0.jpg",
   "img/hang-power-clean-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak",
   "Trapez"
  ],
  "level": "intermediate",
  "steps": [
   "Barı omuzdan biraz geniş üstten kavrayıp dik dur.",
   "Dizlerini hafifçe bük, kalçanı geri itip barı dizlerinin hemen üstüne indir; sırtın düz olsun.",
   "Kalça, diz ve ayak bileklerini patlayıcı şekilde aç, omuzlarını silk.",
   "Dirseklerini hızla öne çevirip barı hafif çömelerek omuzlarında karşıla ve dik dur."
  ],
  "tips": [
   "Tekniği bir antrenörle ve hafif barla öğren.",
   "Bar vücuduna yakın gitsin; dirseklerin karşılamada yüksek olsun."
  ],
  "met": 6.5,
  "sub": "olimpik",
  "equip": "barbell",
  "alt": "Hang Power Clean",
  "en": "Hang Power Clean",
  "aka": [
   "askidan power clean",
   "askıdan clean",
   "askıdan omuzlama",
   "hang clean",
   "hang power clean"
  ]
 },
 {
  "id": "clean-jerk",
  "region": "tum",
  "name": "Silkme (Clean & Jerk)",
  "type": "weight",
  "img": [
   "img/clean-jerk-0.jpg",
   "img/clean-jerk-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Ön bacak",
   "Kalça"
  ],
  "level": "expert",
  "steps": [
   "Barı yerden omuzlama (clean) ile omuzlarına al: bacaklarınla çek, kalçanı patlayıcı şekilde aç ve barın altına çömelerek omuzlarında karşıla.",
   "Ayağa kalk, karnını sık, dirseklerini hafifçe öne al.",
   "Dizlerini kısa ve dik bir hareketle büküp patlayıcı şekilde yukarı it.",
   "Barın altına makas adımıyla gir, kollarını baş üstünde kilitle ve ayaklarını birleştirip dik dur."
  ],
  "tips": [
   "Tekniği bir antrenörle ve boş barla öğren.",
   "Barı baş üstünde sabitlemeden ayaklarını toplama."
  ],
  "met": 7,
  "sub": "olimpik",
  "equip": "barbell",
  "alt": "Clean and Jerk",
  "en": "Clean and Jerk",
  "aka": [
   "clean and jerk",
   "clean jerk",
   "olimpik halter",
   "omuzlama ve silkme",
   "silkme"
  ]
 },
 {
  "id": "snatch",
  "region": "tum",
  "name": "Koparma (Snatch)",
  "type": "weight",
  "img": [
   "img/snatch-0.jpg",
   "img/snatch-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Kalça",
   "Ön bacak"
  ],
  "level": "expert",
  "steps": [
   "Ayakların kalça genişliğinde, barı çok geniş tutuşla üstten kavra; sırtın düz, göğsün dik, kolların düz olsun.",
   "Bacaklarınla iterek barı vücuduna yakın şekilde dizlerinin üstüne kaldır.",
   "Bar kasık hizasına gelince kalça, diz ve ayak bileklerini patlayıcı şekilde aç, omuzlarını silk.",
   "Barın altına hızla çömel, barı düz kollarla baş üstünde karşıla ve ayağa kalk."
  ],
  "tips": [
   "Tekniği bir antrenörle ve boş barla öğren.",
   "Önce baş üstü squat'ta hareket açıklığın yeterli olsun."
  ],
  "met": 7,
  "sub": "olimpik",
  "equip": "barbell",
  "alt": "Snatch",
  "en": "Snatch",
  "aka": [
   "koparma",
   "olimpik halter",
   "olimpik koparma",
   "snatch",
   "squat snatch"
  ]
 },
 {
  "id": "power-snatch",
  "region": "tum",
  "name": "Power Snatch (Güç Koparma)",
  "type": "weight",
  "img": [
   "img/power-snatch-0.jpg",
   "img/power-snatch-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Kalça",
   "Trapez"
  ],
  "level": "expert",
  "steps": [
   "Ayakların kalça genişliğinde, barı çok geniş tutuşla üstten kavra; sırtın düz, göğsün dik olsun.",
   "Bacaklarınla iterek barı vücuduna yakın şekilde dizlerinin üstüne kaldır.",
   "Bar kasık hizasına gelince kalça, diz ve ayak bileklerini patlayıcı şekilde aç, omuzlarını silk.",
   "Barı tek harekette baş üstüne çek, hafif çömelerek düz kollarla karşıla ve dik dur."
  ],
  "tips": [
   "Tekniği bir antrenörle ve boş barla öğren.",
   "Bar vücuduna yakın gitsin; öne savurma."
  ],
  "met": 7,
  "sub": "olimpik",
  "equip": "barbell",
  "alt": "Power Snatch",
  "en": "Power Snatch",
  "aka": [
   "guc koparma",
   "güç koparma",
   "koparma",
   "olimpik kaldırış",
   "power snatch"
  ]
 },
 {
  "id": "clean",
  "region": "tum",
  "name": "Omuzlama (Clean)",
  "type": "weight",
  "img": [
   "img/clean-0.jpg",
   "img/clean-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Ön bacak",
   "Kalça",
   "Trapez"
  ],
  "level": "expert",
  "steps": [
   "Ayakların kalça genişliğinde, bar ayak ortasının üstünde; barı omuzdan biraz geniş üstten kavra, sırtın düz, göğsün dik olsun.",
   "Bacaklarınla iterek barı vücuduna yakın şekilde dizlerinin üstüne kaldır.",
   "Bar uyluk ortasına gelince kalça, diz ve ayak bileklerini patlayıcı şekilde aç, omuzlarını silk.",
   "Barın altına tam çömel, dirseklerini hızla öne çevirip barı omuzlarında karşıla ve ayağa kalk."
  ],
  "tips": [
   "Tekniği bir antrenörle ve boş barla öğren.",
   "Önce ön squat ve power clean'de ustalaş."
  ],
  "met": 7,
  "sub": "olimpik",
  "equip": "barbell",
  "alt": "Clean",
  "en": "Clean",
  "aka": [
   "clean",
   "full clean",
   "olimpik omuzlama",
   "omuzlama",
   "squat clean"
  ]
 },
 {
  "id": "overhead-squat",
  "region": "tum",
  "name": "Baş Üstü Squat",
  "type": "weight",
  "img": [
   "img/overhead-squat-0.jpg",
   "img/overhead-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Omuz",
   "Karın",
   "Trapez"
  ],
  "level": "expert",
  "steps": [
   "Barı çok geniş (koparma) tutuşuyla kavra ve kolların kilitli şekilde baş üstünde tut.",
   "Ayaklarını omuz genişliğinde aç, ayak uçların hafif dışa baksın, karnını sık.",
   "Bar ayak ortasının üstünde kalacak şekilde, gövden dik, kontrollü çömel.",
   "Topuklarınla itip barı yukarı doğru bastırarak ayağa kalk."
  ],
  "tips": [
   "Önce sopa veya boş barla çalış; omuz ve ayak bileği hareketliliği ister.",
   "Dirseklerin bükülmesin, bar öne kaçmasın."
  ],
  "met": 6,
  "sub": "olimpik",
  "equip": "barbell",
  "alt": "Overhead Squat",
  "en": "Overhead Squat",
  "aka": [
   "bas ustu squat",
   "baş üstü squat",
   "koparma squatı",
   "ohs",
   "overhead squat"
  ]
 },
 {
  "id": "clean-press",
  "region": "tum",
  "name": "Omuzlama ve Pres",
  "type": "weight",
  "img": [
   "img/clean-press-0.jpg",
   "img/clean-press-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Kalça",
   "Triceps"
  ],
  "level": "intermediate",
  "steps": [
   "Ayakların kalça genişliğinde, barı omuzdan biraz geniş üstten kavra; sırtın düz olsun.",
   "Bacaklarınla itip kalçanı patlayıcı şekilde açarak barı omuzlarına al.",
   "Dik dur, karnını ve kalçanı sık.",
   "Barı baş üstüne kolların kilitlenene kadar it, önce omuzlarına sonra kontrollü şekilde yere indir."
  ],
  "tips": [
   "Omuzlamayı hafif barla, mümkünse bir antrenörle öğren.",
   "Pres sırasında belini geriye yatırma."
  ],
  "met": 6.5,
  "sub": "olimpik",
  "equip": "barbell",
  "alt": "Clean and Press",
  "en": "Clean and Press",
  "aka": [
   "clean and press",
   "clean press",
   "halter clean press",
   "omuzlama pres",
   "omuzlama ve pres"
  ]
 },
 {
  "id": "db-snatch",
  "region": "tum",
  "name": "Tek Kol Dambıl Koparma",
  "type": "weight",
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Kalça",
   "Trapez"
  ],
  "level": "intermediate",
  "steps": [
   "Ayaklarını omuz genişliğinde aç, dambılı ayaklarının arasına yere koy.",
   "Sırtın düz şekilde çömel, dambılı tek elinle üstten kavra.",
   "Bacaklarınla ve kalçanla patlayıcı şekilde yüksel, dambılı vücuduna yakın yukarı çek.",
   "Dambılın altına hafifçe çömelip düz kolla baş üstünde karşıla, dik dur ve indirip kol değiştir."
  ],
  "tips": [
   "Dambılı kolunla değil, bacak ve kalça gücüyle kaldır.",
   "Hafif ağırlıkla başla; sırtını yuvarlama."
  ],
  "met": 7,
  "sub": "olimpik",
  "equip": "dumbbell",
  "alt": "Dumbbell Snatch",
  "en": "Dumbbell Snatch",
  "aka": [
   "dambil koparma",
   "dambıl koparma",
   "db snatch",
   "dumbbell snatch",
   "tek kol snatch"
  ]
 },
 {
  "id": "turkish-getup",
  "region": "tum",
  "name": "Turkish Get-Up (Türk Kalkışı)",
  "type": "weight",
  "img": [
   "img/turkish-getup-0.jpg",
   "img/turkish-getup-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Karın",
   "Kalça"
  ],
  "level": "intermediate",
  "steps": [
   "Sırtüstü uzan, kettlebell'i sağ elinle düz kolla yukarı it; sağ dizini bük, sol kolunu ve sol bacağını yana aç.",
   "Gözün kettlebell'de, önce sol dirseğine sonra sol eline doğrul.",
   "Kalçanı kaldır, sol bacağını altından geçirip dizinin üstüne gel ve gövdeni dikleştir.",
   "Öne adım atar gibi ayağa kalk; aynı adımları tersten yaparak geri yat."
  ],
  "tips": [
   "Kolun hep kilitli ve yere dik olsun; gözünü kettlebell'den ayırma.",
   "Önce ağırlıksız veya çok hafif ağırlıkla adımları öğren."
  ],
  "met": 6,
  "sub": "tasima",
  "equip": "kettlebell",
  "alt": "Turkish Get-Up",
  "en": "Turkish Get-Up",
  "aka": [
   "get up",
   "tgu",
   "turk kalkisi",
   "turkish get up",
   "turkish get-up",
   "türk kalkışı"
  ]
 },
 {
  "id": "kb-deadlift",
  "region": "tum",
  "name": "Kettlebell Deadlift",
  "type": "weight",
  "primary": [
   "Kalça",
   "Arka bacak"
  ],
  "secondary": [
   "Bel",
   "Ön bacak",
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Kettlebell'i ayaklarının arasına, ayak bileklerinin hizasına koy; ayakların omuz genişliğinde olsun.",
   "Kalçanı geri itip dizlerini hafifçe bük, sırtın düz şekilde tutacağı iki elinle kavra.",
   "Ayaklarınla yere itip kalçanı öne sürerek dik dur.",
   "Kalçanı geri iterek kettlebell'i kontrollü şekilde yere indir."
  ],
  "tips": [
   "Sırtını yuvarlama, göğsün dik olsun.",
   "Kettlebell vücuduna yakın kalsın; kollarınla çekme."
  ],
  "met": 5,
  "sub": "tasima",
  "equip": "kettlebell",
  "alt": "Kettlebell Deadlift",
  "en": "Kettlebell Deadlift",
  "aka": [
   "gülle deadlift",
   "kb deadlift",
   "kettlebell deadlift",
   "kettlebell ile deadlift",
   "kettlebell yerden kaldırma"
  ]
 },
 {
  "id": "kb-clean",
  "region": "tum",
  "name": "Kettlebell Omuzlama",
  "type": "weight",
  "img": [
   "img/kb-clean-0.jpg",
   "img/kb-clean-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Kalça",
   "Arka bacak",
   "Ön kol"
  ],
  "level": "intermediate",
  "steps": [
   "Kettlebell'i ayaklarının arasına koy, kalçanı geri itip sırtın düz şekilde tek elinle kavra.",
   "Kettlebell'i bacaklarının arasından geriye savur.",
   "Kalçanı patlayıcı şekilde öne sür, dirseğini gövdene yakın tutup kettlebell'i yukarı çek.",
   "Elini kettlebell'in etrafından geçirip omzunun önünde, ön kolunun dışında yumuşakça karşıla."
  ],
  "tips": [
   "Kettlebell bileğine çarpmamalı; geniş yay çizdirme, vücuduna yakın tut.",
   "Bileğin düz, dirseğin gövdene yapışık olsun."
  ],
  "met": 6.5,
  "sub": "tasima",
  "equip": "kettlebell",
  "alt": "Kettlebell Clean",
  "en": "Kettlebell Clean",
  "aka": [
   "gülle omuzlama",
   "kb clean",
   "kettlebell clean",
   "kettlebell omuzlama",
   "tek kol kettlebell clean"
  ]
 },
 {
  "id": "kb-snatch",
  "region": "tum",
  "name": "Kettlebell Koparma",
  "type": "weight",
  "img": [
   "img/kb-snatch-0.jpg",
   "img/kb-snatch-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Kalça",
   "Arka bacak"
  ],
  "level": "expert",
  "steps": [
   "Kettlebell'i ayaklarının arasına koy, kalçanı geri itip sırtın düz şekilde tek elinle kavra.",
   "Kettlebell'i bacaklarının arasından geriye savur.",
   "Kalçanı patlayıcı şekilde öne sür, dirseğini büküp kettlebell'i vücuduna yakın yukarı çek.",
   "Baş hizasında elini tutacağın içinden yukarı doğru it ve kolunu baş üstünde kilitle."
  ],
  "tips": [
   "Önce tek kol salınım ve kettlebell omuzlamada ustalaş.",
   "Kettlebell ön koluna çarpmasın; tepede elini içinden geçir, tutacağı sıkma."
  ],
  "met": 8,
  "sub": "tasima",
  "equip": "kettlebell",
  "alt": "Kettlebell Snatch",
  "en": "Kettlebell Snatch",
  "aka": [
   "gülle koparma",
   "kb snatch",
   "kettlebell koparma",
   "kettlebell snatch",
   "tek kol kettlebell snatch"
  ]
 },
 {
  "id": "kb-clean-press",
  "region": "tum",
  "name": "Kettlebell Omuzlama ve Pres",
  "type": "weight",
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Kalça",
   "Triceps"
  ],
  "level": "intermediate",
  "steps": [
   "Kettlebell'i bacaklarının arasından geriye savur ve kalçanı öne sürerek omzunun önüne al.",
   "Bileğin düz, dirseğin gövdene yakın şekilde dik dur; karnını ve kalçanı sık.",
   "Kettlebell'i baş üstüne kolun kilitlenene kadar it.",
   "Önce omzuna, sonra bacaklarının arasına kontrollü şekilde indirip tekrarla."
  ],
  "tips": [
   "Pres sırasında belini geriye veya yana yatırma.",
   "Kettlebell ön koluna çarpmasın; vücuduna yakın tut."
  ],
  "met": 7,
  "sub": "tasima",
  "equip": "kettlebell",
  "alt": "Kettlebell Clean and Press",
  "en": "Kettlebell Clean and Press",
  "aka": [
   "gülle omuzlama pres",
   "kb clean press",
   "kettlebell clean and press",
   "kettlebell clean press",
   "kettlebell omuzlama pres"
  ]
 },
 {
  "id": "one-arm-kb-swing",
  "region": "tum",
  "name": "Tek Kol Kettlebell Salınımı",
  "type": "weight",
  "img": [
   "img/one-arm-kb-swing-0.jpg",
   "img/one-arm-kb-swing-1.jpg"
  ],
  "primary": [
   "Kalça",
   "Arka bacak"
  ],
  "secondary": [
   "Bel",
   "Omuz",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Ayaklarını omuzdan biraz geniş aç, kettlebell'i önüne koyup tek elinle kavra.",
   "Sırtın düz şekilde kettlebell'i bacaklarının arasından geriye savur.",
   "Kalçanı patlayıcı şekilde öne sürerek kettlebell'i göğüs hizasına kadar savur.",
   "Kettlebell'in inişini kalçanı geri iterek karşıla; tekrarları bitirince kol değiştir."
  ],
  "tips": [
   "Gövden kettlebell tarafına dönmesin, omuzların düz kalsın.",
   "Kolunla kaldırma; güç kalçadan gelir."
  ],
  "met": 8,
  "sub": "tasima",
  "equip": "kettlebell",
  "alt": "One-Arm Kettlebell Swing",
  "en": "One-Arm Kettlebell Swing",
  "aka": [
   "kb swing",
   "one arm swing",
   "one-arm kettlebell swing",
   "tek kol kettlebell swing",
   "tek kol salinim",
   "tek kol swing"
  ]
 },
 {
  "id": "kb-front-squat",
  "region": "tum",
  "name": "Kettlebell Ön Squat",
  "type": "weight",
  "img": [
   "img/kb-front-squat-0.jpg",
   "img/kb-front-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Karın",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "İki kettlebell'i omuzlarının önüne al; bileklerin düz, dirseklerin gövdene yakın olsun.",
   "Ayaklarını omuz genişliğinde aç, karnını sık, göğsün dik olsun.",
   "Dizlerini dışa doğru açarak kalçan diz hizasının altına inene kadar çömel.",
   "Topuklarınla yere itip dik duruşa kalk."
  ],
  "tips": [
   "Dirseklerin düşmesin, sırtın yuvarlanmasın.",
   "Topukların yerden kalkmasın."
  ],
  "met": 6,
  "sub": "tasima",
  "equip": "kettlebell",
  "alt": "Kettlebell Front Squat",
  "en": "Kettlebell Front Squat",
  "aka": [
   "kb front squat",
   "kettlebell front squat",
   "kettlebell on squat",
   "kettlebell ön squat",
   "çift kettlebell squat"
  ]
 },
 {
  "id": "sled-push",
  "region": "tum",
  "name": "Kızak İtme",
  "type": "weight",
  "img": [
   "img/sled-push-0.jpg",
   "img/sled-push-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Baldır",
   "Arka bacak",
   "Karın"
  ],
  "level": "beginner",
  "steps": [
   "Kızağın arkasına geç, tutacakları iki elinle kavra.",
   "Gövdeni öne eğ, sırtın düz, kolların düz veya hafif bükük olsun.",
   "Ayak uçlarınla yere güçlü şekilde itip kısa ve hızlı adımlarla kızağı ileri sür.",
   "Belirlenen mesafe boyunca durmadan devam et."
  ],
  "tips": [
   "Kalçan havaya kalkmasın, belini yuvarlama.",
   "Önce hafif yükle ve kısa mesafeyle başla."
  ],
  "met": 9,
  "sub": "tasima",
  "equip": "other",
  "alt": "Sled Push",
  "en": "Sled Push",
  "aka": [
   "kizak itme",
   "kızak itme",
   "prowler",
   "prowler itme",
   "sled push"
  ]
 },
 {
  "id": "suitcase-carry",
  "region": "tum",
  "name": "Tek Elde Taşıma (Bavul Yürüyüşü)",
  "type": "weight",
  "primary": [
   "Karın",
   "Ön kol"
  ],
  "secondary": [
   "Trapez",
   "Kalça"
  ],
  "level": "beginner",
  "steps": [
   "Ağır bir dambılı ayağının yanına koy; sırtın düz şekilde çömelip tek elinle kavra ve kalk.",
   "Omuzların aynı hizada, gövden dik olsun; karnını sık.",
   "Ağırlık tarafına eğilmeden kısa ve kontrollü adımlarla yürü.",
   "Mesafeyi bitirince ağırlığı yere bırak ve el değiştir."
  ],
  "tips": [
   "Gövden yana yatmasın; boş kolunla dengeni koru.",
   "Omzunu düşürme, kürek kemiğini geride tut."
  ],
  "met": 6,
  "sub": "tasima",
  "equip": "dumbbell",
  "alt": "Suitcase Carry",
  "en": "Suitcase Carry",
  "aka": [
   "bavul yuruyusu",
   "bavul yürüyüşü",
   "suitcase carry",
   "tek el farmer walk",
   "tek elde taşıma"
  ]
 },
 {
  "id": "sled-pull",
  "region": "tum",
  "name": "Kızak Çekme (Geri Geri)",
  "type": "weight",
  "img": [
   "img/sled-pull-0.jpg",
   "img/sled-pull-1.jpg"
  ],
  "primary": [
   "Ön bacak"
  ],
  "secondary": [
   "Kalça",
   "Baldır",
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Kızağa bağlı kayışı veya tutacakları iki elinle kavra, yüzünü kızağa dön.",
   "Kollarını düz tut, hafifçe çömelip gövdeni geriye yasla.",
   "Küçük adımlarla, her adımda bacağını tam açarak geri geri yürü.",
   "Belirlenen mesafe boyunca kayışı gergin tutarak devam et."
  ],
  "tips": [
   "Sırtını düz tut; kollarınla çekme, bacaklarınla it.",
   "Arkandaki zeminin boş olduğundan emin ol."
  ],
  "met": 8,
  "sub": "tasima",
  "equip": "other",
  "alt": "Backward Sled Pull",
  "en": "Backward Sled Pull",
  "aka": [
   "backward sled drag",
   "backward sled pull",
   "geri geri kızak",
   "kizak cekme",
   "kızak çekme",
   "sled pull"
  ]
 },
 {
  "id": "bear-crawl",
  "region": "tum",
  "name": "Ayı Yürüyüşü",
  "type": "time",
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Karın",
   "Ön bacak"
  ],
  "level": "beginner",
  "steps": [
   "Eller omuzların, dizler kalçanın altında dört ayak pozisyonu al.",
   "Dizlerini yerden birkaç santim kaldır, sırtın düz olsun.",
   "Sağ elini ve sol ayağını aynı anda küçük bir adımla öne at.",
   "Diğer çaprazla devam ederek ilerle."
  ],
  "tips": [
   "Kalçanı yükseltme; sırtın masa gibi düz kalsın.",
   "Küçük adımlar at, dizlerin yere yakın olsun."
  ],
  "met": 8,
  "sub": "tasima",
  "equip": "body",
  "alt": "Bear Crawl",
  "en": "Bear Crawl",
  "aka": [
   "ayi yuruyusu",
   "ayı yürüyüşü",
   "bear crawl",
   "dört ayak yürüme",
   "emekleme"
  ]
 },
 {
  "id": "jump-squat",
  "region": "tum",
  "name": "Sıçramalı Squat",
  "type": "bodyweight",
  "img": [
   "img/jump-squat-0.jpg",
   "img/jump-squat-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Baldır",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Ayaklarını omuz genişliğinde aç, göğsün dik olsun.",
   "Kalçanı geri itip uylukların yere paralel olana kadar çömel.",
   "Ayaklarınla yere patlayıcı şekilde itip olabildiğince yükseğe sıçra.",
   "Ayak uçlarından topuğa yumuşakça kon ve doğrudan sonraki çömelişe geç."
  ],
  "tips": [
   "Konarken dizlerin içe çökmesin.",
   "Sessiz ve yumuşak konmaya çalış."
  ],
  "met": 8,
  "sub": "patlayici",
  "equip": "body",
  "alt": "Jump Squat",
  "en": "Jump Squat",
  "aka": [
   "jump squat",
   "sicramali squat",
   "squat jump",
   "sıçramalı squat",
   "zıplamalı squat"
  ]
 },
 {
  "id": "broad-jump",
  "region": "tum",
  "name": "Durarak Uzun Atlama",
  "type": "bodyweight",
  "img": [
   "img/broad-jump-0.jpg",
   "img/broad-jump-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Arka bacak",
   "Baldır"
  ],
  "level": "beginner",
  "steps": [
   "Ayakların omuz genişliğinde, çizginin gerisinde dur.",
   "Kollarını geri savurup kalçanı geri iterek yarım çömel.",
   "Kollarını öne savurarak iki ayakla olabildiğince ileri sıçra.",
   "İki ayağının üstüne dizlerini bükerek yumuşakça kon ve dengeni koru."
  ],
  "tips": [
   "Konarken dizlerin içe çökmesin.",
   "Kaygan olmayan, düz bir zeminde yap."
  ],
  "met": 8,
  "sub": "patlayici",
  "equip": "body",
  "alt": "Broad Jump",
  "en": "Broad Jump",
  "aka": [
   "broad jump",
   "durarak uzun atlama",
   "ileri sıçrama",
   "standing long jump",
   "uzun atlama"
  ]
 },
 {
  "id": "depth-jump",
  "region": "tum",
  "name": "Derinlik Sıçraması",
  "type": "bodyweight",
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Baldır",
   "Arka bacak"
  ],
  "level": "expert",
  "steps": [
   "Alçak bir kutunun kenarında dik dur.",
   "Zıplamadan, bir ayağını öne uzatıp kutudan kendini aşağı bırak.",
   "İki ayağının üstüne aynı anda kon, dizlerini hafifçe bük.",
   "Yere değer değmez beklemeden olabildiğince yükseğe sıçra ve yumuşakça kon."
  ],
  "tips": [
   "Alçak kutuyla (30–40 cm) başla; yerde kalma süren ne kadar kısaysa o kadar iyi.",
   "Az tekrar yap; dizlerin içe çöküyorsa veya topukların yere vuruyorsa kutuyu alçalt."
  ],
  "met": 9,
  "sub": "patlayici",
  "equip": "other",
  "alt": "Depth Jump",
  "en": "Depth Jump",
  "aka": [
   "depth jump",
   "derinlik sicramasi",
   "derinlik sıçraması",
   "drop jump",
   "kutudan düşerek sıçrama"
  ]
 },
 {
  "id": "tuck-jump",
  "region": "tum",
  "name": "Diz Çekerek Sıçrama",
  "type": "bodyweight",
  "img": [
   "img/tuck-jump-0.jpg",
   "img/tuck-jump-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Baldır",
   "Karın"
  ],
  "level": "intermediate",
  "steps": [
   "Ayakların kalça genişliğinde, dizlerin hafif bükük dur.",
   "Çeyrek çömelip kollarını savurarak dik şekilde yukarı sıçra.",
   "Havada dizlerini göğsüne doğru çek.",
   "Bacaklarını açıp ayak uçlarından yumuşakça kon."
  ],
  "tips": [
   "Gövdeni dizlerine eğme; dizlerini göğsüne getir.",
   "Konarken dizlerin içe çökmesin."
  ],
  "met": 9,
  "sub": "patlayici",
  "equip": "body",
  "alt": "Tuck Jump",
  "en": "Tuck Jump",
  "aka": [
   "diz cekerek sicrama",
   "diz çekerek sıçrama",
   "dizleri göğse sıçrama",
   "knee tuck jump",
   "tuck jump"
  ]
 },
 {
  "id": "vertical-jump",
  "region": "tum",
  "name": "Dikey Sıçrama",
  "type": "bodyweight",
  "img": [
   "img/vertical-jump-0.jpg",
   "img/vertical-jump-1.jpg"
  ],
  "primary": [
   "Ön bacak",
   "Kalça"
  ],
  "secondary": [
   "Baldır",
   "Arka bacak"
  ],
  "level": "beginner",
  "steps": [
   "Ayaklarını omuz genişliğinde aç, dik dur.",
   "Kollarını geri savurup hızlıca yarım çömel.",
   "Kollarını yukarı savurarak olabildiğince yükseğe sıçra ve tepede uzan.",
   "Ayak uçlarından topuğa, dizlerini bükerek yumuşakça kon."
  ],
  "tips": [
   "Her sıçramadan önce dengeni topla; amaç azami yükseklik.",
   "Konarken dizlerin içe çökmesin."
  ],
  "met": 8,
  "sub": "patlayici",
  "equip": "body",
  "alt": "Vertical Jump",
  "en": "Vertical Jump",
  "aka": [
   "countermovement jump",
   "dikey sicrama",
   "dikey sıçrama",
   "vertical jump",
   "yukarı zıplama"
  ]
 },
 {
  "id": "mb-side-throw",
  "region": "tum",
  "name": "Sağlık Topu Yana Fırlatma",
  "type": "weight",
  "primary": [
   "Karın"
  ],
  "secondary": [
   "Kalça",
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "Sağlam bir duvara yan dur, ayaklarını omuz genişliğinde aç, topu iki elinle bel hizasında tut.",
   "Dizlerini hafifçe bük, topu duvardan uzak kalçanın yanına götürerek gövdeni döndür.",
   "Arka ayağının üstünde dönerek kalçanı ve gövdeni duvara doğru hızla çevir, topu duvara fırlat.",
   "Topu yakala veya yerden al; tekrarları bitirince yön değiştir."
  ],
  "tips": [
   "Güç kollardan değil, kalça ve gövde dönüşünden gelsin.",
   "Top sekiyorsa geri dönüşüne dikkat et; duvara uygun mesafede dur."
  ],
  "met": 8,
  "sub": "patlayici",
  "equip": "other",
  "alt": "Medicine Ball Rotational Throw",
  "en": "Medicine Ball Rotational Throw",
  "aka": [
   "med ball throw",
   "medicine ball rotational throw",
   "rotational throw",
   "saglik topu yana firlatma",
   "sağlık topu fırlatma",
   "yan top atışı"
  ]
 },
 {
  "id": "burpee",
  "region": "tum",
  "name": "Burpee",
  "type": "bodyweight",
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Göğüs",
   "Ön bacak",
   "Omuz"
  ],
  "level": "intermediate",
  "steps": [
   "Dik dur, çömelip ellerini ayaklarının önünde yere koy.",
   "Ayaklarını geriye sıçratıp şınav pozisyonuna geç ve göğsünü yere indir.",
   "Kendini yukarı itip ayaklarını ellerinin yanına sıçrat.",
   "Dik şekilde yukarı sıçra, ellerini başının üstünde çırp."
  ],
  "tips": [
   "Şınav pozisyonunda belin çökmesin.",
   "Yorulunca sıçramak yerine adım atarak yap."
  ],
  "met": 10,
  "sub": "kondisyon",
  "equip": "body",
  "alt": "Burpee",
  "en": "Burpee",
  "aka": [
   "burpee",
   "burpees",
   "burpi",
   "börpi",
   "şınav sıçrama"
  ]
 },
 {
  "id": "thruster",
  "region": "tum",
  "name": "Thruster (Squat + Pres)",
  "type": "weight",
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Ön bacak",
   "Omuz",
   "Kalça"
  ],
  "level": "intermediate",
  "steps": [
   "Barı omuzlarının önünde tut; dirseklerin önde ve yüksek, ayakların omuz genişliğinde olsun.",
   "Gövden dik şekilde kalçan diz hizasının altına inene kadar çömel.",
   "Topuklarınla itip patlayıcı şekilde kalk ve bu hızla barı baş üstüne it.",
   "Kollarını kilitle, barı omuzlarına indirirken doğrudan sonraki çömelişe geç."
  ],
  "tips": [
   "Barı bacaklarının itişi bitmeden kollarınla itmeye başlama.",
   "Çömelirken dirseklerin düşmesin, topukların yerde kalsın."
  ],
  "met": 9,
  "sub": "kondisyon",
  "equip": "barbell",
  "alt": "Thruster",
  "en": "Thruster",
  "aka": [
   "front squat push press",
   "squat pres",
   "squat press",
   "thruster",
   "traster"
  ]
 },
 {
  "id": "wall-ball",
  "region": "tum",
  "name": "Wall Ball (Duvara Top Atışı)",
  "type": "weight",
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Ön bacak",
   "Omuz",
   "Kalça"
  ],
  "level": "beginner",
  "steps": [
   "Duvara bir kol boyu mesafede dur, sağlık topunu göğsünün önünde, çenenin altında tut.",
   "Ayakların omuz genişliğinde, gövden dik şekilde tam çömel.",
   "Patlayıcı şekilde kalk ve bu hızla topu duvardaki hedefe doğru yukarı fırlat.",
   "Dönen topu ellerin yukarıda karşıla ve doğrudan sonraki çömelişe geç."
  ],
  "tips": [
   "Topu kollarınla değil, bacaklarının gücüyle at.",
   "Çömelirken göğsün düşmesin, topukların yerde kalsın."
  ],
  "met": 9,
  "sub": "kondisyon",
  "equip": "other",
  "alt": "Wall Ball",
  "en": "Wall Ball",
  "aka": [
   "duvar topu",
   "duvara top atisi",
   "duvara top atışı",
   "wall ball",
   "wall ball shot"
  ]
 },
 {
  "id": "battle-ropes",
  "region": "tum",
  "name": "Battle Rope (Halat Sallama)",
  "type": "time",
  "img": [
   "img/battle-ropes-0.jpg",
   "img/battle-ropes-1.jpg"
  ],
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Omuz",
   "Karın",
   "Ön kol"
  ],
  "level": "beginner",
  "steps": [
   "Halatın uçlarını birer elinle kavra, yüzün bağlantı noktasına dönük dur.",
   "Ayaklarını omuz genişliğinde aç, dizlerini bük, kalçanı geri it, sırtın düz olsun.",
   "Kollarını sırayla hızlıca yukarı aşağı sallayarak halatta dalgalar oluştur.",
   "Süre boyunca dalgaların bağlantı noktasına kadar ulaşmasını sağla."
  ],
  "tips": [
   "Belini yuvarlama, karnını sıkı tut.",
   "Omuzlarını kasma; nefesini tutma."
  ],
  "met": 10,
  "sub": "kondisyon",
  "equip": "other",
  "alt": "Battle Ropes",
  "en": "Battle Ropes",
  "aka": [
   "battle rope",
   "battle ropes",
   "halat antrenmanı",
   "halat sallama",
   "savas halati",
   "savaş halatı"
  ]
 },
 {
  "id": "jumping-jack",
  "region": "tum",
  "name": "Jumping Jack",
  "type": "time",
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Baldır",
   "Omuz"
  ],
  "level": "beginner",
  "steps": [
   "Ayakların bitişik, kolların yanlarında dik dur.",
   "Sıçrayarak ayaklarını omuzdan geniş aç, kollarını yanlardan başının üstüne kaldır.",
   "Tekrar sıçrayarak ayaklarını birleştir, kollarını yanlarına indir.",
   "Ritmini bozmadan süre boyunca devam et."
  ],
  "tips": [
   "Ayak uçlarının üstünde, dizlerin hafif bükük şekilde yumuşak kon."
  ],
  "met": 8,
  "sub": "kondisyon",
  "equip": "body",
  "alt": "Jumping Jack",
  "en": "Jumping Jack",
  "aka": [
   "ac kapa ziplama",
   "aç kapa zıplama",
   "jumping jack",
   "jumping jacks",
   "makas zıplama"
  ]
 },
 {
  "id": "high-knees",
  "region": "tum",
  "name": "Yüksek Diz Koşusu",
  "type": "time",
  "primary": [
   "Tüm vücut"
  ],
  "secondary": [
   "Ön bacak",
   "Baldır",
   "Karın"
  ],
  "level": "beginner",
  "steps": [
   "Ayakların kalça genişliğinde dik dur.",
   "Yerinde koşarken dizlerini sırayla kalça hizasına kadar kaldır.",
   "Kollarını dirseklerden bükük şekilde bacaklarınla ters ritimde salla.",
   "Ayak uçlarının üstünde, hızlı ve hafif adımlarla süre boyunca devam et."
  ],
  "tips": [
   "Gövdeni geriye yatırma, karnını sıkı tut.",
   "Topuklarını yere vurma."
  ],
  "met": 9,
  "sub": "kondisyon",
  "equip": "body",
  "alt": "High Knees",
  "en": "High Knees",
  "aka": [
   "diz çekerek koşu",
   "high knees",
   "yerinde koşu",
   "yuksek diz kosusu",
   "yüksek diz"
  ]
 }
];

// Türkçe görünen adlar: arayüzde Türkçe ad önde, uluslararası (İngilizce) ad altta küçük yazılır.
// Salonlarda yerleşmiş kelimeler (squat, deadlift, lunge, plank, dips) korunur.
const TR = {
  'bench': 'Halter Göğüs Presi', 'incline-bench': 'Eğimli Halter Göğüs Presi', 'incline-db': 'Eğimli Dambıl Göğüs Presi', 'db-bench': 'Dambıl Göğüs Presi',
  'dips': 'Paralel Barda Dips', 'db-fly': 'Dambıl Göğüs Açma', 'cable-crossover': 'Kabloda Göğüs Çaprazı', 'pec-deck': 'Makinede Göğüs Açma',
  'chest-press': 'Makine Göğüs Presi', 'pullover': 'Dambıl Pullover', 'decline-bench': 'Aşağı Eğimli Halter Presi', 'incline-fly': 'Eğimli Dambıl Açma',
  'machine-bench': 'Makinede Düz Göğüs Presi', 'low-cable-crossover': 'Alt Makara Göğüs Çaprazı', 'decline-db-press': 'Aşağı Eğimli Dambıl Presi', 'decline-fly': 'Aşağı Eğimli Dambıl Açma',
  'seated-row': 'Oturarak Kablo Kürek', 'shrug': 'Dambıl Omuz Silkme', 'barbell-shrug': 'Halter Omuz Silkme', 'one-arm-cable-row': 'Tek Kol Kablo Kürek',
  'assisted-pullup': 'Destekli Barfiks (Makine)', 'chinup': 'Ters Tutuş Barfiks', 'lat-pulldown': 'Önden Lat Çekiş', 'bb-row': 'Halterle Eğilerek Kürek',
  'db-row': 'Tek Kol Dambıl Kürek', 'straight-arm-pd': 'Düz Kol Kablo Çekiş', 'close-grip-pulldown': 'Dar Tutuş Lat Çekiş', 'vbar-pulldown': 'V Tutacakla Lat Çekiş',
  'tbar-row': 'T-Bar Kürek', 'inverted-row': 'Ters Kürek (Vücut Ağırlığı)', 'db-bent-row': 'Dambılla Eğilerek Kürek', 'good-morning': 'Halterle Öne Eğilme',
  'rack-pull': 'Kısmi Deadlift', 'cable-shrug': 'Kabloda Omuz Silkme', 'machine-shrug': 'Makinede Omuz Silkme', 'hyperextension': 'Bel Ekstansiyonu',
  'front-squat': 'Önde Halterli Squat', 'rdl': 'Romen Deadlift', 'leg-press': 'Bacak Presi', 'leg-curl': 'Yatarak Bacak Bükme',
  'hip-thrust': 'Halterle Kalça İtme', 'hack-squat': 'Makinede Hack Squat', 'seated-leg-curl': 'Oturarak Bacak Bükme', 'seated-calf': 'Oturarak Baldır Kaldırma',
  'smith-squat': 'Smith Makinede Squat', 'standing-leg-curl': 'Ayakta Bacak Bükme', 'squat': 'Halterli Squat', 'goblet-squat': 'Dambılla Goblet Squat',
  'bulgarian': 'Bulgar Split Squat', 'leg-ext': 'Makinede Bacak Açma', 'glute-bridge': 'Kalça Köprüsü', 'box-squat': 'Kutuya Oturarak Squat',
  'bodyweight-squat': 'Vücut Ağırlığıyla Squat', 'step-up': 'Basamağa Çıkma', 'sldl-db': 'Dambılla Düz Bacak Deadlift', 'glute-kickback': 'Geri Kalça Tekmesi',
  'kb-swing': 'Kettlebell Salınımı', 'leg-press-calf': 'Bacak Presinde Baldır', 'smith-calf': 'Smith Makinede Baldır', 'barbell-calf': 'Halterle Baldır Kaldırma',
  'machine-calf': 'Makinede Ayakta Baldır', 'db-shoulder-press': 'Dambıl Omuz Presi', 'lateral-raise': 'Dambılla Yana Açış', 'reverse-fly': 'Arka Omuz Açış',
  'face-pull': 'Kabloda Yüze Çekiş', 'machine-shoulder-press': 'Makine Omuz Presi', 'ohp': 'Ayakta Halter Omuz Presi', 'arnold-press': 'Arnold Pres',
  'front-raise': 'Dambılla Öne Kaldırma', 'upright-row': 'Halterle Dik Çekiş', 'seated-bb-press': 'Oturarak Halter Omuz Presi', 'cable-lateral': 'Kabloda Yana Açış',
  'rear-delt-machine': 'Makinede Arka Omuz Açış', 'plate-raise': 'Plakayla Öne Kaldırma', 'db-upright-row': 'Dambılla Dik Çekiş', 'push-press': 'İtişli Omuz Presi',
  'cable-rear-delt': 'Kabloda Arka Omuz Açış', 'band-pull-apart': 'Bant Açma', 'biceps-curl': 'Dambılla Pazı Bükme', 'hammer-curl': 'Çekiç Tutuş Pazı Bükme',
  'barbell-curl': 'Halterle Pazı Bükme', 'preacher-curl': 'Scott Sehpasında Pazı Bükme', 'triceps-pushdown': 'Kabloda Arka Kol İtiş', 'skull-crusher': 'Yatarak Alına İndirme',
  'triceps-oh': 'Baş Üstü Arka Kol Açma', 'kickback': 'Arka Kol Geri Açış', 'cable-curl': 'Kabloda Pazı Bükme', 'lying-db-ext': 'Yatarak Dambıl Arka Kol Açma',
  'cable-hammer': 'İple Çekiç Tutuş Pazı', 'concentration-curl': 'Konsantrasyon Pazı Bükme', 'bench-dips': 'Sehpada Arka Kol Dips', 'close-grip-bench': 'Dar Tutuş Göğüs Presi',
  'incline-curl': 'Eğimli Sehpada Pazı Bükme', 'ez-curl': 'EZ Barla Pazı Bükme', 'alt-curl': 'Dönüşümlü Dambıl Pazı Bükme', 'reverse-curl': 'Ters Tutuş Pazı Bükme',
  'rope-pushdown': 'İple Arka Kol İtiş', 'dips-triceps': 'Arka Kol Dips', 'cable-oh-ext': 'Kabloda Baş Üstü Arka Kol Açma', 'wrist-curl': 'Bilek Bükme',
  'reverse-wrist-curl': 'Ters Bilek Bükme', 'db-wrist-curl': 'Dambılla Bilek Bükme', 'farmers-walk': 'Ağırlıkla Yürüme', 'wrist-roller': 'Bilek Silindiri',
  'plate-pinch': 'Plaka Sıkıştırma', 'crunch': 'Kısa Mekik', 'sit-up': 'Tam Mekik', 'russian-twist': 'Rus Dönüşü', 'bicycle-crunch': 'Bisiklet Mekik',
  'mountain-climber': 'Dağcı', 'cable-crunch': 'Kabloda Mekik', 'reverse-crunch': 'Ters Mekik', 'oblique-crunch': 'Yan Mekik', 'ab-roller': 'Karın Tekerleği',
  'decline-crunch': 'Eğimli Sehpada Mekik', 'side-bend': 'Dambılla Yana Eğilme', 'dead-bug': 'Ölü Böcek', 'ab-machine': 'Makinede Mekik', 'pallof-press': 'Pallof Pres',
  'calf-raise': 'Baldır Kaldırma', 'lunge': 'Lunge (Hamle)', 'walking-lunge': 'Yürüyen Lunge', 'rear-lunge': 'Geri Lunge',
};
// İngilizce/uluslararası ad: eski ad Türkçeyse ve ikinci ad İngilizceyse o kullanılır
const EN = { 'one-arm-cable-row': 'One-Arm Cable Row', 'chest-press': 'Machine Chest Press', 'hyperextension': 'Back Extension', 'hack-squat': 'Hack Squat', 'machine-bench': 'Machine Bench Press' };
for (const e of EXERCISES) {
  const tr = TR[e.id];
  if (!tr) continue;
  const oldName = e.name, oldAlt = e.alt;
  const enLike = s => s && !/[çğıöşüÇĞİÖŞÜ]/.test(s) && !/\b(ile|ve|da|de|sehpa|tek|kol|kablo|makine|ters|bilek|geri|oblik|arka|omuz|oturarak|ayakta|yan|plaka|bant|dar|ip|vucut|hamle)\b/i.test(s);
  e.en = EN[e.id] || (enLike(oldName) ? oldName.replace(/\s*\((Makine|Paralel Bar)\)/, '') : enLike(oldAlt) ? oldAlt : oldName);
  e.aka = [...new Set([...(e.aka || []), oldName, oldAlt].filter(x => x && x !== tr && x !== e.en))];
  e.name = tr;
  e.alt = e.en;
}

// İkinci dalga düzenlemeleri: yeni ekipman türleri, alt gruplar ve "Tüm Vücut" bölgesi
const PATCH = { 'smith-squat': { equip: 'smith' }, 'smith-calf': { equip: 'smith' }, 'kb-swing': { equip: 'kettlebell' },
  'band-pull-apart': { equip: 'band' }, 'ext-rot-band': { equip: 'band' }, 'int-rot-band': { equip: 'band' },
  'hip-adduction': { sub: 'ic' }, 'hip-abduction': { sub: 'diskalca' } };
for (const e of EXERCISES) {
  if (PATCH[e.id]) Object.assign(e, PATCH[e.id]);
  if (e.region === 'bacak' && e.sub === 'patlayici') e.region = 'tum';
}

// Bölgelerin alt grupları ve ekipman türleri
export const SUBS = {"gogus": [["ust", "Üst göğüs"], ["orta", "Orta göğüs"], ["alt", "Alt göğüs"]], "sirt": [["kanat", "Kanat"], ["orta", "Orta sırt"], ["trapez", "Trapez & boyun"], ["bel", "Bel"]], "bacak": [["on", "Ön bacak"], ["arka", "Arka bacak"], ["kalca", "Kalça"], ["diskalca", "Dış kalça"], ["ic", "İç bacak"], ["baldir", "Baldır & kaval"]], "omuz": [["on", "Ön omuz"], ["yan", "Yan omuz"], ["arka", "Arka omuz"], ["rotator", "Rotator cuff"]], "kol": [["biceps", "Biceps"], ["triceps", "Triceps"], ["onkol", "Ön kol"]], "karin": [["ust", "Üst karın"], ["alt", "Alt karın"], ["yan", "Yan karın & rotasyon"], ["core", "Core"]], "tum": [["olimpik", "Olimpik kaldırış"], ["tasima", "Kettlebell & taşıma"], ["patlayici", "Sıçrama & çeviklik"], ["kondisyon", "Kondisyon"]]};
export const EQUIPMENT = [["barbell", "Halter"], ["dumbbell", "Dambıl"], ["machine", "Makine"], ["smith", "Smith"], ["cable", "Kablo"], ["body", "Vücut ağırlığı"], ["kettlebell", "Kettlebell"], ["band", "Bant"], ["trx", "TRX"], ["other", "Diğer"]];

export const ALIAS = {"superman": "hyperextension"};
export const VIDEO_MB = 62;
export const EX_BY_ID = Object.fromEntries(EXERCISES.map(e => [e.id, e]));
for (const [a, b] of Object.entries(ALIAS)) EX_BY_ID[a] = EX_BY_ID[b];
export const REGION_BY_ID = Object.fromEntries(REGIONS.map(r => [r.id, r]));

// Hareket çizimleri (RepDB): art/<kimlik>-<kare>.webp
import { ART } from './art.js';
for (const e of EXERCISES) if (ART[e.id]) e.art = [...Array(ART[e.id])].map((_, i) => `art/${e.id}-${i}.webp`);

// Seviye düzeltmeleri: kaynak verideki etiketler tutarsızdı (ör. barfiks ve squat "başlangıç", bulgarian "ileri").
// Ölçüt — Başlangıç: makine, kablo, basit dambıl ve vücut ağırlığı. Orta: serbest ağırlıkla temel bileşik hareketler,
// kendi vücudunu çekme/itme, denge isteyen tek taraflı hareketler. İleri: olimpik kaldırışlar ve ileri jimnastik becerileri.
const LEVEL_FIX = {
  intermediate: 'bench incline-bench decline-bench bb-row tbar-row squat ohp upright-row skull-crusher close-grip-bench pullup chinup dips-triceps decline-pushup kb-front-squat hanging-leg-raise bulgarian front-squat push-press copenhagen-plank',
  expert: 'sissy-squat windshield-wiper hang-power-clean turkish-getup',
  beginner: 'calf-raise rear-lunge step-up db-shoulder-press ab-machine face-pull vbar-pulldown plate-raise russian-twist decline-crunch donkey-calf single-leg-press plank-shoulder-tap high-cable-curl spider-curl preacher-hammer-curl lying-db-ext one-arm-cable-row cable-hammer assisted-pullup hip-adduction standing-leg-curl smith-squat',
};
for (const [lv, ids] of Object.entries(LEVEL_FIX)) for (const id of ids.split(' ')) {
  if (!EX_BY_ID[id]) throw new Error('LEVEL_FIX: bilinmeyen hareket ' + id);
  EX_BY_ID[id].level = lv;
}
