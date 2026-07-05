# Isabel and Rose — vaste conventies voor nieuwe producten

Deze afspraken gelden standaard voor elk nieuw (geïmporteerd) product in de
Isabel and Rose Shopify-store, tenzij expliciet anders gevraagd.

## Bij elk nieuw product / import
- **Belasting-vinkje UIT** — `taxable = false` op alle varianten
  ("Charge tax on this product" uitzetten). Er wordt geen aparte BTW aan de
  checkout toegevoegd.
- **Voorraad-tracking UIT** — `inventoryItem.tracked = false` laten staan.
  Producten zijn dan onbeperkt verkoopbaar (geen limiet die kan opraken).
  Niet op een vast getal (bijv. 9999) zetten, want dat vereist tracking aan.
- **Maattabel toevoegen** — elk kledingproduct krijgt onderaan de beschrijving
  een standaard dames-maattabel (XS–3XL, bust/taille/heup in cm + inch) met de
  opmerking "Measurements are approximate. If you're between sizes, size up."
  Standaardmaten (cm/in): XS 82/64/88 · S 86/68/92 · M 90/72/96 · L 96/78/102 ·
  XL 102/84/108 · 2XL 108/90/114 · 3XL 114/96/120 (bust/waist/hip). Vervang door
  echte leveranciersmaten zodra bekend.
- **Beschrijving opschonen** — verwijder geplakte rommel (bijv. ChatGPT-UI-HTML,
  `data-message-*`, div-classes) en verkeerde merknamen van bron-winkels
  (bijv. "Poppy & Mae" → "Isabel and Rose"). Geen loze kortingsclaims ("50% OFF")
  zonder ingestelde compare-at price.

## Advertentie-conventies
- Ad-account voor Isabel and Rose campagnes: `1632103020813309`
  (business: mila-boutique-california / "IR"), currency EUR.
- Campagnes standaard OP PAUSED klaarzetten voor review; user zet zelf live.

## Product-naamgeving playbook
- 1 model = 1 fictieve voornaam (bijv. Denise, Mariella, Celeste). Zelfde
  aanpak als concurrenten Margaret & Pearl / Gianna New York.
