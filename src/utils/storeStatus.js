// Helper to determine real-time store open/closed status in Jarosław
export function getStoreStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();
  const minute = now.getMinutes();
  const currentTime = hour + minute / 60;

  // Monday to Friday: 09:00 - 19:00
  if (day >= 1 && day <= 5) {
    if (currentTime >= 9 && currentTime < 19) {
      const remainingMinutes = Math.floor((19 - currentTime) * 60);
      const remainingHours = Math.floor(remainingMinutes / 60);
      const mins = remainingMinutes % 60;
      return {
        isOpen: true,
        statusText: "Otwarte dzisiaj do 19:00",
        badgeText: "OTWARTE TERAZ",
        subText: remainingHours > 0 
          ? `Zamykamy za ${remainingHours} godz. i ${mins} min.`
          : `Zamykamy za ${mins} min.`
      };
    } else if (currentTime < 9) {
      return {
        isOpen: false,
        statusText: "Otwieramy dzisiaj o 09:00",
        badgeText: "ZAMKNIĘTE",
        subText: "Zapraszamy od 09:00 do 19:00"
      };
    } else {
      const nextDayText = day === 5 ? "Jutro (sobota) otwarte 09:00 - 16:00" : "Jutro otwarte od 09:00";
      return {
        isOpen: false,
        statusText: "Zamknięte na dziś",
        badgeText: "ZAMKNIĘTE",
        subText: nextDayText
      };
    }
  }

  // Saturday: 09:00 - 16:00
  if (day === 6) {
    if (currentTime >= 9 && currentTime < 16) {
      const remainingMinutes = Math.floor((16 - currentTime) * 60);
      const remainingHours = Math.floor(remainingMinutes / 60);
      const mins = remainingMinutes % 60;
      return {
        isOpen: true,
        statusText: "Otwarte dzisiaj do 16:00",
        badgeText: "OTWARTE TERAZ",
        subText: remainingHours > 0 
          ? `Zamykamy za ${remainingHours} godz. i ${mins} min.`
          : `Zamykamy za ${mins} min.`
      };
    } else if (currentTime < 9) {
      return {
        isOpen: false,
        statusText: "Otwieramy dzisiaj o 09:00",
        badgeText: "ZAMKNIĘTE",
        subText: "Zapraszamy w sobotę od 09:00 do 16:00"
      };
    } else {
      return {
        isOpen: false,
        statusText: "Zamknięte na dziś",
        badgeText: "ZAMKNIĘTE",
        subText: "W poniedziałek zapraszamy od 09:00"
      };
    }
  }

  // Sunday: Closed (or commercial Sunday 12:00-16:00)
  return {
    isOpen: false,
    statusText: "Niedziela – Sklep stacjonarny zamknięty",
    badgeText: "ZAMKNIĘTE",
    subText: "W poniedziałek zapraszamy od 09:00 (zamówienia online przyjmujemy 24/7)"
  };
}
