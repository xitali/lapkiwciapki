export const storeInfo = {
  name: "Łapki w Ciapki",
  tagline: "Twój ulubiony sklep zoologiczny w Jarosławiu",
  subTagline: "Najlepsze karmy, przysmaki i akcesoria testowane przez nasz 7-osobowy zwierzęcy Zarząd ds. Jakości 🐾",
  address: {
    street: "ul. Pruchnicka 1BB",
    city: "Jarosław",
    postalCode: "37-500",
    landmark: "Pomiędzy dworcem PKP i PKS – wygodny dojazd i parking!",
    full: "Jarosław, ul. Pruchnicka 1BB (między dworcem PKP i PKS)"
  },
  coordinates: {
    lat: 50.0115173,
    lng: 22.6764127
  },
  googleMapsUrl: "https://www.google.com/maps/place/%C5%81apki+w+Ciapki+-+sklep+zoologiczny/@50.0115173,22.6764127,17z",
  phone: "515 661 510",
  phoneFormatted: "+48 515 661 510",
  email: "kontakt@lapkiwciapki.pl",
  companyData: {
    nip: "7922203494",
    regon: "543785259",
    fullName: "Łapki w Ciapki - Sklep Zoologiczny"
  },
  socialMedia: {
    facebook: "https://www.facebook.com/people/%C5%81apki-w-ciapki-sklep-zoologiczny/61584770095579/",
    instagram: "https://instagram.com/lapkiwciapki.jaroslaw",
    tiktok: "https://www.tiktok.com/@lapkiwciapki"
  },
  openingHours: [
    { day: "Poniedziałek – Piątek", hours: "09:00 – 19:00", openHour: 9, closeHour: 19, isWorkday: true },
    { day: "Sobota", hours: "09:00 – 16:00", openHour: 9, closeHour: 16, isWorkday: true },
    { day: "Niedziela handlowa", hours: "12:00 – 16:00", openHour: 12, closeHour: 16, isWorkday: false, note: "w wybrane niedziele" },
    { day: "Niedziela niehandlowa", hours: "Zamknięte", openHour: 0, closeHour: 0, isWorkday: false }
  ],
  deliveryOptions: [
    {
      id: "pickup",
      name: "Odbiór osobisty w sklepie",
      price: 0,
      badge: "Gratis!",
      icon: "Store",
      description: "Jarosław, ul. Pruchnicka 1BB (przy PKP/PKS). Przygotujemy Twoje zakupy nawet w 30 minut!",
      time: "Gotowe w 30 minut"
    },
    {
      id: "local_delivery",
      name: "Ekspresowy dowóz w Jarosławiu i okolicach",
      price: 10,
      freeThreshold: 120,
      badge: "Dostawa tego samego dnia!",
      icon: "Truck",
      description: "Ciężki worek karmy 15kg? 20L żwirku? Drapak 2m? Dostarczymy pod same drzwi!",
      time: "Dziś pod Twoje drzwi"
    },
    {
      id: "paczkomat",
      name: "Paczkomat InPost 24/7",
      price: 12.99,
      freeThreshold: 150,
      badge: "Cała Polska",
      icon: "Package",
      description: "Wygodny odbiór w dowolnym Paczkomacie w Polsce.",
      time: "1-2 dni robocze"
    },
    {
      id: "courier",
      name: "Kurier DPD / InPost pod drzwi",
      price: 14.99,
      freeThreshold: 150,
      badge: "Szybka wysyłka",
      icon: "Send",
      description: "Bezpieczna dostawa kurierska na terenie całego kraju.",
      time: "1-2 dni robocze"
    }
  ],
  googleReviews: [
    {
      id: 1,
      author: "Magdalena K.",
      rating: 5,
      date: "2 tygodnie temu",
      avatar: "👩‍🦰",
      text: "Cudowny sklep! Ogromny wybór karm wysokiej jakości, których nie ma w zwykłych marketach. Panie z obsługi mają ogromną wiedzę i dobrały karmę dla mojego alergika. I ten Zarząd zwierzęcy – absolutny hit! ❤️",
      pet: "Właścicielka Mopopsa Leosia"
    },
    {
      id: 2,
      author: "Tomasz W.",
      rating: 5,
      date: "miesiąc temu",
      avatar: "👨",
      text: "Świetna usługa dowozu do domu w Jarosławiu! Zamówiłem 2 worki karmy i 30l żwirku, dostarczone pod drzwi na 3. piętro jeszcze tego samego popołudnia. Polecam każdemu!",
      pet: "Opiekun 2 kotów brytyjskich"
    },
    {
      id: 3,
      author: "Karolina P.",
      rating: 5,
      date: "3 tygodnie temu",
      avatar: "👩",
      text: "Bardzo przyjazne miejsce dla zwierząt. Przyszliśmy z pieskiem, dostał smaczka i miskę z wodą, a my zrobiliśmy super zakupy. Bardzo dobre ceny i naturalne gryzaki bez chemii.",
      pet: "Właścicielka labradora Borysa"
    },
    {
      id: 4,
      author: "Piotr G.",
      rating: 5,
      date: "2 miesiące temu",
      avatar: "🧔",
      text: "Świetna lokalizacja przy dworcach z wygodnym parkingiem. Zawsze świeże smaczki i ogromny asortyment dla koni i gryzoni. Pełen profesjonalizm!",
      pet: "Właściciel królika i konia"
    }
  ],
  features: [
    {
      icon: "PawPrint",
      title: "Testowane przez Zarząd Zwierząt",
      desc: "Każdy produkt sprawdzony pod kątem smaku, bezpieczeństwa i wytrzymałości przez naszą rodzinkę!"
    },
    {
      icon: "ShieldCheck",
      title: "Czyste składy & Naturalne karmy",
      desc: "Starannie selekcjonujemy produkty – brak sztucznych zapychaczy, bezpieczne dla alergików."
    },
    {
      icon: "Truck",
      title: "Dowóz pod drzwi w Jarosławiu",
      desc: "Nie dźwigaj 20 kg żwirku czy wielkiego drapaka – przywieziemy go prosto pod Twoje drzwi!"
    },
    {
      icon: "HeartHandshake",
      title: "Zwierzęta mile widziane!",
      desc: "Odwiedź nas ze swoim pupilem – na każdego czeka pyszny poczęstunek i mnóstwo miłości."
    }
  ]
};
