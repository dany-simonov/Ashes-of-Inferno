# Очередь генерации артов — Книга IV «Межа Нави» (30 недостающих изображений)

> **Почему создана эта очередь:** дневной лимит Cloudflare Workers AI (`10,000 neurons/day`) исчерпался после генерации **10 идеальных артов Главы I** (`cover_mezh_navi.jpg`, 5 локаций и 4 портрета + 4 перегенерации исторических неточностей). Сброс лимита — ежедневно в `00:00 UTC` / `03:00 МСК`.
>
> **Уже готово и подключено в `public/assets/manifest.json` (10/40):**
> - Обложка: `public/assets/shared/cover_mezh_navi.jpg`
> - Локации Главы I (`1280×720`): `nav_village.jpg`, `nav_izba_hearth.jpg`, `nav_ovyn.jpg`, `nav_bathhouse.jpg`, `nav_boundary_stone.jpg`
> - Портреты Главы I (`640×854`): `nav_dobrynya.jpg`, `nav_yaromir.jpg`, `nav_slav.jpg`, `nav_milada.jpg`

---

## Общие правила стиля для ВСЕХ 30 артов (строго!)

- **Эпоха:** поздний X век, лесная Русь до Крещения (словене, кривичи, меря — ок. 970–980 гг.).
- **Плёночный визуальный язык:** `heavy matte 35mm analog film photograph`, пасмурный северный свет, сырой мох, тёмный сруб, старая береста, рябина/марена, низкая насыщенность, глубокие тени, реализм уровня этнографической реконструкции.
- **Строгие запреты в каждом промте:**
  - NO vikings, NO horned helmets, NO Norse runes, NO fantasy glow, NO neon magic, NO cartoon/lubok/fairytale Disney style.
  - NO modern clothing (no lapels, no jacket buttons, no apron pockets with rivets, no modern zippers).
  - NO chimneys on black bathhouses, NO tire/car tracks in mud, NO text, NO signatures, NO watermarks.
- **Оптимизация после генерации:**
  - Локации (`places`, **16:9**, целевой размер `1280×720`): `ffmpeg -y -i raw.jpg -vf "scale=1280:-2" -q:v 4 out.jpg`
  - Портреты (`portraits`, **3:4**, целевой размер `640×854`): `ffmpeg -y -i raw.jpg -vf "scale=640:-2" -q:v 4 out.jpg`
- **Целевые папки:**
  - Локации: `public/assets/books/mezh-navi/places/`
  - Портреты: `public/assets/books/mezh-navi/portraits/`

---

## Глава II — «Тропа Лешего» (5 артов)

### 1. `nav_deep_forest.jpg` — Тёмная пуща (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_deep_forest.jpg`
- **Где подключить:** `ch02/01_forest_entry.ink`, `ch02/02_blud_and_hub.ink`, `ch02/05_kikimora_hollow.ink`
- **Prompt:**
```text
Dense primeval late 10th-century Old Rus northern spruce and old birch forest in cold wet autumn fog, heavy matte 35mm analog film photograph. Twisted mossy roots, fallen decaying timber trunks, narrow untouched muddy footpath disappearing into thick gray mist between towering dark evergreens, dull crimson rowan berries clinging to one bare twig, fallen wet birch leaves. Zero sunlight, muted mossy olive-green, charcoal, and birchbark palette. NO road, NO tire tracks, NO people, NO fantasy glow, NO text, NO watermarks.
```

### 2. `nav_swamp.jpg` — Чёрная гать Болотника (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_swamp.jpg`
- **Где подключить:** `ch02/04_swamp_bolotnik.ink`
- **Prompt:**
```text
Desolate dark northern autumn peat bog and swamp in late 10th-century Rus wilderness, heavy matte 35mm analog film photograph. Half-submerged rotting wooden log corduroy causeway (gaty) leading out into still black tea-colored water, pale dead reeds, wet olive-brown sphagnum moss, gnarled stunted dark alder trees rising out of dense low gray mist. An old carved wooden walking staff stuck upright half-sunk in muddy edge. Somber earthen analog color grade, NO people, NO monsters, NO neon mist, NO text.
```

### 3. `nav_leshy_clearing.jpg` — Поляна Лешего (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_leshy_clearing.jpg`
- **Где подключить:** `ch02/07_leshy_clearing.ink`
- **Prompt:**
```text
Uncanny quiet circular mossy clearing deep inside an ancient Russian spruce forest in late autumn overcast fog, heavy matte 35mm analog film photograph. A crooked lightning-split silver birch tree at the center hung with a few faded weathered strips of dull red and gray linen cloth and dried rowan twigs, a low flat mossy gray stone altar slab dusted with damp coarse salt and a single crust of dark rye bread. Dense circular wall of dark pines surrounding the glade. Authentic Slavic folklore mood, NO fantasy crystals, NO glowing runes, NO people, NO text.
```

### 4. `nav_vedana.jpg` — Знахарка Ведана (`3:4`, `640×854`)
- **Куда положить:** `public/assets/books/mezh-navi/portraits/nav_vedana.jpg`
- **Где подключить:** `ch02/03_vedana_hut.ink` (`# portrait: nav_vedana`)
- **Prompt:**
```text
Documentary 35mm analog film portrait of a late 10th-century Old Rus woodland herbalist woman named Vedana, late forties, sharp calm weathered Slavic face, dark braids streaked with silver tucked beneath a worn dull-ochre woven linen headcloth. Wearing a collarless coarse dark brown wool medieval tunic with understated faded madder-red geometric woven trim around the slit neckline, braided hemp belt holding small bundles of dried wormwood and roots. NO modern makeup, NO buttons, NO lapels. Blurred dark misty birch and moss woodland behind. Authentic museum-grade Old Rus reconstruction, NOT a fairytale witch, no text.
```

### 5. `nav_leshy.jpg` — Хозяин Пущи / Леший (`3:4`, `640×854`)
- **Куда положить:** `public/assets/books/mezh-navi/portraits/nav_leshy.jpg`
- **Где подключить:** `ch02/07_leshy_clearing.ink` (`# portrait: nav_leshy`)
- **Prompt:**
```text
Subtle uncanny documentary 35mm analog film portrait of a Slavic folklore spirit Leshy appearing as a tall gaunt quiet forest hunter standing in deep autumn spruce mist. Worn lichen-gray homespun wool cloak draped inside-out with rough inner seams showing, tangled dark gray beard dusted with pine needles and dry moss, deep shadowed calm eyes almost too wide and still, weathered bark-like skin texture. NO horns, NO antlers, NO glowing eyes, NO fantasy armor, NO cartoon monster features. Grounded dark Eastern European folk horror realism, no text.
```

---

## Глава III — «Посад и Новая Вера» (6 артов)

### 6. `nav_posad.jpg` — Городище Словенск (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_posad.jpg`
- **Где подключить:** `ch03/01_posad_entry.ink`, `ch03/05_ratibor_barracks.ink`
- **Prompt:**
```text
Late 10th-century Old Rus fortified wooden trading settlement posad on a muddy riverbank hill in wet overcast autumn, heavy matte 35mm analog film photograph. Weathered pointed-log palisade wall with low timber watch gate, dark smoking log gridnitsa hall and clustered huts with plank roofs, muddy carts with barrels of tar and hemp sacks, a newly built small pale-timber wooden chapel with a simple wooden cross visible on the rise above older dark roofs. Somber muted gray-olive and dark timber palette, NO stone medieval castle, NO bright colors, NO modern roads, NO text.
```

### 7. `nav_veles_shrine.jpg` — Капище Велеса у реки (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_veles_shrine.jpg`
- **Где подключить:** `ch03/03_veles_shrine.ink`
- **Prompt:**
```text
Isolated late 10th-century Old Rus pagan shrine by a foggy river bend overgrown with dead autumn nettles and willow brush, heavy matte 35mm analog film photograph. A weathered dark oak sacred post subtly carved with stylized geometric Slavic marks and aged ram-horn curves, damp wood ash and a cold black iron cauldron at its base dusted with scattered salt and faded cloth ribbons tied to bare branches. Cold overcast river mist behind. Quiet somber archaeological realism, NO golden idols, NO vikings, NO Norse runes, NO fantasy glow, NO text.
```

### 8. `nav_monk_cell.jpg` — Келья монаха Иоанна (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_monk_cell.jpg`
- **Где подключить:** `ch03/04_ioann_cell.ink`
- **Prompt:**
```text
Austere interior of a small late 10th-century pale-timber Orthodox missionary monk's cell in northern Rus, heavy matte 35mm analog film photograph, dim natural window light and one beeswax candle. Plain hewn wooden table holding an open weathered parchment codex with subtle vermilion red Slavic initials, a clay inkpot and goose quill, a small plain carved dark wooden cross on the raw pine wall, rough wool blanket on a wooden bench, faint incense haze. Quiet historically accurate atmosphere, NO ornate golden cathedral decor, NO modern text.
```

### 9. `nav_vsevolod.jpg` — Тиун Всеволод (`3:4`, `640×854`)
- **Куда положить:** `public/assets/books/mezh-navi/portraits/nav_vsevolod.jpg`
- **Где подключить:** `ch03/02_vsevolod_court.ink` (`# portrait: nav_vsevolod`)
- **Prompt:**
```text
Documentary 35mm analog film portrait of a late 10th-century Old Rus princely steward tiun named Vsevolod, stocky Slavic man in his mid-forties, stern calculating tired eyes, short trimmed dark mustache and close-cropped beard. Wearing a heavy dark slate-blue coarse wool medieval kaftan fastened across the throat with a modest tarnished bronze clasp over a linen tunic, standing inside a dim smoky timber hall with wax writing tablets softly blurred behind. Authentic historical Slavic reconstruction, NO modern collar, NO shiny gold crown, NO text.
```

### 10. `nav_ratibor.jpg` — Десятник Ратибор (`3:4`, `640×854`)
- **Куда положить:** `public/assets/books/mezh-navi/portraits/nav_ratibor.jpg`
- **Где подключить:** `ch03/05_ratibor_barracks.ink` (`# portrait: nav_ratibor`)
- **Prompt:**
```text
Documentary 35mm analog film portrait of a battle-worn late 10th-century Old Rus squad commander druzhinnik named Ratibor, early forties, broad Slavic face with an old healed scar running from temple to jaw, short dark beard, honest exhausted gaze. Wearing a weathered dark wool quilted tunic beneath dull oiled iron lamellar chest scales strapped with plain leather, coarse wool cloak pinned with an iron ring brooch. Standing outdoors beside damp timber palisade gate in gray autumn mist. NOT a viking, NO horned helmet, NO glossy fantasy plate armor, no text.
```

### 11. `nav_ioann.jpg` — Греческий монах Иоанн (`3:4`, `640×854`)
- **Куда положить:** `public/assets/books/mezh-navi/portraits/nav_ioann.jpg`
- **Где подключить:** `ch03/04_ioann_cell.ink` (`# portrait: nav_ioann`)
- **Prompt:**
```text
Documentary 35mm analog film portrait of a gaunt late 10th-century Byzantine/Kyivan missionary monk named Ioann, late thirties, olive-pale weathered skin, dark thoughtful sorrowful eyes, trimmed dark beard, slight fasting hollows in cheeks. Wearing a plain heavy unbleached-black coarse wool monastic robe (ryasa) with simple rope belt and a small modest dark wooden pectoral cross hanging against his chest. Dim raw pine timber cell interior softly lit by one beeswax candle behind. Dignified realistic portrait, NO caricature, NO golden halo, no text.
```

---

## Глава IV — «Омут Водяного» (4 арта)

### 12. `nav_mill_pond.jpg` — Мельничная запруда (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_mill_pond.jpg`
- **Где подключить:** `ch04/01_pond_entry.ink`, `ch04/02_mill_house.ink`, `ch04/05_vodyanoy_and_summary.ink`
- **Prompt:**
```text
Abandoned weathered late 10th-century Old Rus wooden watermill beside a still black autumn millpond, heavy matte 35mm analog film photograph. Massive moss-covered dark oak waterwheel frozen mid-turn with hanging gray river algae and thin early ice along the planks, dark wet timber sluice gates, boarded-up hut window, dense cold fog hanging low over dead brown reeds. Muted charcoal, mossy green, and dark iron water tones, NO people, NO bright light, NO text.
```

### 13. `nav_water_edge.jpg` — Камышовый берег (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_water_edge.jpg`
- **Где подключить:** `ch04/03_reeds_mlada.ink`, `ch04/04_dam_proof.ink`
- **Prompt:**
```text
Bleak muddy riverbank edge covered in bent dead brown reeds and thin glass-like autumn shore ice, late 10th-century Slavic wilderness, heavy matte 35mm analog film photograph. A small rotting dugout wooden boat pulled halfway onto dark clay, a dull frayed crimson wool thread tangled in wet sedge, shattered shard of dark clay pot beside murky black water reflecting bare gray alder branches and dense mist. Quiet haunting folklore realism, NO people, NO text.
```

### 14. `nav_mlada.jpg` — Утопленница Млада (`3:4`, `640×854`)
- **Куда положить:** `public/assets/books/mezh-navi/portraits/nav_mlada.jpg`
- **Где подключить:** `ch04/03_reeds_mlada.ink` (`# portrait: nav_mlada`)
- **Prompt:**
```text
Subtle haunting documentary 35mm analog film portrait of a young Slavic drowned maiden spirit named Mlada, seventeen years old, pale cool skin with damp dark hair clinging lightly to her shoulders, quiet sorrowful tired dark eyes, calm dignified expression (NOT gory, NOT horror zombie). Wearing a soaked faded unbleached homespun linen shift tunic with modest geometric hem, a dull tarnished bronze antique hair comb tucked at her collar. Blurred dark cold reeds and foggy black millpond behind. Poetic somber Eastern European folklore photography, no text.
```

### 15. `nav_vodyanoy.jpg` — Хозяин омута / Водяной (`3:4`, `640×854`)
- **Куда положить:** `public/assets/books/mezh-navi/portraits/nav_vodyanoy.jpg`
- **Где подключить:** `ch04/05_vodyanoy_and_summary.ink` (`# portrait: nav_vodyanoy`)
- **Prompt:**
```text
Grounded dark folklore 35mm analog film portrait of a Slavic river spirit Vodyanoy emerging chest-deep from black foggy millpond water at dusk. Broad heavy stooped silhouette resembling an ancient river-worn elder draped in dark wet moss, duckweed, and river silt, heavy weathered face with long drooping gray-green damp mustache and calm ancient heavy-lidded eyes. NO cartoon frog face, NO green neon skin, NO glowing trident, NO Disney style. Quiet eerie realistic river atmosphere, no text.
```

---

## Глава V — «Изба на Меже» (4 арта)

### 16. `nav_yaga_hut.jpg` — Изба на Меже (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_yaga_hut.jpg`
- **Где подключить:** `ch05/01_yaga_threshold.ink`, `ch05/05_flashback_and_summary.ink`
- **Prompt:**
```text
Low primitive ancient Slavic wooden log hut standing on a frost-whitened desolate glade at the edge of a dead black forest, heavy matte 35mm analog film photograph. The hut is subtly elevated on two massive twisted charred dark oak stumps/roots shaped eerily like gigantic bird claws (grounded realistic folk interpretation, NOT cartoonish giant chicken legs). Weathered wattle fence lined with a few rain-bleached horse and deer skulls, zero glowing windows, thick silver-gray hoarfrost on dead grass, cold ominous fog. Somber authentic dark folklore realism, no text.
```

### 17. `nav_spinning_room.jpg` — Стан Мокоши внутри избы (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_spinning_room.jpg`
- **Где подключить:** `ch05/02_hut_hub.ink`, `ch05/04_loom_and_box.ink`
- **Prompt:**
```text
Shadowy ancient Slavic log hut interior centered on a massive dark weathered wooden handloom intertwined subtly with dried twisted roots, heavy matte 35mm analog film photograph, dim hearth ember chiaroscuro. Hundreds of rough spun linen, dull gray wool, dark charcoal, and deep madder-red threads stretched taut on the loom, one single worn crimson thread snapped cleanly in two. A small tarnished copper spindle and carved wooden birchbark box resting beside a dark bench. Quiet mythic weight without fantasy sparkles, NO text.
```

### 18. `nav_yaga.jpg` — Привратница Баба-Яга (`3:4`, `640×854`)
- **Куда положить:** `public/assets/books/mezh-navi/portraits/nav_yaga.jpg`
- **Где подключить:** `ch05/01_yaga_threshold.ink`, `ch05/05_flashback_and_summary.ink` (`# portrait: nav_yaga`)
- **Prompt:**
```text
Dignified austere documentary 35mm analog film portrait of Baba Yaga reimagined as an ancient grounded Slavic border gatekeeper woman in her late seventies, short wiry straight posture, skin textured like dark weathered oak bark, razor-sharp sober knowing eyes. Wearing a heavy coarse black linen headcloth wrapped tightly over gray hair, dark soot-stained medieval wool shawl fastened with a plain iron pin over homespun tunic. Blurred smoky dim log hut threshold behind with pale frost mist. NO grotesque green nose, NO cartoon wart, NO broomstick, realistic folk drama portrait, no text.
```

### 19. `nav_likho.jpg` — Лихо Одноглазое (`3:4`, `640×854`)
- **Куда положить:** `public/assets/books/mezh-navi/portraits/nav_likho.jpg`
- **Где подключить:** `ch05/03_likho_and_loom.ink` (`# portrait: nav_likho`)
- **Prompt:**
```text
Subtle disturbing 35mm analog film portrait of the Slavic folklore spirit Likho Odnoglazoye crouching in the shadowed dark corner of a smoky log hut vestibule. Extremely gaunt tall frail elderly woman wrapped in frayed gray unbleached ragged linen cloth, face heavily shadowed so her single pale milky clouded eye positioned starkly at the center of her weathered face catches faint cold doorway light. Realistic gritty psychological folk horror (NOT CGI monster, NOT gory, NOT bright glow), desaturated soot and ash tones, no text.
```

---

## Глава VI — «Дуб и Калинов мост» (3 арта)

### 20. `nav_perun_oak.jpg` — Дуб Перуна (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_perun_oak.jpg`
- **Где подключить:** `ch06/01_oak_council.ink`, `ch06/02_perun_and_bite4.ink`
- **Prompt:**
```text
Colossal ancient lightning-split black oak tree standing alone atop a windswept barren hill overlooking a misty valley, late 10th-century Rus, heavy matte 35mm analog film photograph. Early thin white snow dusted with dark wood ash around gnarled roots, dramatic low brooding overcast crimson-gray dusk horizon splitting slightly behind the dead twisted canopy, bare iron-dark branches. Epic somber atmosphere, NO glowing lightning magic bolts, NO people, NO text.
```

### 21. `nav_kalinov_bridge.jpg` — Калинов мост (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_kalinov_bridge.jpg`
- **Где подключить:** `ch06/03_kalinov_bridge.ink`
- **Prompt:**
```text
Narrow primitive charred footbridge made of three lashed dark guelder-rose (kalina) logs spanning a steaming black rocky river gorge at winter dusk, heavy matte 35mm analog film photograph. Frost rime clinging to the edges of dark burned timber, low sulfur-gray and faint ember-red steam rising from dark churning water below, sparse bare red rowan/viburnum berries on a crooked branch by the bank. Grounded mythic realism (NO marble fantasy arch, NO dragons), deep moody charcoal and dull crimson palette, no text.
```

### 22. `nav_smorodina_river.jpg` — Река Смородина (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_smorodina_river.jpg`
- **Где подключить:** `ch06/03_kalinov_bridge.ink` (осмотр берега / схождение)
- **Prompt:**
```text
Dark turbulent rocky river gorge steaming with thick cold mist and faint glowing dull orange-amber embers drifting subtly through windblown ash above black water, late autumn transitioning to deep winter, heavy matte 35mm analog film photograph. Black wet boulders, frost-covered dried grass, charred shoreline stumps, low bruised gray-crimson dusk sky. Authentic somber Slavic myth landscape, NO CGI lava river, NO people, NO text.
```

---

## Глава VII — «Зимний Слом» и 7 финалов (8 артов)

### 23. `nav_kurgans_winter.jpg` — Зимние курганы Предков (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_kurgans_winter.jpg`
- **Где подключить:** `ch07/01_yaromir_fire.ink`
- **Prompt:**
```text
Quiet field of seven ancient snow-covered earthen Slavic burial mounds (kurgans) beneath a still pale gray-blue winter dawn sky, heavy matte 35mm analog film photograph. A single modest birchwood solstice campfire burning quietly with thin white smoke in the clean untrampled snow between the mounds, dark silhouette of distant spruce forest far beyond. Deep peaceful solemn winter beauty, desaturated snow, charcoal, and warm ember tones, NO people, NO fantasy glow, NO text.
```

### 24. `nav_end_border.jpg` — Финал I «Тихая Межа» (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_end_border.jpg`
- **Где подключить:** `ch07/02_endings_part1.ink` (`nav_end_border_3`)
- **Prompt:**
```text
Snow-dusted ancient mossy granite boundary stone at calm pale winter sunrise, heavy matte 35mm analog film photograph. Two simple dark rye bread crusts resting symmetrically on opposite sides of the stone—one facing the silent dark spruce woods, one facing faint distant woodsmoke rising from a quiet village roof. Clean straight line drawn across fresh frost between them. Serene somber Slavic equilibrium, no people, no text.
```

### 25. `nav_end_forest.jpg` — Финал II «Зов Пущи» (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_end_forest.jpg`
- **Где подключить:** `ch07/02_endings_part1.ink` (`nav_end_forest_3`)
- **Prompt:**
```text
Deep winter northern spruce wilderness at pale silver dawn, heavy matte 35mm analog film photograph. A solitary set of boot footprints leading cleanly into untouched snow between towering snow-laden evergreen trunks and vanishing quietly into soft fog, a single green-tipped crooked birch twig resting beside a stump. Quiet contemplative Nordic-Slavic forest mood, no people, no text.
```

### 26. `nav_end_cross.jpg` — Финал III «Серебро и Крест» (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_end_cross.jpg`
- **Где подключить:** `ch07/02_endings_part1.ink` (`nav_end_cross_3`)
- **Prompt:**
```text
Quiet early 11th-century northern Rus village hillside in pale winter mist, heavy matte 35mm analog film photograph. A modest newly built small pale-timber wooden chapel with a simple wooden cross rising peacefully over older weathered dark-log turf-roofed izba huts with steady white chimney smoke, quiet snow-covered lane, dark spruce forest standing silently at the horizon. Bittersweet grounded historical transition mood, no gilded domes, no text.
```

### 27. `nav_end_oak.jpg` — Финал IV «Дубовая Клятва» (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_end_oak.jpg`
- **Где подключить:** `ch07/02_endings_part1.ink` (`nav_end_oak_3`)
- **Prompt:**
```text
Snow-covered ridge with a towering ancient scorched black oak tree standing undefeated under dramatic brooding steel-gray storm clouds, heavy matte 35mm analog film photograph. Weathered dark wooden spear shafts planted upright in the deep frozen snow around its roots, dull crimson wool ribbons whipping slightly in biting wind. Fierce stoic ancient pagan atmosphere, no glowing lightning, no people, no text.
```

### 28. `nav_end_veles.jpg` — Финал V «Чёрный Хлеб» (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_end_veles.jpg`
- **Где подключить:** `ch07/03_endings_part2.ink` (`nav_end_veles_3`)
- **Prompt:**
```text
Quiet wooden rustic table beside a frosted narrow log hut window overlooking snowy fields at pale winter dawn, heavy matte 35mm analog film photograph. A single dark coarse loaf of black rye bread broken cleanly in half beside scattered grain, coarse salt, and a tarnished wolf fang amulet on raw unbleached linen. Solemn quiet sacrifice mood, muted sepia-moss and cold snow tones, no people, no text.
```

### 29. `nav_end_bridge.jpg` — Финал VI «Калинов Мост» (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_end_bridge.jpg`
- **Где подключить:** `ch07/03_endings_part2.ink` (`nav_end_bridge_3`)
- **Prompt:**
```text
Calm snow-blanketed ancient burial mound crest at peaceful translucent dawn light, heavy matte 35mm analog film photograph. Two parallel pairs of footprints climbing cleanly up untouched white snow to the very summit and ending gently into pale golden-gray morning fog. An abandoned iron sickle and coiled birchbark scroll resting peacefully beside an extinguished hearth ring below. Quiet poetic farewell mood, no people, no text.
```

### 30. `nav_end_root.jpg` — Финал VII «Живой Корень» (`16:9`, `1280×720`)
- **Куда положить:** `public/assets/books/mezh-navi/places/nav_end_root.jpg`
- **Где подключить:** `ch07/03_endings_part2.ink` (`nav_end_root_3`)
- **Prompt:**
```text
Warm quiet dusk view of a solitary weathered Old Rus log izba hut on the snowy forest edge, heavy matte 35mm analog film photograph. Steady gentle white birch smoke rising calmly from the roof into pale blue winter twilight, warm soft natural hearth glow faintly leaking through a narrow plank shutter, clean swept snow steps, peaceful dark evergreens standing still behind. Grounded human warmth and quiet resilience, no text.
```
