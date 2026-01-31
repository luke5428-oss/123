# LUMIÈRE BEAUTY - Sklep Internetowy

Elegancki sklep kosmetyczny z profesjonalnym designem.

## 📁 Struktura Projektu

```
lumiere-beauty/
├── index.html          # Główny plik strony
├── css/
│   └── style.css      # Wszystkie style
├── js/
│   └── script.js      # Funkcjonalność (koszyk, animacje)
└── images/
    ├── logo.png       # Logo LUMIÈRE BEAUTY
    └── hero-banner.png # Zdjęcie na głównym bannerze
```

## 🚀 Jak Uruchomić Stronę?

### Metoda 1: Bezpośrednio w przeglądarce
1. Otwórz folder `lumiere-beauty`
2. Kliknij dwukrotnie na plik `index.html`
3. Strona otworzy się w Twojej przeglądarce!

### Metoda 2: Live Server (zalecane dla programistów)
1. Zainstaluj Visual Studio Code
2. Zainstaluj rozszerzenie "Live Server"
3. Otwórz folder w VS Code
4. Kliknij prawym na `index.html` → "Open with Live Server"

## ✨ Funkcje Strony

### Działające funkcje:
- ✅ **Dodawanie do koszyka** - kliknij "Dodaj do koszyka" na dowolnym produkcie
- ✅ **Koszyk** - kliknij ikonę koszyka aby zobaczyć swoje produkty
- ✅ **Usuwanie z koszyka** - usuń produkty z widoku koszyka
- ✅ **Newsletter** - zapisz się do newslettera w stopce
- ✅ **Smooth scroll** - płynne przewijanie do sekcji
- ✅ **Responsywność** - działa na telefonach i tabletach
- ✅ **Animacje** - eleganckie efekty hover i przejścia

### Do dodania w przyszłości:
- 🔜 Integracja z systemem płatności
- 🔜 Panel logowania użytkownika
- 🔜 Wyszukiwarka produktów
- 🔜 Filtry i sortowanie
- 🔜 Strony szczegółów produktów

## 🎨 Dostosowywanie

### Zmiana kolorów
Otwórz `css/style.css` i edytuj zmienne kolorów:
- Tło: `#f8f8f8`
- Główny kolor: `#333`
- Przyciski: `#333`

### Dodawanie produktów
Otwórz `index.html` i skopiuj blok:
```html
<div class="product-card">
    <div class="product-image" style="background: linear-gradient(135deg, #f4d4c8 0%, #f0c8c0 100%);">
        <div class="product-icon">
            <!-- Twoja ikona SVG -->
        </div>
    </div>
    <p class="price">38.00</p>
    <button class="add-to-cart" onclick="addToCart('Nazwa Produktu', 38.00)">Dodaj do koszyka</button>
</div>
```

### Zamiana zdjęć
1. Przygotuj swoje zdjęcia
2. Zmień nazwy lub zaktualizuj ścieżki w `index.html`
3. Dla produktów: zamień gradientowe tła na `<img src="twoje-zdjecie.jpg">`

## 📱 Responsywność

Strona automatycznie dostosowuje się do:
- 💻 Komputery (1400px+)
- 💻 Laptopy (1024px-1400px)
- 📱 Tablety (768px-1024px)
- 📱 Telefony (do 768px)

## 🔧 Potrzebujesz Pomocy?

### Jak dodać prawdziwe zdjęcia produktów?
1. Umieść zdjęcia w folderze `images/products/`
2. W `index.html` zamień:
   ```html
   <div class="product-image" style="background: ...">
   ```
   na:
   ```html
   <div class="product-image">
       <img src="images/products/produkt1.jpg" alt="Nazwa produktu">
   </div>
   ```

### Jak dodać prawdziwy system płatności?
Możesz zintegrować:
- **Stripe** (stripe.com)
- **PayPal** (paypal.com)
- **Przelewy24** (przelewy24.pl)

### Jak opublikować stronę w internecie?
1. Kup domenę i hosting (np. home.pl, nazwa.pl)
2. Prześlij wszystkie pliki na hosting przez FTP
3. Gotowe!

Alternatywnie użyj darmowych platform:
- **Netlify** - netlify.com (darmowy hosting)
- **Vercel** - vercel.com (darmowy hosting)
- **GitHub Pages** - pages.github.com

## 📞 Wsparcie

Jeśli masz pytania lub potrzebujesz pomocy w rozbudowie strony, daj znać!

---

**Stworzono z ❤️ dla Lumière Beauty**
