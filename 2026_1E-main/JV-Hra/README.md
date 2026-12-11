Osmisměrka😝

### Co je na začátku na herní ploše
- Mřížka s náhodně rozmístěnými písmeny.
- Seznam slov, která má hráč najít.

### Co hráč dělá
- Označuje písmena tažením myši nebo prstem na dotykovém displeji.

### Co se stane po jeho akci
- Pokud označená písmena tvoří hledané slovo, slovo se označí jako nalezené.
- Nalezené slovo se zvýrazní v mřížce i seznamu slov.

### Co se počítá
- Počet nalezených slov.
- Čas potřebný k dokončení hry.

### Kdy hra končí
- Po nalezení všech slov se zobrazí vítězná obrazovka.
- Spustí se animace konfet.

### Tlačítko Nová hra
- Vygeneruje novou osmisměrku.
- Vybere náhodná slova.
- Vytvoří nové rozmístění písmen.

---

## 2. Uživatelské rozhraní

Stránka obsahuje:
- Herní nadpis.
- Samotnou osmisměrku.
- Seznam hledaných slov.
- Ukazatel postupu.
- Časomíru.
- Tlačítko pro spuštění nové hry.
- Stručná pravidla hry.

### 🖥️ Desktop
Herní plocha je umístěna vedle seznamu hledaných slov. Rozhraní využívá širší rozložení obrazovky.

### 📱 Mobil
Herní plocha a seznam slov jsou umístěny pod sebou. Velikost písmen a ovládacích prvků se přizpůsobuje menšímu displeji. Hra podporuje dotykové ovládání.

### Wireframe – desktop
Rozložení odpovídá široké verzi herní stránky – mřížka a seznam slov jsou vedle sebe.

### Wireframe – mobil
Rozložení je přizpůsobeno úzkému displeji – jednotlivé části jsou pod sebou.

---

## 3. Assets

| Soubor / Asset | Popis | Zdroj |
|---|---|---|
| `index.html` | Hlavní HTML stránka hry | Vlastní tvorba |
| `style.css` | Vzhled stránky a barevné styly | CSS |
| `script.js` | Herní logika a generování slov | JavaScript |
| Herní mřížka | Mřížka 8×8 s náhodnými písmeny | JavaScript |
| Zvýraznění slov | Barevné označení nalezených slov | CSS |
| Konfety | Animace při výhře | Canvas Confetti |
| Bootstrap | Rozložení a responzivní design | Bootstrap 5 |
| Bootstrap Icons | Ikony a grafické prvky | Bootstrap Icons |
| Poppins | Font hlavních nadpisů | Google Fonts |
| Roboto | Font běžného textu | Google Fonts |
| Nunito | Font písmen v herní mřížce | Google Fonts |
| Gradient pozadí | Barevné pozadí stránky | CSS |
| `localStorage` | Ukládání rozehrané hry | Web API |

---

## 4. Zdroje

### 📚 Návody a dokumentace

- [Bootstrap](https://getbootstrap.com/) – rozložení stránky a stylování.
- [MDN Web Docs](https://developer.mozilla.org/) – JavaScript, CSS a Web API.
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) – herní logika a náhodné generování slov.
- [localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) – ukládání herního postupu v prohlížeči.
- [Google Fonts](https://fonts.google.com/) – použité fonty.
- [Canvas Confetti](https://github.com/catdad/canvas-confetti) – animace konfet.

### 🤖 AI nástroje

- **ChatGPT (OpenAI)** – generování a úprava JavaScriptu, tvorba CSS, responzivní design a ladění kódu.

---

<footer>

**© 2026 David Antonín**

*Školní projekt – Osmisměrka*

</footer>
