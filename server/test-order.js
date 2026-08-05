async function testOrder() {
  const payload = {
    customerName: "Jan Testowy",
    customerPhone: "515661510",
    customerEmail: "jan@example.com",
    petName: "Leon 🐾",
    deliveryMethod: "pickup",
    deliveryAddress: "Odbiór w sklepie (ul. Pruchnicka 1BB)",
    deliveryCost: 0,
    paymentMethod: "blik",
    totalAmount: 189.00,
    items: [
      {
        id: "wiejska-zagroda-indyk-jagniecina",
        name: "Wiejska Zagroda Karma Sucha – Indyk z Jagnięciną",
        selectedVariant: { name: "9 kg" },
        quantity: 1,
        price: 189.00
      }
    ],
    notes: "Proszę o przygotowanie na godzinę 14:00"
  };

  const res = await globalThis.fetch('http://localhost:3001/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  console.log('Wynik testu zamówienia:', data);
}

testOrder();
