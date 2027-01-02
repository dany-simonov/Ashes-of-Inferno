# Промпты и инструкция для генерации недостающих ассетов «Пепла Инферно» (20 шт.)

Этот файл лежит в корне временно — чтобы удобно открывать и копировать промпты в **веб-версии Gemini (PRO)** или любой другой генератор. Как только положишь готовые картинки в нужные папки, напиши — я сам оптимизирую их в JPEG, пропишу в `public/assets/manifest.json`, подключу во все главы, проверю скриншотами и соберу **`v1.6`**.

---

## Как генерировать (важно для единого стиля)

1. **Пропорции (Aspect Ratio):**
   - Для всех **локаций, эпилогов и обложки** (`public/assets/places/`): **`16:9` (широкий горизонтальный кадр)**.
   - Для всех **портретов персонажей** (`public/assets/portraits/`): **`3:4` (вертикальный портрет)**.
2. **Формат файла:** любой (`.jpg`, `.png`, `.webp`) — главное, **точное имя файла** из списка ниже. Я сам сожму и приведу к `.jpg`.
3. **Совет для Gemini:** каждый промпт ниже **самодостаточен** (в него уже вшит общий стиль, свет, палитра и запреты на текст/водяные знаки), так что можно генерировать как в одном чате, так и в разных вкладках.
4. **Проверка качества перед сохранением:**
   - Нет текста, букв, цифр, логотипов, рамок и водяных знаков.
   - Нет глянцевого пластикового «CGI/аниме» блеска — фактура должна быть матовой, влажной, как тёмная масляная живопись / кадр на плёнку.
   - На **локациях** — не перегружен центр и нижняя часть (там будет стоять текст книги и кнопки).
   - На **портретах** — лицо хорошо видно по центру в верхней половине кадра.

---

## Приоритет 1 — 5 уникальных фонов эпилогов Главы VI (`16:9`)

Сохранять в: `public/assets/places/`

### 1. `ending_ash_seal.jpg`
- **Заменяет:** `ruins_mist` в `story/chapters/ch06/04_five_epilogues.ink` (*Концовка I · «Пепел вместо неба»*)
- **Что в кадре:** глухая чёрная плита Третьей Двери, запечатанная и покрытая тихим инеем; на ступени — горстка белого песка вместо разбитого фонаря и оставленная широкополая шляпа.
- **Промпт (копируй целиком):**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, damp rough basalt, ash grey, charcoal slate, subtle weathered bronze, restrained lighting, NO glossy CGI sheen, NO cartoon, NO neon, NO text, NO letters, NO runes with readable words, NO logos, NO UI, NO watermarks, NO borders.
Scene — Epilogue "Ash Instead of Sky": Deep underground inside a cavernous silent basalt vault, a towering monolithic slab of smooth black obsidian (The Third Door) stands completely sealed shut, its lower half and cracked threshold covered in delicate pale blue-white frost crystals. Shallow black water below has receded into a quiet dark pit. High above, slack severed thin copper wires hang motionless in drifting grey dust. On the damp stone step directly in front of the sealed slab lie two quiet details: a small scattered pile of pure white sand (where a glass lantern shattered) and a single weathered dark wide-brimmed traveler hat left behind. Somber sacrificial stillness, monumental scale, cool slate-blue rim light fading into deep charcoal shadows, uncluttered foreground for reading overlay.
```

### 2. `ending_throne.jpg`
- **Заменяет:** `kriptos_city` в `story/chapters/ch06/04_five_epilogues.ink` (*Концовка II · «Трон Криптоса»*)
- **Что в кадре:** подземный Криптос под мёртвым ровным порядком — пустая чистая улица, синие фонари строго через равные промежутки, человек в сером капюшоне у запертой двери таверны.
- **Промпт (копируй целиком):**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, damp rough basalt, cold slate-blue, charcoal, iron grey, NO glossy CGI sheen, NO cartoon, NO neon, NO text, NO letters, NO signs, NO logos, NO UI, NO watermarks, NO borders.
Scene — Epilogue "Throne of Kriptos": An austere subterranean vaulted medieval stone city street frozen in rigid eerie authoritarian order. Spotless wet flagstones with thin white frost along the gutters, zero debris, zero crowds. Cold pale blue-slate iron lanterns hang along both rough basalt walls at mathematically identical intervals, casting uniform chilly pools of light down the empty tunnel-street. In the middle distance stands a heavy locked oak tavern door shut tight for the night, guarded by a single motionless sentinel wearing a dark grey hooded cloak. Oppressive silent peace, zero warmth, bleak symmetry, deep shadows at the edges for readable text overlay.
```

### 3. `ending_ember.jpg`
- **Заменяет:** `tavern_ext` в `story/chapters/ch06/04_five_epilogues.ink` (*Концовка III · «Уголь»*)
- **Что в кадре:** выгоревший Угольный двор под обрушенным сводом, дотлевающие угли, высохшее дно чёрной реки и **впервые открытое чистое ночное небо с редкими звёздами** без тумана.
- **Промпт (копируй целиком):**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, charred stone, damp ash, dying ember orange contrasting against cold crisp midnight sky, NO glossy CGI sheen, NO cartoon, NO neon, NO text, NO letters, NO logos, NO UI, NO watermarks, NO borders.
Scene — Epilogue "Ember": Dawn aftermath inside the charred smoking ruins of an underground coal courtyard whose vaulted stone ceiling has completely collapsed open to the surface. Broken jagged stone arches frame the sky. Below, blackened timbers, cracked dry riverbed mud with zero black water left, and low beds of dying warm orange-amber coals send thin fading wisps of grey smoke upward. Directly above the shattered vault, the choking grey ash fog is gone for the very first time — revealing a crystal-clear, frigid dark indigo-midnight sky dotted with sparse sharp white stars and faint pale horizon light. Harsh, stripped-bare, quietly hopeful liberation.
```

### 4. `ending_vulture.jpg`
- **Заменяет:** `menu_hero` в `story/chapters/ch06/04_five_epilogues.ink` (*Концовка IV · «Свободный стервятник»*)
- **Что в кадре:** серый сырой рассвет наверху, разбитая дорога с мокрой травой, узкая тёмная трещина в земле и **три погасших пустых стеклянных фонаря** на камне.
- **Промпт (копируй целиком):**
```text
Wide 16:9 dark grounded literary gothic oil-painting / cinematic 35mm film-still illustration for the interactive book "Ashes of Inferno". Natural matte realism, overcast damp slate-grey, muted wet moss green, weathered brass, charcoal, NO glossy CGI sheen, NO cartoon, NO neon, NO text, NO letters, NO logos, NO UI, NO watermarks, NO borders.
Scene — Epilogue "Free Vulture": A cold raw grey overcast dawn on the surface just outside a narrow dark rock fissure leading back underground. In the foreground on a flat damp mossy stone sit exactly three completely extinguished, empty antique brass-and-glass oil lanterns — hollow, dry, lightly fogged, with zero flame and zero smoke. Beyond the stone, a broken wet cobblestone road overgrown with blades of damp pale grass winds away into a wide lonely misty empty distance with open grey sky. Melancholic bittersweet freedom, heavy solitude, authentic wet textures, quiet negative space for text.
```

### 5. `ending_true_name.jpg`
- **Заменяет:** `ash_horizon` в `story/chapters/ch06/04_five_epilogues.ink` (*Концовка V · Истинная · «Настоящее имя»*)
- **Что в кадре:** первый чистый рассвет над выходом из пещеры, рассеивающийся туман, на пороге — три мягко светящихся фонаря и опавшие медные бирки в серой пыли.
- **Промпт (копируй целиком):**
```text
Wide 16:9 grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, warm pale golden dawn meeting cool clearing grey mist, damp basalt, tarnished copper, soft amber, NO glossy CGI sheen, NO cartoon, NO lens-flare spam, NO text, NO letters, NO logos, NO UI, NO watermarks, NO borders.
Scene — True Ending Epilogue "True Name": The very first clean quiet sunrise breaking gently over the wide open stone exit threshold of a deep cavern, melting away the last thin ribbons of grey fog toward a peaceful open horizon with warm pale gold and soft slate-blue sky. Resting calmly on the dry basalt threshold stone in the lower foreground are three small antique glass lanterns burning with gentle peaceful everyday warm amber light (no menace, no glare). Scattered softly across the grey dust beside them like autumn leaves lie dozens of small fallen blank tarnished copper name-tags detached from severed thin wires. Quiet emotional catharsis, warmth returning to a tired world, uncluttered center for reading text.
```

---

## Приоритет 2 — 6 локаций Глав IV–V (`16:9`)

Сохранять в: `public/assets/places/`

### 6. `helda_kitchen.jpg`
- **Заменяет:** `tavern_int` в `story/chapters/ch04/02b_kitchen_and_helda.ink` (*Задняя кухня «Ржавого Гвоздя»*)
- **Промпт:**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, damp rough stone, soot, aged oak, tarnished copper, dim tallow warmth, NO glossy CGI, NO cartoon, NO text, NO letters, NO logos, NO UI, NO watermarks.
Scene — "Back Kitchen of The Rusty Nail": A cramped low-ceilinged damp stone back kitchen behind a subterranean medieval tavern. In the left foreground a heavy blackened copper cauldron sits over cold brick hearth covered with wet folded burlap. On a scarred thick oak table rest two rustic dark loaves of bread sprinkled with coarse grey salt and a folded coarse cloth. Along the back wall: a low wooden flour bench with deep shadow underneath, an old round stone sharpening wheel beside a sturdy dark wooden back door with freshly greased iron hinges. Lit solely by one small clay tallow oil dish casting muted warm amber shadows into deep charcoal corners. Grounded survival warmth under quiet tension.
```

### 7. `burning_shrine.jpg`
- **Заменяет:** `ash_cemetery` в `story/chapters/ch04/01b_burnt_shrine.ink` (*Сгоревшая часовня в проулке*)
- **Промпт:**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, soot-blackened brick, wet ash, cold charcoal, faint dying ember orange, NO glossy CGI, NO cartoon, NO corpses clearly shown, NO text, NO letters, NO logos, NO UI, NO watermarks.
Scene — "Burnt Shrine Alley": A low crumbling soot-blackened brick archway memorial shrine tucked inside a narrow damp subterranean medieval city alley. Small arched niches in the cracked brick wall hold melted stubs of extinguished tallow candles and tiny tarnished blank copper scraps tied with burnt string. Charred splintered wooden boards and shards of dark broken glass lie scattered across wet puddles on the flagstones. Thin acrid grey smoke drifts slowly underneath the cracked vault ceiling, dimly grazed by a faint dying orange ember glow off-frame. Somber aftermath of arson and fear.
```

### 8. `chimney_shaft.jpg`
- **Заменяет:** `tunnel_light` в `story/chapters/ch04/03b_burning_street_escape.ink` (*Вентиляционный спуск под очагом*)
- **Промпт:**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, wet black rock, soot, frost-covered copper, cold iron, NO glossy CGI, NO cartoon, NO neon, NO text, NO letters, NO logos, NO UI, NO watermarks.
Scene — "Under-Hearth Chimney Descent": Looking obliquely down a terrifyingly narrow vertical subterranean shaft carved straight into dark wet bedrock. A steep spiral staircase of slick worn stone steps hugs the curved wall with NO railings and NO safety bars, plunging down into deep blackness. Running vertically beside the stairs is a thick industrial aged copper pipe coated completely in thick dry white frost. Farther down glints a rusted iron drainage grate recessed into the side rock wall. Faint dry grey ash dust drifts downward through a thin shaft of dim light leaking from a sealed iron trapdoor high above. Claustrophobic, dizzying, perilous.
```

### 9. `submerged_bell.jpg`
- **Заменяет:** `river_crossing` в `story/chapters/ch05/02b_submerged_bell.ink` (*Затонувшая звонница посреди реки*)
- **Промпт:**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, dead-still black mirror water, pale grey mist, damp mossy limestone, corroded green-bronze, NO glossy CGI, NO cartoon, NO neon, NO text, NO letters, NO logos, NO UI, NO watermarks.
Scene — "Submerged Belfry": Halfway across a vast dead-still glassy black subterranean river buried in thick grey fog, the leaning roofless stone top of an ancient drowned stone belfry rises straight out of the black water. Beneath its crumbling open stone arch, hanging from a thick dark weathered oak beam on a green corroded chain, swings a large cracked antique bronze bell encrusted with pale white salt rime hovering just inches above the mirror-like surface. On a rusted iron hook driven into the damp stone corner hangs a soaked weathered leather messenger satchel. No people, no boats needed in foreground — eerie ancient hushed stillness.
```

### 10. `nav_roots_bank.jpg`
- **Заменяет:** `wastes_road` в `story/chapters/ch05/03_bank_of_nav.ink` (*Берег без эха — Навь*)
- **Промпт:**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, pale dry ash grey, desaturated bone, deep soft charcoal shadows, NO glossy CGI, NO cartoon, NO neon, NO green foliage, NO text, NO letters, NO logos, NO UI, NO watermarks.
Scene — "Root Bank of Nav": A vast dry silent plain covered in smooth pale-grey white ash peppered with tiny dark clay shards and weathered bone fragments — completely untouched with zero footprints. Instead of a sky, colossal ancient lifeless smooth pale-grey tree roots (completely leafless, dry, bare) arch and intertwine five stories high overhead, vanishing into dark upper mist. Directly ahead two massive twisted pale roots fuse into a tall natural stone-like archway leading into darkness. Absolute windless hush, eerie peaceful underworld threshold, balanced muted tones for comfortable text readability.
```

### 11. `dead_lantern_pier.jpg`
- **Заменяет:** `wastes_citadel` в `story/chapters/ch05/03b_ash_lanterns.ink` (*Пристань погашенных огней*)
- **Промпт:**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, pale motionless fog, wet grey river-stones, soot-blackened iron, tarnished copper, NO glossy CGI, NO cartoon, NO glowing flames, NO text, NO letters, NO logos, NO UI, NO watermarks.
Scene — "Pier of Extinguished Fires": A small low flat river-stone pier jutting halfway out into dense motionless pale grey mist over dead-flat dark water. Along the damp path stand crooked weathered dark iron poles holding empty soot-darkened glass lantern cages — every single cage completely cold, extinguished, unlit, with no fire inside. On the flat dry stone slab near the pier edge rest neat small scattered scraps of tarnished burnt copper. Solemn gentle melancholy, quiet timeless waiting, zero violence, subtle atmospheric depth.
```

---

## Приоритет 3 — 3 локации Глав II–III (`16:9`)

Сохранять в: `public/assets/places/`

### 12. `coal_yard.jpg`
- **Заменяет:** `tavern_ext` в `story/chapters/ch03/01_coal_yard.ink` (*Угольный двор Ордена Угля*)
- **Промпт:**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, wet black coal dust, soot-stained brick, rusted iron, deep muted furnace orange glow, NO glossy CGI, NO cartoon, NO neon, NO text, NO letters, NO logos, NO UI, NO watermarks.
Scene — "Coal Yard": A gritty open industrial courtyard tucked beneath a towering dark subterranean stone vault at the foot of monumental brick smelting furnaces belching thick grey-orange smoke. Wet black flagstones coated in coal dust and cinder, neat stacks of dry split timber, rusted iron forge tongs, heavy iron ash barrows, and iron chains. Deep muted amber-orange firelight leaks strictly through heavy barred iron furnace grates across swirling coal smoke and dark steam. Grounded grim working-class forge atmosphere.
```

### 13. `famir_vault.jpg`
- **Заменяет:** `lower_crossing` в `story/chapters/ch03/04_violet_smoke_famir.ink` (*Зал Фамира в фиолетовом дыму*)
- **Промпт:**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, cracked ancient basalt, damp dust, restrained muted dusty violet-indigo smoke (NOT bright neon purple), NO glossy CGI, NO cartoon, NO text, NO letters, NO logos, NO UI, NO watermarks.
Scene — "Hall of Violet Smoke": A crumbling subterranean vaulted stone sanctuary supported by massive chipped rough-hewn pillars. Dense heavy tendrils of low-drifting muted smoky violet-grey incense curl slowly across the wet cracked stone floor and around column bases. At the center stands a worn dark stone pedestal strewn with faint shards of broken clear glass and grey soot, with a narrow dark arched stairwell receding into deep shadows behind. Moody, mysterious, restrained grounded palette.
```

### 14. `bone_bridge.jpg`
- **Заменяет:** `ash_cemetery` в `story/chapters/ch03/02b_bone_bridge.ink` (*Костяной мост в Пустошах*)
- **Промпт:**
```text
Wide 16:9 dark grounded literary gothic oil-painting illustration for the interactive book "Ashes of Inferno". Painterly matte realism, bleak overcast slate grey, ash dust, weathered dark timber, rusted iron, NO glossy CGI, NO cartoon, NO neon, NO text, NO letters, NO logos, NO UI, NO watermarks.
Scene — "Bone Bridge": A narrow perilous weathered bridge constructed of cracked grey stone slabs and dark splintered timber beams spanning a steep dry jagged rocky chasm in bleak windswept ash wastelands. Leaning iron marker stakes and sagging frayed guide-wires line both sides of the bridge, hung with dozens of tiny rusted blank metal identification tags swaying subtly in cold wind. Dead sparse scrub along rocky cliffs vanishing into overcast flat slate sky. Bleak lonely journey atmosphere.
```

---

## Приоритет 4 — 5 портретов второстепенных героев (`3:4`)

Сохранять в: `public/assets/portraits/`

### 15. `brann.jpg`
- **Заменяет:** `guardian` в Главе I (*Бранн — раненый разведчик на акведуке*)
- **Промпт:**
```text
Vertical 3:4 dark grounded literary gothic oil-painting character portrait for the interactive book "Ashes of Inferno". Painterly matte realism, authentic weathered skin texture, overcast muted slate-grey and ash palette, NO glossy CGI, NO anime, NO text, NO letters, NO borders, NO watermarks.
Subject — Brann, a weary older wounded city watchman/scout in his early 50s. Grizzled grey-streaked short beard, deep crow's feet, calm steady tired grey eyes looking slightly off-camera, light damp ash dust on cheekbones. Wearing a worn dark grey rough wool cloak fastened with a plain iron clasp over a dirt-stained linen bandage wrapped tightly around his injured left shoulder. Head and upper chest framed centrally against a dark blurry wet stone aqueduct arch in mist. Dignified grim humanity.
```

### 16. `mark_guard.jpg`
- **Заменяет:** `guardian` в Главе IV (*Марк — стражник заставы у «Ржавого Гвоздя»*)
- **Промпт:**
```text
Vertical 3:4 dark grounded literary gothic oil-painting character portrait for the interactive book "Ashes of Inferno". Painterly matte realism, natural gritty skin, charcoal, soot, dim warm lantern side-light, NO glossy CGI, NO anime, NO text, NO letters, NO borders, NO watermarks.
Subject — Mark, an exhausted gaunt young subterranean city gate guard in his late 20s. Dark damp hair plastered slightly to his forehead, smudged grey coal soot across cheekbones, a realistic fresh dark split bruise beneath his right eye, tense stubborn jaw, tired honest eyes. Wearing a battered dark boiled-leather jerkin, damp rough wool scarf, and a hint of wooden spear shaft behind his shoulder. Head and shoulders framed centrally against a smoky dark foggy medieval alleyway at night.
```

### 17. `blind_chronicler.jpg`
- **Заменяет:** `traveler` в Главе II (*Слепой Счётчик — летописец Криптоса*)
- **Промпт:**
```text
Vertical 3:4 dark grounded literary gothic oil-painting character portrait for the interactive book "Ashes of Inferno". Painterly matte realism, deep aged wrinkles, ash-pale skin, tarnished copper, dim warm candlelight, NO glossy CGI, NO anime, NO text, NO letters, NO borders, NO watermarks.
Subject — The Blind Chronicler, a frail ancient subterranean scribe in his late 70s. Milky cloudy pale sightless eyes gazing calmly forward, deeply etched weathered face, thin wispy grey-white beard, hollow temples. Wearing tattered layered dark charcoal wool robes with a heavy twine cord across his chest holding several small blank tarnished copper name-tags. Head and upper torso centered against a dark damp rough basalt wall softly lit by a low unseen candle. Quiet solemn wisdom.
```

### 18. `nav_echo.jpg`
- **Заменяет:** `traveler` в Главе V (*Тень у корней — отголосок Нави*)
- **Промпт:**
```text
Vertical 3:4 dark grounded literary gothic oil-painting character portrait for the interactive book "Ashes of Inferno". Painterly matte realism, desaturated silver-grey, pale ash, soft deep charcoal shadow, NO glossy CGI, NO anime, NO neon, NO gore, NO text, NO letters, NO borders, NO watermarks.
Subject — The Echo of Nav, a solemn melancholic underworld spirit-silhouette wrapped in a frayed tattered dusty-grey travel cloak with deep hood. Inside the hood, where a human face should be, lies a smooth matte featureless veil of pale grey ash with only the faintest soft shadowed impression of weary hollow eyes beneath. Dimly visible behind are twisted smooth pale-grey lifeless giant roots disappearing into soft fog. Gentle, sad, hushed, haunting — never grotesque.
```

### 19. `courier.jpg`
- **Заменяет:** `guardian` в Главе III (*Брошенный возница в Пустошах*)
- **Промпт:**
```text
Vertical 3:4 dark grounded literary gothic oil-painting character portrait for the interactive book "Ashes of Inferno". Painterly matte realism, natural gritty texture, cold overcast slate-grey, damp waxed leather, dust, NO glossy CGI, NO anime, NO text, NO letters, NO borders, NO watermarks.
Subject — An exhausted frightened wasteland courier in his mid-30s. Hollow wind-chapped cheeks covered in grey ash dust, anxious wide tired dark eyes, cracked lips, messy dark stubble. Wearing cracked antique brass dust goggles pushed up onto his wet forehead and a torn rain-soaked waxed charcoal travel cloak collar pulled tight against the wind. Head and upper chest centered against a bleak foggy wasteland road background. Desperate grounded realism.
```

---

## Бонус — Уникальная обложка «Пепел Инферно» для полки Story Vault (`16:9`)

Сохранять в: `public/assets/places/`

### 20. `cover_ashes.jpg`
- **Назначение:** заменит `menu_hero.jpg` на карточке «Пепел Инферно» на общей полке `Story Vault` (чтобы внутри меню книги и на полке не повторялась одна и та же картинка).
- **Промпт:**
```text
Wide 16:9 realistic moody 35mm film-still cover photograph (matching editorial real-world photography aesthetic, NO glossy fantasy CGI, NO monsters, NO text, NO letters, NO logos, NO UI, NO watermarks).
Scene — Cover for "Ashes of Inferno": A weathered overturned antique iron-rimmed wooden cart wheel and a single small blank tarnished copper plate resting half-buried in wet grey volcanic ash beneath heavy natural low ground mist. Far to the right, deep inside cracked dark basalt stones, glimmers a very faint dying warm orange ember glow. Overcast grim slate-grey and charcoal palette, authentic analog film grain, understated iconic literary book cover.
```

---

## Чек-лист (отмечай по мере готовности)

- [ ] `places/ending_ash_seal.jpg`
- [ ] `places/ending_throne.jpg`
- [ ] `places/ending_ember.jpg`
- [ ] `places/ending_vulture.jpg`
- [ ] `places/ending_true_name.jpg`
- [ ] `places/helda_kitchen.jpg`
- [ ] `places/burning_shrine.jpg`
- [ ] `places/chimney_shaft.jpg`
- [ ] `places/submerged_bell.jpg`
- [ ] `places/nav_roots_bank.jpg`
- [ ] `places/dead_lantern_pier.jpg`
- [ ] `places/coal_yard.jpg`
- [ ] `places/famir_vault.jpg`
- [ ] `places/bone_bridge.jpg`
- [ ] `portraits/brann.jpg`
- [ ] `portraits/mark_guard.jpg`
- [ ] `portraits/blind_chronicler.jpg`
- [ ] `portraits/nav_echo.jpg`
- [ ] `portraits/courier.jpg`
- [ ] `places/cover_ashes.jpg`
