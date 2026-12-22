type SeedReview = [author: string, rating: number, content: string];

type SeedProduct = {
  id: number;
  name: string;
  description: string;
  price: number;
  reviews: SeedReview[];
};

// Izmišljeni proizvodi i recenzije za demo prodavnicu.
// Slike su u packages/client/public/products/{id}.svg.
export const products: SeedProduct[] = [
  {
    id: 1,
    name: 'Laptop Vento Air 14',
    description:
      'Lagan laptop za posao i fakultet. Ekran 14" IPS 1920x1200, 8 jezgara, 16 GB RAM (zalemljen, bez proširenja), SSD 512 GB, baterija 60 Wh, 1,3 kg, 2x USB-C, 1x USB-A, HDMI.',
    price: 94990,
    reviews: [
      [
        'Milica J.',
        5,
        'Baterija mi izdrži ceo dan na fakultetu, oko 9 sati. Toliko je lagan da ga ne osetim u rancu.',
      ],
      [
        'Stefan P.',
        4,
        'Brz i tih, tastatura odlična. Jedina mana je što RAM ne može da se proširi.',
      ],
      ['Ivana K.', 5, 'Radim u Wordu i Excelu sa mnogo otvorenih tabova i nijednom nije usporio.'],
      [
        'Nikola R.',
        3,
        'Dobar laptop, ali se dosta zagreje kad renderujem video. Nije za to ni pravljen.',
      ],
      ['Jelena M.', 5, 'Ekran je oštar i prijatan za oči, a kućište deluje kvalitetno.'],
      ['Dušan T.', 2, 'Zvučnici su veoma slabi, bez slušalica ne može da se gleda film.'],
      ['Ana S.', 4, 'Prezadovoljna sam težinom i baterijom. Nedostaje mi još jedan USB port.'],
      [
        'Marko V.',
        4,
        'Za programiranje sasvim dovoljan. Tastatura je prava stvar, touchpad precizan.',
      ],
      ['Teodora B.', 5, 'Pali se za par sekundi, potpuno nečujan u biblioteci.'],
      ['Vladimir Đ.', 3, 'Zvuk loš, kamera prosečna. Sve ostalo je u redu za ovu cenu.'],
      ['Sanja L.', 4, 'Baterija traje dugo kao što piše. Punjač je mali i lako se nosi.'],
    ],
  },
  {
    id: 2,
    name: 'Gejming laptop Orkan G16',
    description:
      'Laptop za igre i zahtevne programe. Ekran 16" 2560x1600 165 Hz, 12 jezgara, 16 GB DDR5 RAM (2 slota, do 64 GB), grafika sa 8 GB memorije, SSD 1 TB, 2,5 kg.',
    price: 189990,
    reviews: [
      [
        'Luka N.',
        5,
        'Sve novije igre idu na visokim podešavanjima bez seckanja. Ekran od 165 Hz je fantastičan.',
      ],
      ['Petar G.', 4, 'Performanse odlične, ali ventilatori su glasni čim se pokrene igra.'],
      ['Aleksa M.', 3, 'Baterija traje jedva dva i po sata, bez punjača nikuda.'],
      [
        'Jovana Đ.',
        5,
        'Koristim ga za 3D modelovanje i render je duplo brži nego na starom računaru.',
      ],
      ['Miloš S.', 4, 'Lako sam dodao još 16 GB RAM-a. Težak je, ali to se i očekuje.'],
      [
        'Filip K.',
        2,
        'Buka je nepodnošljiva, moram da igram sa slušalicama. Punjač težak kao cigla.',
      ],
      [
        'Bojan R.',
        5,
        'Ekran ima sjajne boje, a hlađenje drži temperaturu i posle nekoliko sati igranja.',
      ],
      ['Katarina V.', 4, 'Moćna mašina. Za nošenje na posao je ipak pretežak.'],
      ['Uroš T.', 5, 'Najbolji odnos cene i performansi koji sam našao.'],
      [
        'Nemanja C.',
        3,
        'Igre rade super, baterija katastrofa. Ko igra kod kuće neće imati problem.',
      ],
    ],
  },
  {
    id: 3,
    name: 'Telefon Lumi X5',
    description:
      'Pametni telefon sa ekranom 6,5" OLED 120 Hz, 8 GB RAM, 256 GB memorije (bez slota za karticu), glavna kamera 50 MP, baterija 5000 mAh, punjenje 45 W, punjač se ne dobija u pakovanju.',
    price: 54990,
    reviews: [
      ['Marija T.', 5, 'Slike po danu su prelepe, a ekran je jedan od najlepših koje sam videla.'],
      ['Igor B.', 4, 'Baterija mi traje dan i po. Šteta što punjač nije u kutiji.'],
      ['Tamara N.', 3, 'Noćne fotografije su mutne, po danu su odlične.'],
      ['Zoran M.', 5, 'Brz, tečan, puni se za manje od sat vremena.'],
      ['Dragana S.', 2, 'Platiš telefon pa onda moraš da kupiš i punjač. Neozbiljno.'],
      ['Ognjen P.', 4, 'Ekran od 120 Hz je velika razlika u odnosu na stari telefon.'],
      ['Nevena R.', 5, 'Sve radi bez greške već šest meseci.'],
      ['Srđan K.', 4, 'Odličan za svoj novac. Nema slot za karticu, ali 256 GB mi je dosta.'],
      ['Maja D.', 3, 'Kamera noću razočarava. Baterija je za svaku pohvalu.'],
      ['Lazar I.', 5, 'Ekran se odlično vidi i na suncu.'],
    ],
  },
  {
    id: 4,
    name: 'Telefon Lumi Lite',
    description:
      'Povoljan telefon za svakodnevnu upotrebu. Ekran 6,6" LCD 90 Hz, 4 GB RAM, 128 GB memorije, slot za microSD karticu, kamera 13 MP, baterija 5000 mAh, 3,5 mm priključak za slušalice.',
    price: 17990,
    reviews: [
      [
        'Gordana P.',
        5,
        'Kupila sam ga mami, jednostavan je i slova su velika. Baterija traje dva dana.',
      ],
      ['Milan Ž.', 3, 'Za pozive i poruke dobar, ali aplikacije se sporo otvaraju.'],
      ['Snežana K.', 4, 'Za ove pare ne može bolje. Ima i priključak za slušalice.'],
      ['Vuk A.', 2, 'Koči čim se otvori više aplikacija. 4 GB RAM-a je danas malo.'],
      ['Radmila J.', 5, 'Baterija odlična, punim ga svaki drugi dan.'],
      ['Dejan O.', 3, 'Kamera je slaba, slike unutra su pune šuma.'],
      ['Biljana T.', 4, 'Dobar rezervni telefon. Stavila sam karticu od 128 GB bez problema.'],
      ['Kosta L.', 2, 'Spor je, igre ne dolaze u obzir.'],
      ['Ljiljana M.', 4, 'Zadovoljna sam, radi ono što mi treba.'],
      ['Andrija S.', 3, 'Baterija super, kamera loša, brzina prosečna.'],
    ],
  },
  {
    id: 5,
    name: 'Bežične slušalice Echo Pro',
    description:
      'Slušalice preko ušiju sa aktivnim poništavanjem buke, Bluetooth 5.3, do 40 sati rada, sklopive, USB-C punjenje, mogu da se povežu na dva uređaja istovremeno.',
    price: 22990,
    reviews: [
      ['Ana M.', 5, 'Poništavanje buke je neverovatno, u autobusu ne čujem ništa osim muzike.'],
      ['Vesna D.', 4, 'Zvuk čist i pun basa. Posle tri sata malo stežu glavu.'],
      ['Pavle Š.', 5, 'Punim ih jednom nedeljno, a koristim ih svaki dan.'],
      ['Mina R.', 3, 'Mikrofon je loš, na sastancima me kolege jedva čuju.'],
      ['Boris J.', 5, 'Prebacivanje sa laptopa na telefon radi savršeno.'],
      ['Helena V.', 2, 'Neudobne su mi, uši mi se znoje i pritiskaju me naočare.'],
      ['Darko N.', 4, 'Odličan zvuk za ovu cenu. Za pozive napolju nisu.'],
      ['Isidora P.', 5, 'Učim uz njih u domu, konačno tišina.'],
      ['Relja G.', 4, 'Baterija traje i duže nego što piše. Torbica bi mogla da bude čvršća.'],
      ['Sofija L.', 3, 'Zvuk super, mikrofon slab.'],
    ],
  },
  {
    id: 6,
    name: 'Bubice Pulse Mini',
    description:
      'Potpuno bežične bubice, Bluetooth 5.2, do 6 sati rada i još 18 sati iz kutijice, zaštita od znoja IPX4, tri veličine silikonskih nastavaka, bez poništavanja buke.',
    price: 5490,
    reviews: [
      ['Jana B.', 5, 'Trčim sa njima svaki dan i nikad nisu ispale.'],
      ['Ilija M.', 4, 'Za ovaj novac zvuk je iznenađujuće dobar.'],
      [
        'Tijana S.',
        2,
        'Leva bubica je prestala da radi posle dva meseca. Zamenili su je u garanciji.',
      ],
      ['Viktor K.', 3, 'Komande na dodir se same aktiviraju kad ih nameštam.'],
      ['Una P.', 5, 'Male, lagane i udobne. Kutijica staje u svaki džep.'],
      ['Goran R.', 3, 'Basa skoro da nema. Za podkaste su odlične.'],
      ['Nađa F.', 4, 'Brzo se povezuju, baterija mi traje oko pet sati.'],
      ['Strahinja Đ.', 2, 'Dodir me izluđuje, stalno pauzira muziku.'],
      ['Lena C.', 5, 'Savršene za teretanu, znoj im ne smeta.'],
      ['Matija O.', 4, 'Dobar odnos cene i kvaliteta.'],
    ],
  },
  {
    id: 7,
    name: 'Monitor Vista 27 QHD',
    description:
      'Monitor 27" IPS 2560x1440, 100 Hz, 99% sRGB, podešavanje visine i nagiba, HDMI, DisplayPort i USB-C sa punjenjem laptopa do 65 W, bez zvučnika.',
    price: 32990,
    reviews: [
      ['Relja V.', 5, 'Jednim USB-C kablom povežem i punim laptop. Sto mi je konačno uredan.'],
      ['Dunja M.', 5, 'Boje su verne, radim grafički dizajn i zadovoljna sam.'],
      ['Saša T.', 4, 'Oštar tekst, odličan za programiranje. Nema zvučnike, pa imajte to na umu.'],
      ['Mirko P.', 3, 'U mračnoj sobi se vidi da crna nije baš crna i ivice malo svetle.'],
      ['Olga N.', 5, 'Postolje je stabilno i lako se podešava visina.'],
      ['Aleksandar J.', 4, 'Za posao vrhunski. Meni za igre fali više od 100 Hz.'],
      ['Tea R.', 5, 'Oči me više ne bole posle celog dana rada.'],
      ['Vojislav K.', 3, 'Primetno curenje svetla u donjem uglu, ostalo u redu.'],
      [
        'Emilija S.',
        4,
        'Punjenje laptopa preko USB-C je razlog zašto sam ga kupila i radi odlično.',
      ],
      ['Danilo B.', 2, 'Stigao je sa jednim mrtvim pikselom. Zamena je trajala dve nedelje.'],
    ],
  },
  {
    id: 8,
    name: 'Mehanička tastatura Klik 87',
    description:
      'Mehanička tastatura bez numeričkog dela (87 tastera), linearni prekidači koji mogu da se menjaju, belo pozadinsko osvetljenje, USB-C kabl, srpski latinični raspored.',
    price: 9990,
    reviews: [
      ['Ognjen S.', 5, 'Kucanje je pravo uživanje, a naša slova su na svom mestu.'],
      ['Ksenija M.', 3, 'Lepa je, ali glasna. Kolege u kancelariji se žale.'],
      ['Bogdan L.', 5, 'Zamenio sam prekidače za pet minuta, bez lemljenja.'],
      ['Iva T.', 4, 'Čvrsta i kvalitetna. Trebalo mi je par dana da se naviknem.'],
      ['Zlatko R.', 2, 'Taster za razmak škripi od prvog dana.'],
      ['Marta J.', 5, 'Zauzima malo mesta, sada mi je miš mnogo bliže.'],
      ['Nenad P.', 4, 'Odlična za igre. Mogla bi da bude tiša.'],
      ['Anđela V.', 4, 'Osvetljenje je lepo i nije napadno.'],
      ['Tadija K.', 3, 'Kabl je krut, a tastatura bučna. Osećaj pri kucanju je ipak odličan.'],
      ['Simona D.', 5, 'Najbolja kupovina ove godine.'],
    ],
  },
  {
    id: 9,
    name: 'Bežični miš Glide M3',
    description:
      'Ergonomski bežični miš, Bluetooth i USB prijemnik, 4000 DPI, 6 tastera, tihi klik, punjiva baterija do 60 dana, samo za desnu ruku.',
    price: 4490,
    reviews: [
      ['Vanja K.', 5, 'Zglob me više ne boli. Trebalo je ranije da ga kupim.'],
      ['Mihajlo D.', 4, 'Tihi klik je odličan za rad noću.'],
      ['Sara P.', 2, 'Levoruka sam i potpuno je neupotrebljiv za mene.'],
      ['Predrag N.', 5, 'Napunio sam ga pre mesec dana i još radi.'],
      ['Lidija B.', 3, 'Prevelik je za manju šaku.'],
      ['Jovan C.', 4, 'Lako se prebacuje između laptopa i računara.'],
      ['Milena Š.', 5, 'Udoban i precizan, preporuka za kancelariju.'],
      ['Rastko M.', 3, 'Točkić se ponekad zaglavi. Inače dobar.'],
      ['Anica J.', 4, 'Nečujan, baš ono što sam tražila.'],
      ['Tomislav G.', 4, 'Baterija traje večno. Za igre ima boljih.'],
    ],
  },
  {
    id: 10,
    name: 'SSD Bolt 1 TB',
    description:
      'Interni NVMe M.2 2280 SSD, PCIe 4.0 x4, čitanje do 5000 MB/s, upis do 4200 MB/s. Radi i u PCIe 3.0 slotu manjom brzinom. Nije za računare bez M.2 NVMe slota.',
    price: 11490,
    reviews: [
      ['Dimitrije A.', 5, 'Računar se podiže za deset sekundi. Kao nov je.'],
      ['Nataša R.', 5, 'Ugradnja za pet minuta, sistem ga je odmah prepoznao.'],
      ['Veljko S.', 4, 'Brzine su kao što piše. Bez hladnjaka se dosta zagreje.'],
      [
        'Slobodan M.',
        2,
        'Moj stariji laptop nema odgovarajući slot. Trebalo je bolje da pročitam opis.',
      ],
      ['Jasmina T.', 5, 'Igre se učitavaju neuporedivo brže.'],
      ['Rade K.', 4, 'Dobra cena za 1 TB. Šrafčić nije u pakovanju.'],
      ['Filip D.', 3, 'Kad kopiram velike fajlove brzina posle nekog vremena padne.'],
      ['Mirjana O.', 5, 'Radi savršeno već godinu dana.'],
      ['Ivan Z.', 4, 'Greje se pod opterećenjem, stavio sam hladnjak i sada je u redu.'],
      ['Aleksandra N.', 5, 'Oživeo mi je laptop.'],
    ],
  },
  {
    id: 11,
    name: 'Pametni sat Tempo S2',
    description:
      'Pametni sat sa ekranom 1,4" AMOLED, GPS, merenje pulsa i sna, vodootpornost 5 ATM, do 7 dana rada. Radi sa Android i iOS telefonima. Ne podržava beskontaktno plaćanje.',
    price: 18990,
    reviews: [
      ['Lana V.', 5, 'Baterija stvarno traje skoro nedelju dana, a ekran je prelep.'],
      ['Stevan R.', 4, 'GPS precizan, trčim i odstupanje je minimalno.'],
      ['Marina B.', 2, 'Nema beskontaktno plaćanje, a to mi je bilo najvažnije.'],
      ['Đorđe L.', 5, 'Plivam sa njim dva puta nedeljno, bez ikakvih problema.'],
      ['Tatjana P.', 3, 'Merenje sna nije tačno, piše da spavam dok gledam televiziju.'],
      ['Uglješa S.', 4, 'Udoban, zaboravim da ga nosim.'],
      ['Nina K.', 3, 'Aplikacija je zbunjujuća i loše prevedena.'],
      ['Vasilije M.', 5, 'Za trčanje i plivanje odličan izbor.'],
      ['Renata J.', 4, 'Lep sat, dobra baterija. Aplikacija bi mogla bolje.'],
      ['Gavrilo T.', 4, 'Obaveštenja stižu odmah, ekran se vidi i na suncu.'],
    ],
  },
  {
    id: 12,
    name: 'Eksterna baterija Volt 20000',
    description:
      'Prenosiva baterija 20000 mAh, brzo punjenje do 30 W, 1x USB-C i 2x USB-A, prikaz procenta, 420 g. Puni telefone, tablete i slušalice, a za većinu laptopova je preslaba.',
    price: 4990,
    reviews: [
      ['Momčilo P.', 5, 'Na moru sam telefon napunio četiri puta pre nego što se ispraznila.'],
      ['Jelica D.', 4, 'Sve pohvale za kapacitet, ali je teška za torbicu.'],
      ['Spasoje K.', 5, 'Prikaz procenta je baš koristan, znam tačno koliko je ostalo.'],
      ['Ružica M.', 3, 'Sama se puni celu noć.'],
      ['Balša N.', 4, 'Puni tri uređaja odjednom bez problema.'],
      ['Klara S.', 2, 'Mislila sam da može da puni laptop, ali ne može.'],
      ['Teodor V.', 5, 'Brzo punjenje radi kao na zidnom punjaču.'],
      ['Zorica L.', 4, 'Odlična za putovanja. Malo je teška.'],
      ['Ratko J.', 3, 'Dobra, ali dugo traje dok se napuni.'],
      ['Danica R.', 5, 'Spasila me je na festivalu tri dana zaredom.'],
    ],
  },
];
