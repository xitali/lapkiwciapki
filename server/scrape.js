async function scrapeSite() {
  const pages = [
    { title: "Strona Główna", path: "" },
    { title: "O Nas", path: "o-nas" },
    { title: "Oferta sklepu", path: "oferta-sklepu" },
    { title: "Wkrótce w ofercie sklepu", path: encodeURI("wkrótce-w-ofercie-sklepu") },
    { title: "Dostawa do domu", path: "dostawa-do-domu" },
    { title: "Aktualne promocje", path: "aktualne-promocje" },
    { title: "Social Media", path: "social-media" },
    { title: "Godziny otwarcia i lokalizacja", path: "godziny-otwarcia-i-lokalizacja" },
    { title: "Kontakt", path: "kontakt" },
    { title: "Polityka Cookie", path: "polityka-cookie" }
  ];

  const results = {};

  for (const page of pages) {
    const url = `http://lapkiwciapki.pl/${page.path}`;
    try {
      console.log(`Pobieranie ${page.title} (${url})...`);
      const res = await globalThis.fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      const html = await res.text();
      
      // Extract images from html
      const imgMatches = [...html.matchAll(/src=["'](\/\/files\.clickweb\.home\.pl\/[^"']+)["']/g)].map(m => 'http:' + m[1]);
      const imgPathMatches = [...html.matchAll(/data-path=["']([^"']+)["']/g)].map(m => m[1].startsWith('//') ? 'http:' + m[1] : m[1]);
      
      // Extract headings and paragraphs
      const headings = [...html.matchAll(/<h[1-4][^>]*>(.*?)<\/h[1-4]>/gis)].map(m => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean);
      const paragraphs = [...html.matchAll(/<p[^>]*>(.*?)<\/p>/gis)].map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').trim()).filter(Boolean);
      const lists = [...html.matchAll(/<li[^>]*>(.*?)<\/li>/gis)].map(m => m[1].replace(/<[^>]+>/g, ' ').trim()).filter(Boolean);

      results[page.title] = {
        url,
        headings,
        paragraphs,
        lists,
        images: Array.from(new Set([...imgMatches, ...imgPathMatches]))
      };
    } catch (e) {
      console.error(`Błąd dla ${page.title}:`, e.message);
    }
  }

  const fs = await import('fs/promises');
  await fs.writeFile('src/data/scrapedOriginalSite.json', JSON.stringify(results, null, 2), 'utf-8');
  console.log('✅ Zapisano pobrane podstrony do src/data/scrapedOriginalSite.json');
}

scrapeSite();
