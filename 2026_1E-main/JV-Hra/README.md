# Osmisměrka😝

### Co je na začátku na herní ploše
- Mřížka s náhodně rozmístěnými písmeny.
- Seznam slov, která má hráč najít.

### Co hráč dělá
- Označuje slova vodorovně tažením myši nebo prstem na dotykovém displeji.

### Co se stane po jeho akci
- Pokud označená písmena tvoří hledané slovo, slovo se označí jako nalezené.
- Nalezené slovo se zvýrazní v mřížce i seznamu slov.

### Co se počítá
- Počet nalezených slov.
- Čas potřebný k dokončení hry.

### Kdy hra končí
- Po nalezení všech slov se zobrazí vítězná obrazovka.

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
| `osmismerka_nova.html` | Hlavní HTML stránka hry | Vlastní tvorba |
| `style.css` | Vzhled stránky a barevné styly | Vlastní CSS |
| `script.js` | Herní logika a generování slov | Vlastní JavaScript |
| Herní mřížka | Mřížka 10×10 s náhodnými písmeny | JavaScript |
| Zvýraznění slov | Barevné označení nalezených slov | CSS |
| Bootstrap | Rozložení a základní stylování prvků | Bootstrap |
| Pozadí stránky | Jednoduchá barva pozadí | CSS |

---

## 4. Zdroje

### 📚 Návody a dokumentace

- [Bootstrap](https://getbootstrap.com/) – rozložení stránky a stylování.
- [MDN Web Docs](https://developer.mozilla.org/) – JavaScript, CSS a Web API.
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) – herní logika a náhodné generování slov.

---

<footer>

**© 2026 David Antonín**

*Školní projekt – Osmisměrka*

</footer>
