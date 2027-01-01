# ТЕХНИЧЕСКОЕ ЗАДАНИЕ ДЛЯ ИИ-АГЕНТА: 30 ИЛЛЮСТРАЦИЙ ДЛЯ КНИГИ IV «МЕЖА НАВИ» (STORY VAULT)

> **Кому:** ИИ-агенту, управляющему ноутбуком пользователя.
> **Проект:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno`
> **Книга:** IV · «Межа Нави» (`mezh-navi`, поздний X век, славянский фольклор без лубка).
> **Задача:** сгенерировать **ровно 30 недостающих изображений** (**21 локация `16:9`** + **9 портретов `3:4`**), проверить каждое глазами на отсутствие исторических анахронизмов, пережать через `ffmpeg`, разложить по точным путям, подключить в `public/assets/manifest.json`, заменить временные теги `# bg:` / `# portrait:` в `.ink`-файлах Глав II–VII и прогнать все проверки.

---

## 0. ЖЁСТКИЕ ПРАВИЛА БЕЗОПАСНОСТИ (ПРОЧИТАЙ ДО СТАРТА)

1. **НЕ перегенерируй и НЕ перезаписывай** 10 уже готовых и проверенных файлов:
   - `public/assets/shared/cover_mezh_navi.jpg`
   - `public/assets/books/mezh-navi/places/nav_village.jpg`
   - `public/assets/books/mezh-navi/places/nav_izba_hearth.jpg`
   - `public/assets/books/mezh-navi/places/nav_ovyn.jpg`
   - `public/assets/books/mezh-navi/places/nav_bathhouse.jpg`
   - `public/assets/books/mezh-navi/places/nav_boundary_stone.jpg`
   - `public/assets/books/mezh-navi/portraits/nav_dobrynya.jpg`
   - `public/assets/books/mezh-navi/portraits/nav_yaromir.jpg`
   - `public/assets/books/mezh-navi/portraits/nav_slav.jpg`
   - `public/assets/books/mezh-navi/portraits/nav_milada.jpg`
2. **НЕ трогай** файлы других книг (`ashes-of-inferno`, `first-descent`, `seventh-octave`), `src/index.css` (славянский блюр `.nav-theme` уже настроен — **CSS-фильтры накладываются автоматически**, НЕ добавляй блюр или рамки в сами JPG!) и `.env`.
3. **НЕ делай** `git commit` и `git push` без явного разрешения пользователя.
4. **НЕ выдумывай** лишних имён файлов — используй строго перечисленные ниже 30 имён.
5. **Осмотри глазами КАЖДЫЙ** сгенерированный файл перед оптимизацией и сохранением.

---

## 1. ЦЕЛЕВЫЕ ПАПКИ И ПАРАМЕТРЫ

| Тип | Целевая папка (абсолютный путь) | Пропорции | Генерация (рекомендуемо) | Итоговый JPG после `ffmpeg` | Кол-во |
| --- | --- | --- | --- | --- | ---: |
| Локации и финалы (`places`) | `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\` | **16:9** | `1280×720` (или `1920×1080` / `2688×1512`) | **ширина `1280px`**, `q:v 4` | **21** |
| Портреты (`portraits`) | `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\` | **3:4** | `768×1024` (или `1728×2304`) | **ширина `640px`**, `q:v 4` | **9** |

> Если пользуешься локальным скриптом проекта (после сброса квоты Cloudflare `03:00 МСК`), команда выглядит так:
> ```powershell
> node scripts/generate-art.mjs --model flux-2-klein-9b --width 1280 --height 720 --optimize place --out public/assets/books/mezh-navi/places/<NAME>.jpg --prompt "<PROMPT>"
> node scripts/generate-art.mjs --model flux-2-klein-9b --width 768 --height 1024 --optimize portrait --out public/assets/books/mezh-navi/portraits/<NAME>.jpg --prompt "<PROMPT>"
> ```
> Если генерируешь в веб-сервисе / другим генератором — сначала сохрани с правильным именем `<NAME>.jpg` (или `.png`), затем прогони скрипт `ffmpeg` из раздела 4 ниже.

---

## 2. ЕДИНЫЙ ХУДОЖЕСТВЕННЫЙ КОД И ЧЕК-ЛИСТ НА АНАХРОНИЗМЫ

- **Эпоха:** поздний X век (970–980-е гг.), лесная дохристианская Русь (словене, кривичи, меря).
- **Стиль:** `heavy matte 35mm analog film photograph` — живая плёночная фотография пасмурного севера, мокрый мох, потемневший сруб, старая береста, рябина/марена, низкая насыщенность, глубокие тени.
- **Визуальная самопроверка КАЖДОГО кадра (если хоть 1 пункт нарушен — ПЕРЕГЕНЕРИРУЙ!):**
  1. Нет **текста, букв, логотипов, водяных знаков, рамок**.
  2. Нет **следов от автомобильных шин / современного асфальта / гравия** в грязи (в Главе I это уже случалось!).
  3. Нет **кирпичных труб** на чёрных курных банях и землянках.
  4. Нет **современной одежды**: отложных воротников пиджака/рубашки, пластиковых или металлических пуговиц, накладных карманов с заклёпками на кожаных фартуках (в Главе I это уже ловили на Добрыне и Славе!).
  5. Нет **викингов, рогатых шлемов, скандинавских рун, рыцарских лат, каменных замков**.
  6. Нет **мультяшного стиля, глянца, лубка, Disney, ярких кислотных огней, магии, светящихся глаз, неона, золотых нимбов**.
  7. Нет **изуродованных лиц, лишних пальцев, сломанной анатомии**.
  8. На **локациях** — нет случайных людей (если в промте написано `NO people`).
  9. На **портретах** — лицо хорошо видно по центру в верхней трети (чтобы в рамке диалога его не обрезало!).
  10. На **Бабе-Яге** — живая суровая старуха-привратница (НЕ зелёный нос, НЕ бородавки, НЕ метла). На **Лешем / Водяном / Лихе** — мрачный натурализм народной драмы (НЕ CGI-монстр).

---

## 3. ПОЛНЫЙ СПИСОК 30 АССЕТОВ И ГОТОВЫЕ COPY-PASTE ПРОМТЫ

### ГЛАВА II — «ТРОПА ЛЕШЕГО» (5 файлов)

#### 1/30 · `nav_deep_forest.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_deep_forest.jpg`
- **Что изобразить:** глухой первобытный северный ельник с берёзами и мокрым мхом в холодном осеннем тумане.
- **Prompt:**
```text
Dense primeval late 10th-century Old Rus northern spruce and old birch forest in cold wet autumn fog, heavy matte 35mm analog film photograph. Twisted mossy roots, fallen decaying timber trunks, narrow untouched muddy footpath disappearing into thick gray mist between towering dark evergreens, dull crimson rowan berries clinging to one bare twig, fallen wet birch leaves. Zero sunlight, muted mossy olive-green, charcoal, and birchbark palette. NO road, NO tire tracks, NO wheel ruts, NO people, NO fantasy glow, NO text, NO watermarks.
```

#### 2/30 · `nav_swamp.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_swamp.jpg`
- **Что изобразить:** чёрная торфяная трясина и полузатопленная бревенчатая гать с воткнутым дубовым посохом волхва.
- **Prompt:**
```text
Desolate dark northern autumn peat bog and swamp in late 10th-century Rus wilderness, heavy matte 35mm analog film photograph. Half-submerged rotting wooden log corduroy causeway (gaty) leading out into still black tea-colored water, pale dead reeds, wet olive-brown sphagnum moss, gnarled stunted dark alder trees rising out of dense low gray mist. An old plain carved wooden walking staff stuck upright half-sunk in muddy edge. Somber earthen analog color grade, NO people, NO monsters, NO neon mist, NO tire tracks, NO text.
```

#### 3/30 · `nav_leshy_clearing.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_leshy_clearing.jpg`
- **Что изобразить:** круглая поляна Лешего — расколотая грозой берёза с выцветшими лентами и плоский камень с солью и коркой хлеба.
- **Prompt:**
```text
Uncanny quiet circular mossy clearing deep inside an ancient Russian spruce forest in late autumn overcast fog, heavy matte 35mm analog film photograph. A crooked lightning-split silver birch tree at the center hung with a few faded weathered strips of dull red and gray linen cloth and dried rowan twigs, a low flat mossy gray stone altar slab dusted with damp coarse salt and a single crust of dark rye bread. Dense circular wall of dark pines surrounding the glade. Authentic Slavic folklore mood, NO fantasy crystals, NO glowing runes, NO people, NO text.
```

#### 4/30 · `nav_vedana.jpg` · PORTRAIT · `3:4` (`640×854`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\nav_vedana.jpg`
- **Что изобразить:** травница Ведана (~48 лет), спокойный острый взгляд, тёмные косы с сединой под охряным платком, грубая одежда X века без пуговиц.
- **Prompt:**
```text
Documentary 35mm analog film portrait of a late 10th-century Old Rus woodland herbalist woman named Vedana, late forties, sharp calm weathered Slavic face, dark braids streaked with silver tucked beneath a worn dull-ochre woven linen headcloth. Wearing a collarless coarse dark brown wool medieval tunic with understated faded madder-red geometric woven trim around the slit neckline, braided hemp belt holding small bundles of dried wormwood and roots. NO modern makeup, NO buttons, NO lapels, NO pockets. Blurred dark misty birch and moss woodland behind. Authentic museum-grade Old Rus reconstruction, NOT a fairytale witch, NO text.
```

#### 5/30 · `nav_leshy.jpg` · PORTRAIT · `3:4` (`640×854`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\nav_leshy.jpg`
- **Что изобразить:** Леший в облике высокого сухого лесного охотника в плаще наизнанку, с хвоей в бороде, без рогов и без свечения.
- **Prompt:**
```text
Subtle uncanny documentary 35mm analog film portrait of a Slavic folklore spirit Leshy appearing as a tall gaunt quiet forest hunter standing in deep autumn spruce mist. Worn lichen-gray homespun wool cloak draped inside-out with rough inner seams showing, tangled dark gray beard dusted with pine needles and dry moss, deep shadowed calm eyes almost too wide and still, weathered bark-like skin texture. NO horns, NO antlers, NO glowing eyes, NO fantasy armor, NO cartoon monster features, NO modern coat collar. Grounded dark Eastern European folk horror realism, NO text.
```

---

### ГЛАВА III — «ПОСАД И НОВАЯ ВЕРА» (6 файлов)

#### 6/30 · `nav_posad.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_posad.jpg`
- **Что изобразить:** укреплённое деревянное городище Словенск на холме, частокол, старые тёмные избы и новая светло-бревенчатая часовня с простым деревянным крестом.
- **Prompt:**
```text
Late 10th-century Old Rus fortified wooden trading settlement posad on a muddy riverbank hill in wet overcast autumn, heavy matte 35mm analog film photograph. Weathered pointed-log palisade wall with low timber watch gate, dark smoking log gridnitsa hall and clustered huts with plank roofs, muddy handcarts with wooden barrels of tar and hemp sacks, a newly built small pale-timber wooden chapel with a simple wooden cross visible on the rise above older dark roofs. Somber muted gray-olive and dark timber palette, NO stone medieval castle, NO golden domes, NO bright colors, NO tire tracks, NO text.
```

#### 7/30 · `nav_veles_shrine.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_veles_shrine.jpg`
- **Что изобразить:** старое капище Велеса у изгиба реки: дубовый столб с резными рогами барана, зола, чёрный котёл, выцветшие ленты.
- **Prompt:**
```text
Isolated late 10th-century Old Rus pagan shrine by a foggy river bend overgrown with dead autumn nettles and willow brush, heavy matte 35mm analog film photograph. A weathered dark oak sacred post subtly carved with stylized geometric Slavic marks and aged ram-horn curves, damp wood ash and a cold black iron cauldron at its base dusted with scattered coarse salt and faded cloth ribbons tied to bare branches. Cold overcast river mist behind. Quiet somber archaeological realism, NO golden idols, NO vikings, NO Norse runes, NO fantasy glow, NO people, NO text.
```

#### 8/30 · `nav_monk_cell.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_monk_cell.jpg`
- **Что изобразить:** аскетичная светло-бревенчатая келья монаха Иоанна: стол, раскрытая пергаментная книга, чернильница, гусиное перо, простой деревянный крест, одна восковая свеча.
- **Prompt:**
```text
Austere interior of a small late 10th-century pale-timber Orthodox missionary monk cell in northern Rus, heavy matte 35mm analog film photograph, dim natural window light and one beeswax candle. Plain hewn wooden table holding an open weathered parchment codex with subtle dull vermilion red decorative borders (unreadable abstract strokes, NO legible words), a clay inkpot and goose quill, a small plain carved dark wooden cross on the raw pine wall, rough wool blanket on a wooden bench, faint incense haze. Quiet historically accurate atmosphere, NO ornate golden cathedral decor, NO modern text.
```

#### 9/30 · `nav_vsevolod.jpg` · PORTRAIT · `3:4` (`640×854`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\nav_vsevolod.jpg`
- **Что изобразить:** тиун Всеволод (~45 лет), плотный, расчётливый уставший взгляд, короткая стриженая борода и усы, тёмно-синий шерстяной кафтан с бронзовой застёжкой.
- **Prompt:**
```text
Documentary 35mm analog film portrait of a late 10th-century Old Rus princely steward tiun named Vsevolod, stocky Slavic man in his mid-forties, stern calculating tired eyes, short trimmed dark mustache and close-cropped beard. Wearing a collarless heavy dark slate-blue coarse wool medieval kaftan fastened across the throat with a modest tarnished bronze clasp over a plain linen tunic, standing inside a dim smoky timber hall with wax writing tablets softly blurred behind. Authentic historical Slavic reconstruction, NO modern collar, NO lapels, NO buttons, NO shiny gold crown, NO text.
```

#### 10/30 · `nav_ratibor.jpg` · PORTRAIT · `3:4` (`640×854`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\nav_ratibor.jpg`
- **Что изобразить:** десятник Ратибор (~42 года), старый шрам от виска к подбородку, железные пластины (ламелляр) поверх тёмного стёганого кафтана, фибула.
- **Prompt:**
```text
Documentary 35mm analog film portrait of a battle-worn late 10th-century Old Rus squad commander druzhinnik named Ratibor, early forties, broad Slavic face with an old healed scar running from temple to jaw, short dark beard, honest exhausted gaze. Wearing a weathered dark wool quilted tunic beneath dull oiled iron lamellar chest scales strapped with plain leather, coarse wool cloak pinned with an iron ring brooch. Standing outdoors beside damp timber palisade gate in gray autumn mist. NOT a viking, NO horned helmet, NO glossy fantasy plate armor, NO modern collar, NO text.
```

#### 11/30 · `nav_ioann.jpg` · PORTRAIT · `3:4` (`640×854`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\nav_ioann.jpg`
- **Что изобразить:** худой, постный, умный и сочувствующий монах Иоанн (~38 лет) в простой чёрной рясе и с маленьким деревянным крестом.
- **Prompt:**
```text
Documentary 35mm analog film portrait of a gaunt late 10th-century Byzantine-Kyivan missionary monk named Ioann, late thirties, olive-pale weathered skin, dark thoughtful sorrowful eyes, trimmed dark beard, slight fasting hollows in cheeks. Wearing a plain heavy dark-charcoal coarse wool monastic robe (ryasa) with simple hemp rope belt and a small modest dark wooden pectoral cross hanging against his chest. Dim raw pine timber cell interior softly lit by one beeswax candle behind. Dignified realistic portrait, NO caricature, NO golden halo, NO modern zipper, NO text.
```

---

### ГЛАВА IV — «ОМУТ ВОДЯНОГО» (4 файла)

#### 12/30 · `nav_mill_pond.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_mill_pond.jpg`
- **Что изобразить:** заброшенная деревянная водяная мельница с застывшим замшелым колесом, тиной и первым тонким льдом.
- **Prompt:**
```text
Abandoned weathered late 10th-century Old Rus wooden watermill beside a still black autumn millpond, heavy matte 35mm analog film photograph. Massive moss-covered dark oak waterwheel frozen mid-turn with hanging gray river algae and thin early ice along the planks, dark wet timber sluice gates, boarded-up hut window, dense cold fog hanging low over dead brown reeds. Muted charcoal, mossy green, and dark iron water tones, NO people, NO bright light, NO modern metal machinery, NO text.
```

#### 13/30 · `nav_water_edge.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_water_edge.jpg`
- **Что изобразить:** камышовый берег с вытащенной долблёной лодкой, красной шерстяной нитью в осоке и разбитым черепком глиняного горшка.
- **Prompt:**
```text
Bleak muddy riverbank edge covered in bent dead brown reeds and thin glass-like autumn shore ice, late 10th-century Slavic wilderness, heavy matte 35mm analog film photograph. A small rotting dugout wooden boat pulled halfway onto dark clay, a dull frayed crimson wool thread tangled in wet sedge, shattered shard of dark clay pot beside murky black water reflecting bare gray alder branches and dense mist. Quiet haunting folklore realism, NO people, NO text.
```

#### 14/30 · `nav_mlada.jpg` · PORTRAIT · `3:4` (`640×854`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\nav_mlada.jpg`
- **Что изобразить:** утопленница Млада (~17 лет) — бледная, спокойная, печальная, в мокрой льняной рубахе и с тусклым медным гребнем у ворота. Без крови и зомби-ужасов!
- **Prompt:**
```text
Subtle haunting documentary 35mm analog film portrait of a young Slavic drowned maiden spirit named Mlada, seventeen years old, pale cool skin with damp dark hair clinging lightly to her shoulders, quiet sorrowful tired dark eyes, calm dignified expression (NOT gory, NOT horror zombie, NOT decomposed). Wearing a soaked faded unbleached homespun linen shift tunic with modest geometric woven trim, a dull tarnished bronze antique hair comb tucked at her collar. Blurred dark cold reeds and foggy black millpond behind. Poetic somber Eastern European folklore photography, NO text.
```

#### 15/30 · `nav_vodyanoy.jpg` · PORTRAIT · `3:4` (`640×854`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\nav_vodyanoy.jpg`
- **Что изобразить:** Водяной по грудь в чёрном туманном омуте — древний хозяин запруды в мокром мхе, ряске и иле. НЕ лягушка из мультика!
- **Prompt:**
```text
Grounded dark folklore 35mm analog film portrait of a Slavic river spirit Vodyanoy emerging chest-deep from black foggy millpond water at dusk. Broad heavy stooped silhouette resembling an ancient river-worn elder draped in dark wet moss, duckweed, and river silt, heavy weathered face with long drooping gray-green damp mustache and calm ancient heavy-lidded eyes. NO cartoon frog face, NO bright green neon skin, NO glowing trident, NO Disney style, NO comic fish fins. Quiet eerie realistic river atmosphere, NO text.
```

---

### ГЛАВА V — «ИЗБА НА МЕЖЕ» (4 файла)

#### 16/30 · `nav_yaga_hut.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_yaga_hut.jpg`
- **Что изобразить:** мрачная изба Бабы-Яги на двух мощных обожжённых дубовых пнях-корнях (натуралистично напоминающих птичьи лапы), иней и плетень с выбеленными черепами коней.
- **Prompt:**
```text
Low primitive ancient Slavic wooden log hut standing on a frost-whitened desolate glade at the edge of a dead black forest, heavy matte 35mm analog film photograph. The hut is subtly elevated on two massive twisted charred dark oak stumps and roots shaped eerily like gigantic bird claws (grounded realistic folk interpretation, NOT cartoonish giant yellow chicken legs). Weathered wattle fence lined with a few rain-bleached horse and deer skulls, zero glowing windows, thick silver-gray hoarfrost on dead grass, cold ominous fog. Somber authentic dark folklore realism, NO chimney, NO text.
```

#### 17/30 · `nav_spinning_room.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_spinning_room.jpg`
- **Что изобразить:** тёмная горница с огромным старым ткацким станом Мокоши, одна перерезанная алая нить, медное веретено и берестяной ларец.
- **Prompt:**
```text
Shadowy ancient Slavic log hut interior centered on a massive dark weathered wooden handloom intertwined subtly with dried twisted roots, heavy matte 35mm analog film photograph, dim hearth ember chiaroscuro. Hundreds of rough spun linen, dull gray wool, dark charcoal, and deep madder-red threads stretched taut on the loom, one single worn crimson thread snapped cleanly in two. A small tarnished copper spindle and carved wooden birchbark box resting beside a dark bench. Quiet mythic weight without fantasy sparkles, NO magic glow, NO text.
```

#### 18/30 · `nav_yaga.jpg` · PORTRAIT · `3:4` (`640×854`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\nav_yaga.jpg`
- **Что изобразить:** Баба-Яга — строгая старуха-привратница (~78 лет), прямая спина, кожа как дубовая кора, трезвые острые глаза, чёрный платок. БЕЗ карикатуры и метлы!
- **Prompt:**
```text
Dignified austere documentary 35mm analog film portrait of Baba Yaga reimagined as an ancient grounded Slavic border gatekeeper woman in her late seventies, short wiry straight posture, skin textured like dark weathered oak bark, razor-sharp sober knowing eyes. Wearing a heavy coarse black linen headcloth wrapped tightly over gray hair, dark soot-stained medieval wool shawl fastened with a plain iron pin over homespun tunic. Blurred smoky dim log hut threshold behind with pale frost mist. NO grotesque green nose, NO cartoon wart, NO broomstick, NO modern clothes, realistic folk drama portrait, NO text.
```

#### 19/30 · `nav_likho.jpg` · PORTRAIT · `3:4` (`640×854`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits\nav_likho.jpg`
- **Что изобразить:** Лихо Одноглазое в тёмных сенях — тощая старуха в сером рубище, один мутный белесый глаз посередине лба. Психологический фолк-хоррор, без крови и CGI.
- **Prompt:**
```text
Subtle disturbing 35mm analog film portrait of the Slavic folklore spirit Likho Odnoglazoye crouching in the shadowed dark corner of a smoky log hut vestibule. Extremely gaunt tall frail elderly woman wrapped in frayed gray unbleached ragged linen cloth, face heavily shadowed so her single pale milky clouded eye positioned starkly at the center of her weathered face catches faint cold doorway light. Realistic gritty psychological folk horror (NOT CGI monster, NOT gory, NOT glowing laser eye), desaturated soot and ash tones, NO text.
```

---

### ГЛАВА VI — «ДУБ И КАЛИНОВ МОСТ» (3 файла)

#### 20/30 · `nav_perun_oak.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_perun_oak.jpg`
- **Что изобразить:** гигантский расколотый молнией чёрный дуб Перуна на голом холме в первом снегу и золе под багрово-серым закатом.
- **Prompt:**
```text
Colossal ancient lightning-split black oak tree standing alone atop a windswept barren hill overlooking a misty valley, late 10th-century Rus, heavy matte 35mm analog film photograph. Early thin white snow dusted with dark wood ash around gnarled roots, dramatic low brooding overcast crimson-gray dusk horizon splitting slightly behind the dead twisted canopy, bare iron-dark branches. Epic somber atmosphere, NO glowing lightning magic bolts, NO people, NO text.
```

#### 21/30 · `nav_kalinov_bridge.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_kalinov_bridge.jpg`
- **Что изобразить:** узкий обгорелый мост из трёх сцепленных калиновых брёвен над дымящейся чёрной рекой Смородиной.
- **Prompt:**
```text
Narrow primitive charred footbridge made of three lashed dark guelder-rose (kalina) logs spanning a steaming black rocky river gorge at winter dusk, heavy matte 35mm analog film photograph. Frost rime clinging to the edges of dark burned timber, low sulfur-gray and faint ember-red steam rising from dark churning water below, sparse bare red viburnum berries on a crooked branch by the bank. Grounded mythic realism (NO marble fantasy arch, NO dragons, NO glowing lava), deep moody charcoal and dull crimson palette, NO text.
```

#### 22/30 · `nav_smorodina_river.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_smorodina_river.jpg`
- **Что изобразить:** бурная чёрная река Смородина в паре и редких тусклых искрах пепла, ледяные валуны на берегу.
- **Prompt:**
```text
Dark turbulent rocky river gorge steaming with thick cold mist and faint glowing dull orange-amber embers drifting subtly through windblown ash above black water, late autumn transitioning to deep winter, heavy matte 35mm analog film photograph. Black wet boulders, frost-covered dried grass, charred shoreline stumps, low bruised gray-crimson dusk sky. Authentic somber Slavic myth landscape, NO CGI lava river, NO people, NO text.
```

---

### ГЛАВА VII — «ЗИМНИЙ СЛОМ» И 7 ФИНАЛОВ (8 файлов)

#### 23/30 · `nav_kurgans_winter.jpg` · PLACE · `16:9` (`1280×720`)
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_kurgans_winter.jpg`
- **Что изобразить:** семь заснеженных древних курганов под зимним рассветным небом и один скромный Колядный костёр между ними.
- **Prompt:**
```text
Quiet field of seven ancient snow-covered earthen Slavic burial mounds (kurgans) beneath a still pale gray-blue winter dawn sky, heavy matte 35mm analog film photograph. A single modest birchwood solstice campfire burning quietly with thin white smoke in the clean untrampled snow between the mounds, dark silhouette of distant spruce forest far beyond. Deep peaceful solemn winter beauty, desaturated snow, charcoal, and warm ember tones, NO people, NO fantasy glow, NO text.
```

#### 24/30 · `nav_end_border.jpg` · PLACE · `16:9` (`1280×720`) · Финал I «Тихая Межа»
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_end_border.jpg`
- **Prompt:**
```text
Snow-dusted ancient mossy granite boundary stone at calm pale winter sunrise, heavy matte 35mm analog film photograph. Two simple dark rye bread crusts resting symmetrically on opposite sides of the stone—one facing the silent dark spruce woods, one facing faint distant woodsmoke rising from a quiet village roof. Clean straight line drawn across fresh frost between them. Serene somber Slavic equilibrium, NO tire tracks, NO people, NO text.
```

#### 25/30 · `nav_end_forest.jpg` · PLACE · `16:9` (`1280×720`) · Финал II «Зов Пущи»
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_end_forest.jpg`
- **Prompt:**
```text
Deep winter northern spruce wilderness at pale silver dawn, heavy matte 35mm analog film photograph. A solitary set of boot footprints leading cleanly into untouched snow between towering snow-laden evergreen trunks and vanishing quietly into soft fog, a single green-tipped crooked birch twig resting beside a stump. Quiet contemplative Slavic forest mood, NO people, NO text.
```

#### 26/30 · `nav_end_cross.jpg` · PLACE · `16:9` (`1280×720`) · Финал III «Серебро и Крест»
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_end_cross.jpg`
- **Prompt:**
```text
Quiet early 11th-century northern Rus village hillside in pale winter mist, heavy matte 35mm analog film photograph. A modest newly built small pale-timber wooden chapel with a simple wooden cross rising peacefully over older weathered dark-log turf-roofed izba huts with steady white chimney smoke, quiet snow-covered lane, dark spruce forest standing silently at the horizon. Bittersweet grounded historical transition mood, NO gilded domes, NO modern road, NO text.
```

#### 27/30 · `nav_end_oak.jpg` · PLACE · `16:9` (`1280×720`) · Финал IV «Дубовая Клятва»
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_end_oak.jpg`
- **Prompt:**
```text
Snow-covered ridge with a towering ancient scorched black oak tree standing undefeated under dramatic brooding steel-gray storm clouds, heavy matte 35mm analog film photograph. Weathered dark wooden spear shafts planted upright in the deep frozen snow around its roots, dull crimson wool ribbons whipping slightly in biting wind. Fierce stoic ancient pagan atmosphere, NO glowing lightning, NO people, NO text.
```

#### 28/30 · `nav_end_veles.jpg` · PLACE · `16:9` (`1280×720`) · Финал V «Чёрный Хлеб»
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_end_veles.jpg`
- **Prompt:**
```text
Quiet wooden rustic table beside a frosted narrow log hut window overlooking snowy fields at pale winter dawn, heavy matte 35mm analog film photograph. A single dark coarse loaf of black rye bread broken cleanly in half beside scattered grain, coarse salt, and a tarnished wolf fang amulet on raw unbleached linen. Solemn quiet sacrifice mood, muted sepia-moss and cold snow tones, NO people, NO text.
```

#### 29/30 · `nav_end_bridge.jpg` · PLACE · `16:9` (`1280×720`) · Финал VI «Калинов Мост»
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_end_bridge.jpg`
- **Prompt:**
```text
Calm snow-blanketed ancient burial mound crest at peaceful translucent dawn light, heavy matte 35mm analog film photograph. Two parallel pairs of footprints climbing cleanly up untouched white snow to the very summit and ending gently into pale golden-gray morning fog. An abandoned old iron sickle and coiled birchbark scroll resting peacefully beside an extinguished hearth ring below. Quiet poetic farewell mood, NO people, NO text.
```

#### 30/30 · `nav_end_root.jpg` · PLACE · `16:9` (`1280×720`) · Финал VII «Живой Корень»
- **Сохранить в:** `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places\nav_end_root.jpg`
- **Prompt:**
```text
Warm quiet dusk view of a solitary weathered Old Rus log izba hut on the snowy forest edge, heavy matte 35mm analog film photograph. Steady gentle white birch smoke rising calmly from the roof into pale blue winter twilight, warm soft natural hearth glow faintly leaking through a narrow plank shutter, clean swept snow steps, peaceful dark evergreens standing still behind. Grounded human warmth and quiet resilience, NO modern chimney brick, NO text.
```

---

## 4. СКРИПТ ОПТИМИЗАЦИИ `ffmpeg` (WINDOWS POWERSHELL 5.1)

После того как все 30 файлов разложены (и осмотрены глазами!), запусти из корня проекта:

```powershell
$placesDir = "D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\places"
$portraitsDir = "D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\mezh-navi\portraits"

$newPlaces = @(
  'nav_deep_forest','nav_swamp','nav_leshy_clearing',
  'nav_posad','nav_veles_shrine','nav_monk_cell',
  'nav_mill_pond','nav_water_edge',
  'nav_yaga_hut','nav_spinning_room',
  'nav_perun_oak','nav_kalinov_bridge','nav_smorodina_river',
  'nav_kurgans_winter',
  'nav_end_border','nav_end_forest','nav_end_cross','nav_end_oak','nav_end_veles','nav_end_bridge','nav_end_root'
)
# Итого: 21 локация + 9 портретов = 30 новых файлов (плюс 10 готовых в Главе I = 40/40)

$newPortraits = @(
  'nav_vedana','nav_leshy',
  'nav_vsevolod','nav_ratibor','nav_ioann',
  'nav_mlada','nav_vodyanoy',
  'nav_yaga','nav_likho'
)

foreach ($n in $newPlaces) {
  $src = Join-Path $placesDir "$n.jpg"
  if (-not (Test-Path $src)) { Write-Host "MISSING PLACE: $src"; continue }
  $tmp = "$src.tmp.jpg"
  ffmpeg -y -v error -i $src -vf "scale=1280:-2" -q:v 4 $tmp
  Move-Item -Force $tmp $src
  Write-Host "OK PLACE: $n.jpg ($('{0:N1}' -f ((Get-Item $src).Length / 1KB)) KB)"
}
foreach ($n in $newPortraits) {
  $src = Join-Path $portraitsDir "$n.jpg"
  if (-not (Test-Path $src)) { Write-Host "MISSING PORTRAIT: $src"; continue }
  $tmp = "$src.tmp.jpg"
  ffmpeg -y -v error -i $src -vf "scale=640:-2" -q:v 4 $tmp
  Move-Item -Force $tmp $src
  Write-Host "OK PORTRAIT: $n.jpg ($('{0:N1}' -f ((Get-Item $src).Length / 1KB)) KB)"
}
```

> **Точный итог количества:** **21 локация** + **9 портретов** = **ровно 30 новых файлов** (плюс 10 уже готовых в Главе I = **40/40** полная коллекция «Межи Нави»!).

---

## 5. ЧТО ТОЧНО ДОБАВИТЬ В `public/assets/manifest.json`

### В секцию `"places"` (сразу после `"nav_boundary_stone"`):
```json
    "nav_deep_forest": "./assets/books/mezh-navi/places/nav_deep_forest.jpg",
    "nav_swamp": "./assets/books/mezh-navi/places/nav_swamp.jpg",
    "nav_leshy_clearing": "./assets/books/mezh-navi/places/nav_leshy_clearing.jpg",
    "nav_posad": "./assets/books/mezh-navi/places/nav_posad.jpg",
    "nav_veles_shrine": "./assets/books/mezh-navi/places/nav_veles_shrine.jpg",
    "nav_monk_cell": "./assets/books/mezh-navi/places/nav_monk_cell.jpg",
    "nav_mill_pond": "./assets/books/mezh-navi/places/nav_mill_pond.jpg",
    "nav_water_edge": "./assets/books/mezh-navi/places/nav_water_edge.jpg",
    "nav_yaga_hut": "./assets/books/mezh-navi/places/nav_yaga_hut.jpg",
    "nav_spinning_room": "./assets/books/mezh-navi/places/nav_spinning_room.jpg",
    "nav_perun_oak": "./assets/books/mezh-navi/places/nav_perun_oak.jpg",
    "nav_kalinov_bridge": "./assets/books/mezh-navi/places/nav_kalinov_bridge.jpg",
    "nav_smorodina_river": "./assets/books/mezh-navi/places/nav_smorodina_river.jpg",
    "nav_kurgans_winter": "./assets/books/mezh-navi/places/nav_kurgans_winter.jpg",
    "nav_end_border": "./assets/books/mezh-navi/places/nav_end_border.jpg",
    "nav_end_forest": "./assets/books/mezh-navi/places/nav_end_forest.jpg",
    "nav_end_cross": "./assets/books/mezh-navi/places/nav_end_cross.jpg",
    "nav_end_oak": "./assets/books/mezh-navi/places/nav_end_oak.jpg",
    "nav_end_veles": "./assets/books/mezh-navi/places/nav_end_veles.jpg",
    "nav_end_bridge": "./assets/books/mezh-navi/places/nav_end_bridge.jpg",
    "nav_end_root": "./assets/books/mezh-navi/places/nav_end_root.jpg",
```

### В секцию `"portraits"` (сразу после `"nav_milada"`):
```json
    "nav_vedana": {
      "src": "./assets/books/mezh-navi/portraits/nav_vedana.jpg",
      "name": "Знахарка Ведана",
      "role": "Хранительница лесных трав"
    },
    "nav_leshy": {
      "src": "./assets/books/mezh-navi/portraits/nav_leshy.jpg",
      "name": "Хозяин Пущи (Леший)",
      "role": "Сторож лесной межи"
    },
    "nav_vsevolod": {
      "src": "./assets/books/mezh-navi/portraits/nav_vsevolod.jpg",
      "name": "Тиун Всеволод",
      "role": "Управитель княжьего посада"
    },
    "nav_ratibor": {
      "src": "./assets/books/mezh-navi/portraits/nav_ratibor.jpg",
      "name": "Десятник Ратибор",
      "role": "Командир охраны волока"
    },
    "nav_ioann": {
      "src": "./assets/books/mezh-navi/portraits/nav_ioann.jpg",
      "name": "Монах Иоанн",
      "role": "Книжник новой веры"
    },
    "nav_mlada": {
      "src": "./assets/books/mezh-navi/portraits/nav_mlada.jpg",
      "name": "Млада",
      "role": "Неуспокоенная у запруды"
    },
    "nav_vodyanoy": {
      "src": "./assets/books/mezh-navi/portraits/nav_vodyanoy.jpg",
      "name": "Водяной",
      "role": "Хозяин запруды и глубокой воды"
    },
    "nav_yaga": {
      "src": "./assets/books/mezh-navi/portraits/nav_yaga.jpg",
      "name": "Баба-Яга",
      "role": "Привратница Межи"
    },
    "nav_likho": {
      "src": "./assets/books/mezh-navi/portraits/nav_likho.jpg",
      "name": "Лихо Одноглазое",
      "role": "Несчастье у порога"
    }
```

---

## 6. ТОЧНАЯ КАРТА ЗАМЕН `# bg:` И `# portrait:` В `.ink`-ФАЙЛАХ (ГЛАВЫ II–VII)

Все файлы лежат в `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\story\books\mezh-navi\chapters\`.

### Глава II (`ch02/`)
- `01_forest_entry.ink` (все узлы): `# bg: nav_boundary_stone` → `# bg: nav_deep_forest`
- `02_blud_and_hub.ink` (все узлы): `# bg: nav_boundary_stone` → `# bg: nav_deep_forest`
- `03_vedana_hut.ink`: `# portrait: nav_yaromir` → `# portrait: nav_vedana` (фон `nav_izba_hearth` оставить — отлично подходит землянке)
- `04_swamp_bolotnik.ink` (все узлы): `# bg: nav_bathhouse` → `# bg: nav_swamp`
- `05_kikimora_hollow.ink` (все узлы): `# bg: nav_village` → `# bg: nav_deep_forest`
- `06_fallen_messenger.ink` (все узлы): `# bg: nav_ovyn` → `# bg: nav_deep_forest`
- `07_leshy_clearing.ink` (все узлы): `# bg: nav_boundary_stone` → `# bg: nav_leshy_clearing`, и `# portrait: nav_yaromir` → `# portrait: nav_leshy`
- `08_ch02_summary.ink`: `# bg: nav_village` → `# bg: nav_posad`
- `09_vedana_remedies.ink`: `# portrait: nav_yaromir` → `# portrait: nav_vedana`
- `10_bear_and_beehive.ink` (все узлы): `# bg: nav_boundary_stone` → `# bg: nav_deep_forest`
- `11_forest_night_camp.ink`: `# bg: nav_boundary_stone` → `# bg: nav_deep_forest`

### Глава III (`ch03/`)
- `01_posad_entry.ink` (все узлы): `# bg: nav_village` → `# bg: nav_posad`
- `02_vsevolod_court.ink`: `# portrait: nav_dobrynya` → `# portrait: nav_vsevolod` (фон `nav_izba_hearth` оставить)
- `03_veles_shrine.ink` (все узлы): `# bg: nav_boundary_stone` → `# bg: nav_veles_shrine`
- `04_ioann_cell.ink` (все узлы): `# bg: nav_izba_hearth` → `# bg: nav_monk_cell`, и `# portrait: nav_yaromir` → `# portrait: nav_ioann`
- `05_ratibor_barracks.ink` (все узлы): `# bg: nav_village` → `# bg: nav_posad`, и `# portrait: nav_slav` → `# portrait: nav_ratibor`
- `06_bite_two_and_summary.ink`:
  - `nav_ch03_bite2_*`: `# bg: nav_boundary_stone` → `# bg: nav_posad`
  - `nav_ch03_summary`: `# bg: nav_bathhouse` → `# bg: nav_mill_pond`
- `07_torg_merchants.ink` (все узлы): `# bg: nav_village` → `# bg: nav_posad`
- `08_ioann_evening_book.ink` (все узлы): `# bg: nav_izba_hearth` → `# bg: nav_monk_cell`, и `# portrait: nav_yaromir` → `# portrait: nav_ioann`
- `09_shrine_night_watch.ink` (все узлы): `# bg: nav_village` → `# bg: nav_posad`, и `# portrait: nav_slav` → `# portrait: nav_ratibor`

### Глава IV (`ch04/`)
- `01_pond_entry.ink` (все узлы): `# bg: nav_bathhouse` → `# bg: nav_mill_pond`
- `02_mill_house.ink` (все узлы): `# bg: nav_ovyn` → `# bg: nav_mill_pond`
- `03_reeds_mlada.ink` (все узлы): `# bg: nav_bathhouse` → `# bg: nav_water_edge`, и `# portrait: nav_milada` → `# portrait: nav_mlada`
- `04_dam_proof.ink`: `# bg: nav_boundary_stone` → `# bg: nav_water_edge`
- `05_vodyanoy_and_summary.ink`:
  - `nav_ch04_vodyanoy_entry`: `# bg: nav_bathhouse` → `# bg: nav_mill_pond`, и `# portrait: nav_dobrynya` → `# portrait: nav_vodyanoy`
  - `nav_ch04_deal_*`: `# bg: nav_bathhouse` → `# bg: nav_mill_pond`
  - `nav_ch04_summary`: `# bg: nav_boundary_stone` → `# bg: nav_yaga_hut`
- `06_rusalka_circle.ink` (все узлы): `# bg: nav_bathhouse` → `# bg: nav_water_edge`
- `07_miller_diary.ink`: `# bg: nav_izba_hearth` оставить (интерьер избы мельника подходит идеально)

### Глава V (`ch05/`)
- `01_yaga_threshold.ink`:
  - `nav_ch05_opening`: `# bg: nav_boundary_stone` → `# bg: nav_yaga_hut`
  - `nav_ch05_yaga_*`: `# bg: nav_izba_hearth` → `# bg: nav_spinning_room`
- `02_hut_hub.ink`: `# bg: nav_izba_hearth` → `# bg: nav_spinning_room`
- `03_likho_and_loom.ink`: `# portrait: nav_milada` → `# portrait: nav_likho` (фон `nav_izba_hearth` оставить для сеней)
- `04_loom_and_box.ink` (все узлы): `# bg: nav_izba_hearth` → `# bg: nav_spinning_room`
- `05_flashback_and_summary.ink`:
  - `nav_ch05_flashback_entry`: оставить `# bg: nav_boundary_stone` (флешбэк у камня Берёзового Бора!)
  - `nav_ch05_bite3_entry`: `# bg: nav_boundary_stone` → `# bg: nav_yaga_hut`, и `# portrait: nav_yaromir` → `# portrait: nav_yaga`
  - `nav_ch05_bite3_*`: `# bg: nav_boundary_stone` → `# bg: nav_yaga_hut`
  - `nav_ch05_summary`: `# bg: nav_boundary_stone` → `# bg: nav_perun_oak`
- `06_yaga_supper.ink`: `# portrait: nav_yaromir` → `# portrait: nav_yaga` (фон `nav_izba_hearth` оставить)
- `07_sirin_well.ink` (все узлы): `# bg: nav_boundary_stone` → `# bg: nav_yaga_hut`

### Глава VI (`ch06/`)
- `01_oak_council.ink` (все узлы): `# bg: nav_boundary_stone` → `# bg: nav_perun_oak`
- `02_perun_and_bite4.ink` (все узлы): `# bg: nav_boundary_stone` → `# bg: nav_perun_oak`
- `03_kalinov_bridge.ink`:
  - `nav_ch06_bridge_entry`, `nav_ch06_zmei_*`: `# bg: nav_boundary_stone` → `# bg: nav_kalinov_bridge`
  - `nav_ch06_summary`: `# bg: nav_village` → `# bg: nav_kurgans_winter`
- `04_four_voices_camp.ink`: `# bg: nav_village` → `# bg: nav_perun_oak`
- `05_smorodina_bank.ink`: `# bg: nav_boundary_stone` → `# bg: nav_smorodina_river`

### Глава VII (`ch07/`)
- `01_yaromir_fire.ink` (все узлы): `# bg: nav_boundary_stone` → `# bg: nav_kurgans_winter`
- `04_yaromir_last_talk.ink`: `# bg: nav_izba_hearth` → `# bg: nav_kurgans_winter` (`# portrait: nav_yaromir` оставить!)
- `02_endings_part1.ink`:
  - `nav_end_border_1`, `nav_end_border_3`: → `# bg: nav_end_border`
  - `nav_end_forest_1`, `nav_end_forest_2`, `nav_end_forest_3`: → `# bg: nav_end_forest`
  - `nav_end_cross_1`, `nav_end_cross_2`, `nav_end_cross_3`: → `# bg: nav_end_cross`
  - `nav_end_oak_1`, `nav_end_oak_2`, `nav_end_oak_3`: → `# bg: nav_end_oak`
- `03_endings_part2.ink`:
  - `nav_end_veles_1`, `nav_end_veles_2`, `nav_end_veles_3`: → `# bg: nav_end_veles`
  - `nav_end_bridge_1`, `nav_end_bridge_2`, `nav_end_bridge_3`: → `# bg: nav_end_bridge`
  - `nav_end_root_1`, `nav_end_root_2`, `nav_end_root_3`: → `# bg: nav_end_root`
  - `nav_book_done`: `# bg: nav_village` → `# bg: nav_kurgans_winter`

### Бонус: обнови `bgKey` глав II–VII в `src/data/books/mezhNavi.ts` (`NAV_CHAPTERS`)
- `nav_ch02`: `'nav_deep_forest'`
- `nav_ch03`: `'nav_posad'`
- `nav_ch04`: `'nav_mill_pond'`
- `nav_ch05`: `'nav_yaga_hut'`
- `nav_ch06`: `'nav_perun_oak'`
- `nav_ch07`: `'nav_kurgans_winter'`

---

## 7. ФИНАЛЬНАЯ ПРОВЕРКА (ОБЯЗАТЕЛЬНО В WINDOWS POWERSHELL 5.1)

Выполни из корня `D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno`:

```powershell
npm run test:engine
if ($LASTEXITCODE -eq 0) { npm run test:audit }
if ($LASTEXITCODE -eq 0) { npm run typecheck }
if ($LASTEXITCODE -eq 0) { npx vite build }
if ($LASTEXITCODE -eq 0) { npm run test:e2e:nav }
```

### Критерий «ГОТОВО»:
- На диске ровно **30 новых `.jpg`** (**21** в `places/`, **9** в `portraits/`) + 10 прежних = **40/40** артов «Межи Нави».
- Каждое изображение оптимизировано (`1280px` / `640px`, `q:v 4`) и **осмотрено глазами** на отсутствие анахронизмов.
- `test:engine`: **34/34 pass** (включая проверку существования каждого файла из `manifest.json`!).
- `test:audit`: **0 errors, 0 warnings** по всем 4 книгам (аудит сам проверит каждый `# bg:` и `# portrait:`!).
- `typecheck`: **0 errors**.
- `npx vite build`: **успешно**.
- `test:e2e:nav`: **Errors: 0, Failed requests: 0**.
- Удалить временную папку `tests/screenshots_nav/` после проверки и **сообщить пользователю список изменённых файлов, НЕ делая commit/push**.
