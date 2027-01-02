# БОЛЬШОЕ ТЕХНИЧЕСКОЕ ЗАДАНИЕ: Генерация и установка всех 48 артов Книги V «Право Подписи» (`right-to-sign`, 2222 год)

> Этот файл подготовлен как **самодостаточная инструкция** для генерации изображений (в Gemini / Midjourney / Flux / Яндекс Браузере / через ИИ-агента, управляющего ноутбуком) и безопасной установки всех **48 уникальных 35мм-иллюстраций** в проект **Story Vault** (`D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno`).
>
> **Актуализация (`v5.7.0`, Главы I–VII готовы!):** в этом файле теперь **встроены ВСЕ 48/48 полных промтов** (Приоритеты 1–8) — внешних ссылок больше нет, документ на 100% самодостаточен.
> **Почему отдельным файлом:** на 2027-01-02 12:21 МСК бесплатные API-лимиты временно исчерпаны:
> - Cloudflare Workers AI (`flux-2-klein-9b` / `flux-1-schnell` / `lucid-origin` / `phoenix-1.0`): `HTTP 429` (`10,000 neurons exhausted`).
> - Встроенный `image-generator` (Nano Banana): `HTTP 429` (`quota reset after 54h12m21s`).
> - NVIDIA NIM (`flux-3-image-klein`): `CONTENT_FILTERED`.
> - AI Horde (`Flux.1-Schnell`): очередь `pos=1351` (`~18 мин` на 1 кадр).

---

## 1. Куда точно класть файлы и какие форматы нужны

**Базовая папка проекта:**
`D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno`

| Тип | Папка назначения | Формат и размер | Оптимизация `ffmpeg` |
| :--- | :--- | :--- | :--- |
| **Обложка (1 шт.)** | `public/assets/shared/cover_right_to_sign.jpg` | **16:9**, JPG **`1280×720`** | `-vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -q:v 4` |
| **Локации и финалы (31 шт.)** | `public/assets/books/right-to-sign/places/<key>.jpg` | **16:9**, JPG **`1280×720`** | `-vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -q:v 4` |
| **Портреты (16 шт.)** | `public/assets/books/right-to-sign/portraits/<key>.jpg` | **3:4**, JPG **`640×854`** | `-vf "scale=640:854:force_original_aspect_ratio=increase,crop=640:854" -q:v 4` |

> **ВАЖНО:** Не запекайте блюр, рамки или виньетки в JPG! В движке **Story Vault** уже настроена динамическая тема **`.cobalt-theme`** (графит `#070a0f`, титан `#8fa6ba`, натриевый янтарь `#d48f3e`, телеметрическая SVG-сетка, многоступенчатый блюр `1.1 / 2.2 / 3.5 / 0 px` и двойная цинк-янтарная рамка портретов). Картинки должны быть **чистыми реалистичными 35мм-фотографиями**.

---

## 2. Единый художественный стиль и жёсткий чек-лист отбраковки

**Эталон настроения:** *NASA ISS real photography + The Expanse + Andor + Interstellar*, съёмка на плёнку **35mm Kodak Vision3 500T**, естественное зерно, утилитарная инженерная правда 2222 года: матовый титан, графит, потёртый анодированный алюминий, кабели, термоэкраны MLI, иней на шлюзах, холодный белый LED `4500K` и редкий натриевый янтарь `2400K`.

**Если на картинке есть хотя бы одно из этого — ПЕРЕГЕНЕРИРОВАТЬ:**
1. Любой розовый, фиолетовый или кислотно-голубой киберпанк-неон.
2. Летающие машины, неоновые иероглифы, голографические девушки, аниме/мультяшность.
3. Любой читаемый текст, буквы, логотипы, интерфейсы HUD, водяные знаки, рамки.
4. Фэнтези-атрибуты: мечи, плащи, руны, светящиеся кристаллы, магия.
5. На **локациях (16:9)**: крупные люди на переднем плане (допускаются только крошечные далёкие силуэты для масштаба).
6. На **портретах (3:4)**: обрезанная голова, лицо НЕ в верхней трети, лишние руки/пальцы, глянцевая «кукольная» кожа.

---

## 3. ПРИОРИТЕТ 1 — Обложка + Глава I «Исполняющий обязанности» (уже написана! — **13 ассетов**)

### 3.1. Обложка (`public/assets/shared/`)
1. **`cover_right_to_sign.jpg`** (16:9, `1280×720`)
   > Wide 16:9 cinematic 35mm photograph from low Earth orbit, massive rotating double-ring space station Zenith-0 silhouetted against Earth's thin slate-blue atmospheric limb, four huge dark titanium thermal radiator wings glowing faintly dull cherry-amber in shadow, crisp sunlit aluminum truss hub, realistic NASA ISS engineering detail, deep graphite space backdrop, subtle Kodak Vision3 film grain, zero neon, no text, no logos

### 3.2. Локации Главы I (`public/assets/books/right-to-sign/places/`, 16:9, `1280×720`)
2. **`rts_zenit_exterior.jpg`** — Внешний вид орбитальной столицы «Зенит-0» (2 400 км)
   > Wide 16:9 realistic orbital photography of a twin rotating torus space city Zenith-0 at 2400 km altitude, matte titanium Whipple shields, docked cargo tugs at the zero-g hub, curved solar wings and radiator arrays, Earth curvature below muted overcast steel-blue, 35mm film grain, harsh natural sunlight and deep graphite shadows, zero neon, no text
3. **`rts_ring_a_atrium.jpg`** — Атриум Кольца A Президиума (`0,78 g`, пол загибается вверх)
   > Wide 16:9 architectural 35mm interior of a calm high-trust orbital government atrium, gently upward-curving corridor floor revealing centrifugal torus geometry, dark brushed basalt and matte titanium ribs, tall armored viewport showing Earth's thin slate-blue limb, muted sodium-amber floor strips, cool diffused ceiling light, empty quiet morning atmosphere, realistic wear, zero neon, no text
4. **`rts_boardroom_sla.jpg`** — Зал заседаний Большой Пятёрки (5 больших кресел + 1 маленькое)
   > Wide 16:9 austere corporate boardroom inside a rotating space station, long matte dark slate conference table with recessed metallic hardware token slots, five minimalist black leather executive chairs and one noticeably lower narrow chair at the far end, tall armored window showing dark orbit and Earth edge, overcast cold white skylight panels, subtle condensation lines on reinforced glass, graphite and muted zinc palette, photorealistic 35mm film, zero neon, no text
5. **`rts_airlock_b04.jpg`** — Стыковочный шлюз «В-04» (место инцидента родителей)
   > Wide 16:9 industrial spacecraft airlock vestibule interior, heavy bolted circular titanium hatch sealed with four locking bars and faded orange security tape, mechanical analog pressure gauges, scuffed yellow-amber caution paint faded by wear, braided umbilical hoses clamped to bulkheads, faint frost condensation near valve seals, harsh cold 4500K utility LED lighting with one dim amber status lamp, authentic NASA The Expanse realism, 35mm grain, no text

### 3.3. Портреты Главы I (`public/assets/books/right-to-sign/portraits/`, 3:4, `640×854`)
6. **`rts_max.jpg`** — Макс Вернер (26, ГГ, и.о. куратора Хартии)
   > Vertical 3:4 cinematic 35mm portrait of a 26-year-old European man, tired intelligent grey-brown eyes, slight dark circles, tailored dark charcoal wool-synthetic junior advisor collar jacket without ties or badges, tiny brushed titanium medical seam subtly visible near wrist/neck edge, face in upper third, cold slate rim light, dark orbital corridor bokeh, zero neon, no text
7. **`rts_elena.jpg`** — Елена Сторм (34, старший секретарь Президиума)
   > Vertical 3:4 35mm portrait of a poised 34-year-old European senior executive secretary woman, dark hair neatly pulled back, observant guarded gaze, minimalist dark slate structured high-collar blazer, subtle fatigue under eyes, cool overcast corridor light, face in upper third, dark neutral background
8. **`rts_laurens.jpg`** — Виктор Лауренс (64, CEO «Гелиос-Грид»)
   > Vertical 3:4 35mm portrait of a formidable 64-year-old energy corporation CEO, swept silver hair, cold pragmatic half-smile, impeccably cut obsidian textured suit with dark titanium collar clasp, moody dark boardroom shadows, face in upper third
9. **`rts_naoko.jpg`** — Наоко Танака (51, CEO «АкваСинтез»)
   > Vertical 3:4 35mm portrait of a serene 51-year-old Japanese woman CEO, precision-cut dark bob with subtle grey strands, polite unreadable expression, tailored deep slate silk-matte coat, cool white diffused top light, minimalist dark architectural bokeh, face in upper third
10. **`rts_klein.jpg`** — д-р Маркус Кляйн (58, CEO «Вектор-Мед»)
    > Vertical 3:4 35mm portrait of a 58-year-old German biotech executive, gaunt sharp face, faint hairline titanium seam along right cheekbone and jaw suggesting medical prosthesis, high-collared stark charcoal clinical coat, cold steel rim light, dark background, face in upper third
11. **`rts_chen.jpg`** — Саймон Чен (44, CEO «Кворум-Нет»)
    > Vertical 3:4 35mm portrait of a 44-year-old East Asian systems architect CEO, minimalist rimless titanium glasses without glare, intense detached gaze, sleek matte black technical jacket, muted cold data-hall lighting, zero neon, face in upper third
12. **`rts_irina.jpg`** — Ирина Коваль (49, CEO «Перигей» на канале с Луны)
    > Vertical 3:4 35mm portrait of a tough 49-year-old Eastern European aerospace CEO raised on the Moon, short blonde-grey hair, candid hard gaze, dark utilitarian flight-executive jacket with scuffed zipper over dark turtleneck, crisp side lighting, dim lunar bulkhead bokeh, face in upper third
13. **`rts_blanche.jpg`** — Артур Бланш (39, корпоративный юрист-лоббист)
    > Vertical 3:4 35mm portrait of a smooth 39-year-old corporate lobbyist lawyer, impeccably shaved, courteous practiced smile that does not reach the eyes, tailored navy-charcoal wool coat, soft low-key office shadows, face in upper third

---

## 4. ПРИОРИТЕТ 2 — Глава II «Теневая Сторона» (уже написана! — **7 ассетов**)

### 4.1. Локации Главы II (`public/assets/books/right-to-sign/places/`, 16:9)
14. **`rts_zero_g_hub.jpg`** — Ось `0 g` · деротирующий лифт и доки
    > Wide 16:9 cylindrical zero-gravity station axis tunnel, padded blue and amber handrail bars bolted along titanium trusses, floating tether straps, magnetic transfer ring airlock at center, cold 4500K maintenance lights with single warm amber status beacon, realistic wear marks, 35mm film grain, no text
15. **`rts_radiator_wing.jpg`** — Южные радиаторы «Зенита-0» (вишнёвый ИК-отлив)
    > Wide 16:9 external spacewalk view along colossal black carbon-titanium heat radiator panels extending from an orbital truss, subtle dull cherry-amber infrared warmth at the manifold base, Earth terminator horizon in distance, crisp starless vacuum blacks, utilitarian pipes and coolant valves, realistic NASA photography, no text
16. **`rts_chevron_workshop.jpg`** — Мастерская профсоюза «Шеврон-0»
    > Wide 16:9 cramped orbital maintenance workshop in low-gravity module, Velcro tool walls, thermal paste tubes, cracked polycarbonate helmet faceplate resting on bench, scuffed composite panels, muted tungsten clamp lamp casting long shadows, lived-in industrial realism, 35mm grain, no text
17. **`rts_null_bunker.jpg`** — Клетка Фарадея «Нулевых» (укрытие Тимура Асадова)
    > Wide 16:9 clandestine Faraday-shielded server room hidden behind station hull ribs, bare copper grounding mesh lining the walls and hatch, patched fiber-optic bundles, stripped monochrome green-grey oscilloscope screen without readable text, cool slate darkness lit by one low amber work lamp, gritty hard sci-fi realism, no neon
18. **`rts_orbdozor_tug.jpg`** — Пост и буксир «ОрбДозора» на дежурстве
    > Wide 16:9 realistic orbital utility tug spacecraft maneuvering beside a debris cage near Earth's horizon, thrusters venting faint cold gas puffs, scarred matte grey-white thermal blankets, long magnetic grapple arm, camera mounted on exterior boom, NASA realism, 35mm grain, no text

### 4.2. Портреты Главы II (`public/assets/books/right-to-sign/portraits/`, 3:4)
19. **`rts_david.jpg`** — Давид Коэн (41, главный инженер радиаторов, «Шеврон-0»)
    > Vertical 3:4 35mm portrait of a weathered 41-year-old orbital radiator chief engineer, short salt-and-pepper hair, practical dark grey insulated jumpsuit with unfastened collar and grease-smudged harness strap, steady amber worklight rim, dark mechanical bulkhead bokeh, face in upper third
20. **`rts_timur.jpg`** — Тимур Асадов (31, бывший аналитик `Комплаенса`, «Нулевой»)
    > Vertical 3:4 35mm portrait of a 31-year-old Central Asian former data analyst turned off-grid tech, lean angular face, short beard, worn graphite canvas jacket with copper-braided lanyard, subdued slate lighting with faint amber side glow, dark Faraday room bokeh, face in upper third
21. **`rts_nora.jpg`** — Капитан Нора Хаген (43, командир буксирного звена `ОрбДозор`)
    > Vertical 3:4 35mm portrait of a 43-year-old Scandinavian orbital tug commander woman, short windswept dark blonde hair, resolute calm gaze, heavy dark slate pressure-suit neck ring and utility harness, cool metallic bulkhead bokeh, face in upper third

*(Итого на Главы I–II вместе с обложкой: **21 ассет** — 1 обложка + 9 локаций + 11 портретов!)*

---

## 5. ПРИОРИТЕТ 3 — Глава III «Трафик и Лобби» (уже написана! — **+2 новые локации**)

*(Портреты Саймона Чена, Артура Бланша, Виктора Лауренса, Наоко Танаки, Ирины Коваль, Елены Сторм и д-ра Маркуса Кляйна уже входят в Приоритет 1! Для Главы III нужно сгенерировать **2 новых фона** 16:9 `1280×720` в `public/assets/books/right-to-sign/places/` — и опционально 1 доп. портрет `rts_broker.jpg` или использовать нейтральный `ID`.)*

22. **`rts_quorum_stack.jpg`** — Серверный стек «Кворум-Нет» (уровень `0-B`, чёрный анодированный алюминий, жидкий хладагент)
    > Wide 16:9 monumental zero-g optical data hall inside Zenith-0 station, towering symmetrical racks of matte black anodized compute blades bathed in faint cool-white 4500K maintenance glow, transparent thick liquid-coolant manifolds running beneath floor grating into darkness, stark industrial silence, zero neon blue or pink cyberpunk clichés, subtle condensation mist, 35mm film grain, no text
23. **`rts_atacama_relay.jpg`** — Оптический гребень Атакама (лазерная башня в горах Чили)
    > Wide 16:9 twilight photograph of high-altitude desert laser communication domes on a barren Chilean mountain ridge, thin dry dust haze, concrete bunker slabs, steel perimeter fence, dim sodium-amber security lamps, deep indigo-graphite dusk sky, NASA/Andor grounded realism, 35mm film grain, no text, no neon

*(Итого на Главы I–III вместе с обложкой: **23 ассета** — 1 обложка + 11 локаций + 11 портретов!)*

---

## 6. ПРИОРИТЕТ 4 — Глава IV «Лизинг Тела» (уже написана! — **+4 ассета**)

### 6.1. Локации Главы IV (`public/assets/books/right-to-sign/places/`, 16:9, `1280×720`)
24. **`rts_ring_b_corridor.jpg`** — Жилой пояс Кольца B (`0,77 g`, гидропонные папоротники, плотность)
    > Wide 16:9 curved lower residential street inside a rotating orbital torus, dense utilitarian apartment modules stacked three stories high, hydroponic fern planters along steel catwalks, recessed muted warm-white lamps, worn floor grating, realistic lived-in density, 35mm film grain, zero neon, no text
25. **`rts_vector_clinic.jpg`** — Стерильная клиника «Вектор-Мед» (биопечать органов)
    > Wide 16:9 clinical sterile bioprinting surgical hall, matte white composite walls with brushed steel arm mounts, sealed transparent organ incubator tanks faintly lit pale amber, surgical overhead ring lamp switched low, cold quiet medical noir atmosphere, 35mm grain, no text
26. **`rts_underground_bypass.jpg`** — Подпольный кабинет Лидии Грей за прачечной
    > Wide 16:9 dim improvised microsurgery nook inside cramped lower deck room behind station laundry, portable sterilization box, coiled stainless tubing, hanging insulated foil curtain, warm desk clamp lamp beside cool steel instruments, realistic gritty textures, 35mm film grain, no text

### 6.2. Портрет Главы IV (`public/assets/books/right-to-sign/portraits/`, 3:4, `640×854`)
27. **`rts_lidia.jpg`** — Лидия Грей (29, подпольный микрохирург)
    > Vertical 3:4 35mm portrait of a 29-year-old underground bio-surgeon woman, dark hair tucked under utility band, tired steady focus, dark olive-grey scrub tunic with folded matte magnifying loupe resting on collar, dim amber desk light, dark room bokeh, face in upper third

*(Итого на Главы I–IV вместе с обложкой: **27 ассетов** — 1 обложка + 14 локаций + 12 портретов!)*

---

## 7. ПРИОРИТЕТ 5 — Глава V «Кратер Шеклтон» (уже написана! — **+4 ассета**)

### 7.1. Локации Главы V (`public/assets/books/right-to-sign/places/`, 16:9, `1280×720`)
28. **`rts_shackleton_rim.jpg`** — Гребень кратера Шеклтон на южном полюсе Луны
    > Wide 16:9 harsh lunar south pole landscape, low razor-sharp grazing sunlight across crater rim dust, permanent pitch-black abyss inside the crater shadow, reinforced regolith-covered dome cluster with communication dish, stark monochrome titanium tones, tiny Earth hanging high above horizon, 35mm film grain, zero neon, no text
29. **`rts_mass_driver.jpg`** — Электромагнитная катапульта Луны (4,2 км)
    > Wide 16:9 colossal 4 km electromagnetic launch rail stretching straight up a lunar ridge toward pitch-black sky, superconducting copper-titanium coils, dust-dusted service gantry, dim amber warning strobes along the track, epic hard sci-fi NASA scale, 35mm grain, no text
30. **`rts_shackleton_gallery.jpg`** — Подповерхностная лавовая галерея Луны
    > Wide 16:9 vast excavated lava-tube concourse on the Moon, raw dark basalt ceiling braced by sprayed lunar concrete ribs, narrow utilitarian residential doors, water ice transport pipes frosted white, muted zinc lighting, sparse distant worker silhouettes, 35mm film grain, no text

### 7.2. Портрет Главы V (`public/assets/books/right-to-sign/portraits/`, 3:4, `640×854`)
31. **`rts_oleg.jpg`** — Олег Савин (46, главный диспетчер катапульты «Шеклтона»)
    > Vertical 3:4 35mm portrait of a 46-year-old Russian lunar mass-driver dispatcher, broad weathered face, faint creases from low-gravity goggles, thick charcoal fleece utility vest, subtle dusty lunar steel bulkhead behind, cool directional light, face in upper third

*(Итого на Главы I–V вместе с обложкой: **31 ассет** — 1 обложка + 17 локаций + 13 портретов!)*

---

## 8. ПРИОРИТЕТ 6 — Глава VI «Пакет с Марса» (уже написана! — **+3 ассета**)

### 8.1. Локации Главы VI (`public/assets/books/right-to-sign/places/`, 16:9, `1280×720`)
32. **`rts_meridian_mars.jpg`** — Марс · форпост «Меридиан-4» (910 жителей, `0,38 g`)
    > Wide 16:9 realistic dusty ochre-slate Martian plain at late dusk, low modular hexagonal pressure habitats half-buried in regolith for radiation shielding, frost-rimmed solar farms, thin hazy horizon, sober NASA realism, muted desaturated grading, 35mm film grain, zero neon, no text
33. **`rts_quartz_vault.jpg`** — Кварцевый архив `2222-M4` под грунтом Марса
    > Wide 16:9 austere subterranean cold storage vault on Mars, insulated titanium rack shelves holding small etched fused-quartz storage discs under cold white pin lights, frosted cryogenic seals, absolute silence and symmetry, 35mm grain, no text

### 8.2. Портрет Главы VI (`public/assets/books/right-to-sign/portraits/`, 3:4, `640×854`)
34. **`rts_sofia.jpg`** — д-р София Морено (52, руководитель форпоста «Меридиан-4»)
    > Vertical 3:4 35mm portrait of a calm 52-year-old Hispanic planetary scientist woman, dark eyes with faint resilience lines, matte terracotta-trimmed grey lab overshirt, subtle red dust warmth reflecting softly off one cheek, dark habitat background, face in upper third

*(Итого на Главы I–VI вместе с обложкой: **34 ассета** — 1 обложка + 19 локаций + 14 портретов!)*

---

## 9. ПРИОРИТЕТ 7 — Глава VII «Шлюз Перекрыт» и мир Земли/L4 (уже написана! — **+6 ассетов**)

### 9.1. Локации Главы VII (`public/assets/books/right-to-sign/places/`, 16:9, `1280×720`)
35. **`rts_rotterdam_dam.jpg`** — Земля · Роттердамская дамба-II (упоминается делегатами и Ириной Коваль)
    > Wide 16:9 overcast stormy dusk photograph of a titanic twelve-meter stepped basalt-concrete seawall holding back dark churning North Sea waves, heavy steel floodgate towers, faint sodium mist lamps, bleak climate-adapted Earth realism, 35mm Kodak Vision3 film grain, zero neon, no text, no logos
36. **`rts_malacca_raft.jpg`** — Плавучий порт Малакка-09 (опреснительные баржи, причалы)
    > Wide 16:9 aerial fog-shrouded photograph of linked steel pontoon port platforms at grey dawn, towering automated cargo cranes, desalination stacks emitting pale steam, muted slate ocean, utilitarian maritime megastructure, 35mm film grain, zero neon, no text
37. **`rts_l4_drydock.jpg`** — Сухой док L4 «Наковальня» (вид из иллюминатора периметра)
    > Wide 16:9 deep-space truss shipyard framing the dark skeleton of an unfinished bulk freighter, distant tiny welding spark flashes, coiled aluminum rolls, small Moon in background, crisp vacuum lighting, authentic NASA The Expanse realism, 35mm film grain, zero neon, no text
38. **`rts_charter_hall.jpg`** — Зал Хартии (очная ставка, импичмент в 20:00 и финальное голосование)
    > Wide 16:9 monumental circular assembly chamber inside Zenith-0 rotating space station, tiered dark graphite seating sloping toward a single matte titanium podium, overhead circular skylight showing slow orbital stars and thin blue Earth edge, calm cold architectural light, solemn scale, subtle condensation lines, 35mm film grain, zero neon, no text

### 9.2. Портреты родителей (для сцены памяти в Главе VII и финала — `public/assets/books/right-to-sign/portraits/`, 3:4, `640×854`)
39. **`rts_anna.jpg`** — Анна Вернер (54, мать Макса, инженер-администратор Хартии)
    > Vertical 3:4 35mm portrait of a composed 54-year-old European woman engineer-administrator, silver-streaked dark hair tied low, sharp calm eyes, structured dark slate mandarin jacket, minimal brushed steel lapel pin with a single line across a circle, muted cold directional lighting, dark orbital corridor bokeh, face in upper third, zero neon, no text
40. **`rts_heinrich.jpg`** — Генрих Вернер (57, отец Макса, конституционный юрист Хартии)
    > Vertical 3:4 35mm portrait of a stern 57-year-old European constitutional jurist man, short grey beard, deep thoughtful expression, heavy matte graphite coat over dark turtleneck, face in upper third, austere windowless hall shadows, subtle Kodak Vision3 35mm film grain, zero neon, no text

*(Итого на Главы I–VII вместе с обложкой: **40 ассетов** — 1 обложка + 23 локации + 16 портретов!)*

---

## 10. ПРИОРИТЕТ 8 — Глава VIII «Коммит в Прод»: все 8 финалов `000..111` (**+8 ассетов**)

*(Все 8 файлов кладутся в `public/assets/books/right-to-sign/places/`, формат **16:9**, **`1280×720`**.)*

41. **`rts_end_000.jpg`** — Вектор `000` · Тихий SLA
    > Wide 16:9 pristine lifeless orbital atrium at night, perfectly symmetrical empty matte titanium corridors, soft muted sodium-amber floor strips reflecting on dark stone, distant lit Earth cloudscape locked behind thick armored glass, sterile calm order, 35mm film grain, zero neon, no text
42. **`rts_end_001.jpg`** — Вектор `001` · Орбитальная Олигархия
    > Wide 16:9 wide orbital shot looking down past gleaming private docking rings toward a dim cloud-covered Earth shadowed in dusk, sleek lunar cargo barges departing upward toward the bright Moon, stark contrast between orbit wealth and dim Earth, NASA realism, 35mm grain, zero neon, no text
43. **`rts_end_010.jpg`** — Вектор `010` · Прозрачный Монолит
    > Wide 16:9 towering dark basalt and glass server monolith plaza overlooking the curved orbital ring interior, clean shafts of stark white skylight revealing internal copper cables and liquid cooling ducts open to public view, sober architectural realism, 35mm film grain, zero neon, no text
44. **`rts_end_011.jpg`** — Вектор `011` · Открытый Космос
    > Wide 16:9 expansive view from a rugged lunar south-pole ridge watching dozens of freight capsules lifting gently along illuminated electromagnetic mass-driver rails into crisp dark space while Earth hangs half-lit above, epic hard sci-fi scale, 35mm film grain, zero neon, no text
45. **`rts_end_100.jpg`** — Вектор `100` · Жёсткий Мандат
    > Wide 16:9 heavy armored titanium blast doors closing symmetrically across a grand orbital corridor, austere single amber emergency beacon casting a sharp diagonal shadow across brushed steel floor, quiet oppressive discipline, 35mm film grain, zero neon, no text
46. **`rts_end_101.jpg`** — Вектор `101` · Республика Вакуума
    > Wide 16:9 rugged utilitarian lunar south-pole colony expanding along illuminated crater ridge terraces, industrial pressurized domes welded together beneath stark grazing sunlight and deep pitch-black shadow, hardworking grounded realism, 35mm film grain, zero neon, no text
47. **`rts_end_110.jpg`** — Вектор `110` · Хард-Форк Хартии
    > Wide 16:9 morning sunlight flooding through tall curved viewport shutters into Zenith-0 circular Charter Hall, fresh raw titanium floor plates laid beside old scratched ones, warm balanced zinc and amber daylight, quiet new beginning, 35mm film grain, zero neon, no text
48. **`rts_end_111.jpg`** — Вектор `111` · За Пределом Пинга
    > Wide 16:9 quiet wide shot standing inside an unpressurized Martian observation bay looking across Meridian-4's low regolith-covered domes glowing softly at dawn while a tiny pale blue pinpoint Earth shines high in the dusty twilight sky, serene monumental realism, 35mm film grain, zero neon, no text

> **ИТОГО ПОЛНАЯ КОЛЛЕКЦИЯ «ПРАВО ПОДПИСИ»: `48 / 48` ассетов** (`1` обложка + `23` локации + `8` финалов + `16` портретов — все промты встроены целиком прямо в этот файл!).

---

## 11. Полная инструкция после скачивания файлов (для ИИ-агента на ноутбуке)

> **ВАЖНО:** Не делать `git commit` и `git push`! Просто аккуратно разложить все 48 файлов, проверить глазами по чек-листу из раздела 2, прописать ссылки, прогнать проверки и выдать отчёт.

### Шаг 1. Подготовка и сжатие через `ffmpeg`
Создать папки (если не существуют):
```powershell
New-Item -ItemType Directory -Force "D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\shared" | Out-Null
New-Item -ItemType Directory -Force "D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\right-to-sign\places" | Out-Null
New-Item -ItemType Directory -Force "D:\Рабочий стол\Проекты\Infernos\Ashes-of-Inferno\public\assets\books\right-to-sign\portraits" | Out-Null
```
Сжать каждую картинку **без запекания блюра/рамок/виньеток**:
```powershell
# Обложка (1 шт., 16:9, 1280×720)
ffmpeg -y -i "<исходник>" -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -q:v 4 "public/assets/shared/cover_right_to_sign.jpg"

# Локации и финалы (31 шт., 16:9, 1280×720)
ffmpeg -y -i "<исходник>" -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" -q:v 4 "public/assets/books/right-to-sign/places/<key>.jpg"

# Портреты (16 шт., 3:4, 640×854)
ffmpeg -y -i "<исходник>" -vf "scale=640:854:force_original_aspect_ratio=increase,crop=640:854" -q:v 4 "public/assets/books/right-to-sign/portraits/<key>.jpg"
```

### Шаг 2. Итоговая сверка количества файлов на диске
- `public/assets/shared/cover_right_to_sign.jpg` — **1 файл** (`1280×720`)
- `public/assets/books/right-to-sign/places/` — **31 файл** (`1280×720`): 23 локации + 8 финалов `rts_end_000..rts_end_111`
- `public/assets/books/right-to-sign/portraits/` — **16 файлов** (`640×854`)
- **Всего: 48 файлов**

### Шаг 3. Регистрация в `public/assets/manifest.json`
Добавить **только после того, как все файлы физически лежат на диске** (тест `tests/engine.test.mjs` проверяет существование каждого пути!).

В секцию `"places"` добавить:
```json
    "cover_right_to_sign": "./assets/shared/cover_right_to_sign.jpg",
    "rts_zenit_exterior": "./assets/books/right-to-sign/places/rts_zenit_exterior.jpg",
    "rts_ring_a_atrium": "./assets/books/right-to-sign/places/rts_ring_a_atrium.jpg",
    "rts_boardroom_sla": "./assets/books/right-to-sign/places/rts_boardroom_sla.jpg",
    "rts_airlock_b04": "./assets/books/right-to-sign/places/rts_airlock_b04.jpg",
    "rts_zero_g_hub": "./assets/books/right-to-sign/places/rts_zero_g_hub.jpg",
    "rts_radiator_wing": "./assets/books/right-to-sign/places/rts_radiator_wing.jpg",
    "rts_chevron_workshop": "./assets/books/right-to-sign/places/rts_chevron_workshop.jpg",
    "rts_null_bunker": "./assets/books/right-to-sign/places/rts_null_bunker.jpg",
    "rts_quorum_stack": "./assets/books/right-to-sign/places/rts_quorum_stack.jpg",
    "rts_atacama_relay": "./assets/books/right-to-sign/places/rts_atacama_relay.jpg",
    "rts_ring_b_corridor": "./assets/books/right-to-sign/places/rts_ring_b_corridor.jpg",
    "rts_vector_clinic": "./assets/books/right-to-sign/places/rts_vector_clinic.jpg",
    "rts_underground_bypass": "./assets/books/right-to-sign/places/rts_underground_bypass.jpg",
    "rts_shackleton_rim": "./assets/books/right-to-sign/places/rts_shackleton_rim.jpg",
    "rts_mass_driver": "./assets/books/right-to-sign/places/rts_mass_driver.jpg",
    "rts_shackleton_gallery": "./assets/books/right-to-sign/places/rts_shackleton_gallery.jpg",
    "rts_meridian_mars": "./assets/books/right-to-sign/places/rts_meridian_mars.jpg",
    "rts_quartz_vault": "./assets/books/right-to-sign/places/rts_quartz_vault.jpg",
    "rts_rotterdam_dam": "./assets/books/right-to-sign/places/rts_rotterdam_dam.jpg",
    "rts_malacca_raft": "./assets/books/right-to-sign/places/rts_malacca_raft.jpg",
    "rts_l4_drydock": "./assets/books/right-to-sign/places/rts_l4_drydock.jpg",
    "rts_orbdozor_tug": "./assets/books/right-to-sign/places/rts_orbdozor_tug.jpg",
    "rts_charter_hall": "./assets/books/right-to-sign/places/rts_charter_hall.jpg",
    "rts_end_000": "./assets/books/right-to-sign/places/rts_end_000.jpg",
    "rts_end_001": "./assets/books/right-to-sign/places/rts_end_001.jpg",
    "rts_end_010": "./assets/books/right-to-sign/places/rts_end_010.jpg",
    "rts_end_011": "./assets/books/right-to-sign/places/rts_end_011.jpg",
    "rts_end_100": "./assets/books/right-to-sign/places/rts_end_100.jpg",
    "rts_end_101": "./assets/books/right-to-sign/places/rts_end_101.jpg",
    "rts_end_110": "./assets/books/right-to-sign/places/rts_end_110.jpg",
    "rts_end_111": "./assets/books/right-to-sign/places/rts_end_111.jpg"
```

В секцию `"portraits"` добавить:
```json
    "rts_max": { "src": "./assets/books/right-to-sign/portraits/rts_max.jpg", "name": "Макс Вернер", "role": "И.о. куратора Хартии" },
    "rts_anna": { "src": "./assets/books/right-to-sign/portraits/rts_anna.jpg", "name": "Анна Вернер", "role": "Инженер-администратор Хартии" },
    "rts_heinrich": { "src": "./assets/books/right-to-sign/portraits/rts_heinrich.jpg", "name": "Генрих Вернер", "role": "Конституционный юрист" },
    "rts_elena": { "src": "./assets/books/right-to-sign/portraits/rts_elena.jpg", "name": "Елена Сторм", "role": "Старший секретарь Президиума" },
    "rts_david": { "src": "./assets/books/right-to-sign/portraits/rts_david.jpg", "name": "Давид Коэн", "role": "Главный инженер радиаторов · «Шеврон-0»" },
    "rts_oleg": { "src": "./assets/books/right-to-sign/portraits/rts_oleg.jpg", "name": "Олег Савин", "role": "Главный диспетчер катапульты · «Шеклтон»" },
    "rts_sofia": { "src": "./assets/books/right-to-sign/portraits/rts_sofia.jpg", "name": "д-р София Морено", "role": "Руководитель форпоста «Меридиан-4»" },
    "rts_laurens": { "src": "./assets/books/right-to-sign/portraits/rts_laurens.jpg", "name": "Виктор Лауренс", "role": "CEO «Гелиос-Грид»" },
    "rts_naoko": { "src": "./assets/books/right-to-sign/portraits/rts_naoko.jpg", "name": "Наоко Танака", "role": "CEO «АкваСинтез»" },
    "rts_klein": { "src": "./assets/books/right-to-sign/portraits/rts_klein.jpg", "name": "д-р Маркус Кляйн", "role": "CEO «Вектор-Мед»" },
    "rts_chen": { "src": "./assets/books/right-to-sign/portraits/rts_chen.jpg", "name": "Саймон Чен", "role": "CEO «Кворум-Нет»" },
    "rts_irina": { "src": "./assets/books/right-to-sign/portraits/rts_irina.jpg", "name": "Ирина Коваль", "role": "CEO «Перигей» · Луна" },
    "rts_blanche": { "src": "./assets/books/right-to-sign/portraits/rts_blanche.jpg", "name": "Артур Бланш", "role": "Корпоративный юрист-лоббист" },
    "rts_lidia": { "src": "./assets/books/right-to-sign/portraits/rts_lidia.jpg", "name": "Лидия Грей", "role": "Независимый биохирург Кольца B" },
    "rts_timur": { "src": "./assets/books/right-to-sign/portraits/rts_timur.jpg", "name": "Тимур Асадов", "role": "Бывший аналитик «Комплаенса» · «Нулевой»" },
    "rts_nora": { "src": "./assets/books/right-to-sign/portraits/rts_nora.jpg", "name": "Нора Хаген", "role": "Капитан буксирного звена «ОрбДозор»" }
```

### Шаг 4. Привязка в коде и `.ink`-файлах (Глав I–VIII)
1. В `src/data/books/catalog.ts` и `src/data/books/rightToSign.ts` обновить обложку (`coverBgKey` / `menuHeroKey`) на `"cover_right_to_sign"`, а `bgKey` глав I–VIII на: `rts_ring_a_atrium`, `rts_zero_g_hub`, `rts_quorum_stack`, `rts_ring_b_corridor`, `rts_shackleton_rim`, `rts_meridian_mars`, `rts_radiator_wing`, `rts_charter_hall`.
2. В `.ink`-файлах `story/books/right-to-sign/chapters/ch01/`..`ch08/` заменить временный `# bg: library_hero` на точные ключи `rts_*` по смыслу каждой сцены (а в `end_000..end_111` — на `rts_end_000..rts_end_111`).
3. В диалоговых узлах (`# format: dialogue`) добавить `# portrait: rts_*` строго по `# speaker:` (например, `Елена Сторм` → `rts_elena`, `Давид Коэн` → `rts_david`, `Нора Хаген` → `rts_nora`, `Лидия Грей` → `rts_lidia`, `Тимур Асадов` → `rts_timur`, `Олег Савин` → `rts_oleg`, `Ирина Коваль` → `rts_irina`, `София Морено` → `rts_sofia`, `Виктор Лауренс` → `rts_laurens`, `Наоко Танака` → `rts_naoko`, `Маркус Кляйн` → `rts_klein`, `Саймон Чен` → `rts_chen`, `Артур Бланш` → `rts_blanche`).
   > Для второстепенных спикеров без собственного портрета (например, `Судья Варгас`, `Хендрик ван Дейк`) **не ставить** чужой `# portrait:` — оставить без тега!

### Шаг 5. Проверка (ничего не коммитить!)
```powershell
npm run test:engine
npm run test:audit
npx tsc -b; npx vite build
npm run test:e2e:rts
```
Ожидаемый результат: `45/45` unit-тестов, `5/5` аудит-скриптов (`0 errors, 0 warnings`), чистая сборка `vite build`, `0` ошибок консоли и `0` упавших запросов в `e2e:rts`.
В отчёте перечислить: какие файлы перегенерировались (если были браки), сколько файлов в каждой из 3 папок, итог всех 4 команд проверок и подтверждение, что коммит не делался.
