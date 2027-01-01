# Очередь генерации артов: Книга V — «Право Подписи» (`right-to-sign`, 2222 год)

> **Всего ассетов:** **48** (1 обложка + 23 локации + 8 финалов `000..111` + 16 портретов).
> **Куда складывать:**
> - Обложка → `public/assets/shared/cover_right_to_sign.jpg` (`1280×720`, 16:9)
> - Локации и финалы → `public/assets/books/right-to-sign/places/<key>.jpg` (`1280×720`, 16:9)
> - Портреты → `public/assets/books/right-to-sign/portraits/<key>.jpg` (`640×854`, 3:4)

## Глобальный визуальный стиль и анти-клише чек-лист
- **Эстетика:** твёрдая научная фантастика 2222 года — приземлённый **NASA / The Expanse / Andor / Interstellar** реализм, съёмка на **35mm Kodak Vision3 500T**, матовый титан, графит, потёртый анодированный алюминий, кабели, термоэкраны MLI, конденсат на шлюзах, холодный белый LED `4500K` и редкий натриевый янтарь `2400K`.
- **СТРОГО ЗАПРЕЩЕНО:** розовый/фиолетовый/кислотно-голубой киберпанк-неон, летающие спорткары, голограммы-девушки, мечи, руны, магия, плащи, аниме, глянцевый 3D-рендер, текст/логотипы/водяные знаки на кадре.
- **Локации (16:9):** без крупных фигур на переднем плане (допускаются мелкие далёкие силуэты для масштаба).
- **Портреты (3:4):** по плечи / грудь, лицо строго в верхней трети, холодный боковой свет, реалистичные ткани и возраст, нейтрально-тёмный фон.

---

## 1. Обложка (`public/assets/shared/`)

| # | Ключ | Промт |
| :--- | :--- | :--- |
| 1 | `cover_right_to_sign` | Wide 16:9 cinematic 35mm photograph from low Earth orbit, massive rotating double-ring space station Zenith-0 silhouetted against Earth's thin slate-blue atmospheric limb, four huge dark titanium thermal radiator wings glowing faintly dull cherry-amber in shadow, crisp sunlit aluminum truss hub, realistic NASA ISS engineering detail, deep graphite space backdrop, subtle film grain, zero neon, no text |

---

## 2. Локации (`public/assets/books/right-to-sign/places/`, 16:9)

| # | Ключ | Глава / узел | Промт |
| :--- | :--- | :--- | :--- |
| 2 | `rts_zenit_exterior` | Зенит-0 (орбита 2400 км) | Wide 16:9 realistic orbital photography of a twin rotating torus city Zenith-0 at 2400 km altitude, matte titanium Whipple shields, docked cargo tugs at the zero-g hub, curved solar wings and radiator arrays, Earth curvature below muted overcast steel-blue, 35mm film grain, harsh natural sunlight and deep shadows |
| 3 | `rts_ring_a_atrium` | Кольцо A · Президиум (`0.78 g`) | Wide 16:9 architectural 35mm interior of a high-trust orbital government atrium, gently upward-curving corridor floor revealing centrifugal torus geometry, dark brushed basalt and titanium ribs, tall armored viewport showing Earth limb, muted amber strip lighting, empty calm morning atmosphere, no text |
| 4 | `rts_boardroom_sla` | Зал заседаний Большой Пятёрки | Wide 16:9 austere corporate boardroom inside a rotating space station, long matte slate conference table with recessed hardware token slots, five minimalist dark leather chairs, cold overcast skylight panels, subtle condensation lines on reinforced glass, graphite and muted zinc palette, photorealistic |
| 5 | `rts_airlock_b04` | Стыковочный шлюз «В-04» | Wide 16:9 industrial spacecraft airlock vestibule, heavy bolted circular hatch with pressure gauges, scuffed yellow-amber caution paint faded by wear, braided umbilical hoses clamped to bulkheads, frost haze near valve seals, harsh utility LED lighting, authentic NASA/Expanse realism |
| 6 | `rts_zero_g_hub` | Ось `0 g` · деротирующий лифт | Wide 16:9 cylindrical zero-gravity station axis tunnel, padded handrail bars bolted along titanium trusses, floating tether straps, magnetic transfer ring airlock at center, cold 4500K maintenance lights with single warm amber status beacon, realistic wear marks, 35mm grain |
| 7 | `rts_radiator_wing` | Южные радиаторы «Зенита-0» | Wide 16:9 external spacewalk view along colossal black carbon-titanium heat radiator panels extending from an orbital truss, subtle dull infrared warmth at the manifold base, Earth terminator horizon in distance, crisp starless vacuum blacks, utilitarian pipes and coolant valves |
| 8 | `rts_chevron_workshop` | Мастерская профсоюза «Шеврон-0» | Wide 16:9 cramped orbital maintenance workshop in low-gravity module, Velcro tool walls, thermal paste tubes, cracked polycarbonate helmet faceplate, scuffed composite benches, muted tungsten clamp lamp casting long shadows, lived-in industrial realism |
| 9 | `rts_null_bunker` | Укрытие «Нулевых» (офлайн) | Wide 16:9 clandestine Faraday-shielded server room hidden behind station hull ribs, bare copper grounding mesh, patched fiber-optic bundles, stripped monochrome oscilloscope screen without readable text, cool slate darkness lit by one low amber work lamp |
| 10 | `rts_quorum_stack` | Серверный стек «Кворум-Нет» | Wide 16:9 monumental zero-g optical data hall, suspended racks of black anodized compute blades bathed in faint cool-white maintenance glow, thick liquid-coolant manifolds running into darkness, sterile symmetry, zero neon blue/pink clichés, subtle condensation mist |
| 11 | `rts_atacama_relay` | Оптический гребень Атакама | Wide 16:9 twilight photograph of high-altitude desert laser communication domes on a barren Chilean ridge, thin dust haze, steel security fence, concrete bunker slabs, dim sodium perimeter lamps, deep indigo-graphite sky with faint orbital arc above |
| 12 | `rts_ring_b_corridor` | Кольцо B · жилой пояс (`0.77 g`) | Wide 16:9 curved lower residential street inside a rotating orbital torus, dense utilitarian apartment modules stacked three stories high, hydroponic fern planters along steel catwalks, recessed warm-white lamps, worn floor grating, realistic lived-in density |
| 13 | `rts_vector_clinic` | Клиника «Вектор-Мед» | Wide 16:9 clinical sterile bioprinting surgical bay, matte white composite walls with brushed steel arm mounts, sealed transparent organ incubator tank faintly lit pale amber, surgical overhead ring lamp switched low, cold quiet medical noir atmosphere |
| 14 | `rts_underground_bypass` | Подпольный кабинет Лидии Грей | Wide 16:9 dim improvised microsurgery nook inside cramped lower deck cabin, portable sterilization box, coiled stainless tubing, hanging insulated foil curtain, warm desk lamp beside cool steel instruments, realistic gritty textures |
| 15 | `rts_shackleton_rim` | Луна · гребень кратера Шеклтон | Wide 16:9 harsh lunar south pole landscape, low razor-sharp grazing sunlight across crater rim dust, permanent pitch-black abyss inside the crater shadow, reinforced regolith-covered dome cluster with communication dish, stark monochrome titanium tones |
| 16 | `rts_mass_driver` | Лунная катапульта (mass driver) | Wide 16:9 colossal 4 km electromagnetic launch rail stretching straight up a lunar ridge toward dark starry sky, superconducting copper-titanium coils, dust-dusted service gantry, dim amber warning strobes along the track, epic hard sci-fi scale |
| 17 | `rts_shackleton_gallery` | Подповерхностная галерея Луны | Wide 16:9 vast excavated lava-tube concourse on the Moon, raw basalt ceiling braced by sprayed concrete ribs, narrow utilitarian residential doors, water ice transport pipes frosted white, muted zinc lighting, sparse distant worker silhouettes |
| 18 | `rts_meridian_mars` | Марс · форпост «Меридиан-4» | Wide 16:9 realistic dusty ochre-slate Martian plain at late dusk, low modular hexagonal pressure habitats half-buried in regolith for radiation shielding, frost-rimmed solar farms, distant thin hazy horizon, sober NASA realism, muted desaturated color grading |
| 19 | `rts_quartz_vault` | Кварцевый архив `2222-M4` | Wide 16:9 austere subterranean cold storage vault on Mars, insulated titanium rack shelves holding small etched fused-quartz storage discs under cold white pin lights, frosted cryogenic seals, absolute silence and symmetry |
| 20 | `rts_rotterdam_dam` | Земля · Роттердамская дамба-II | Wide 16:9 overcast stormy dusk photograph of a titanic twelve-meter stepped basalt-concrete seawall holding back dark churning North Sea waves, heavy steel floodgate towers, faint sodium mist lamps, bleak climate-adapted Earth realism |
| 21 | `rts_malacca_raft` | Плавучий порт Малакка-09 | Wide 16:9 aerial fog-shrouded photograph of linked steel pontoon port platforms at grey dawn, towering automated cargo cranes, desalination stacks emitting pale steam, muted slate ocean, utilitarian maritime megastructure |
| 22 | `rts_l4_drydock` | Сухой док L4 «Наковальня» | Wide 16:9 deep-space truss shipyard framing the dark skeleton of an unfinished bulk freighter, distant tiny welding spark flashes, coiled aluminum rolls, Moon small in background, crisp vacuum lighting |
| 23 | `rts_orbdozor_tug` | Буксир «ОрбДозора» на дежурстве | Wide 16:9 realistic orbital utility tug spacecraft maneuvering beside a debris cage near Earth's horizon, thrusters venting faint cold gas puffs, scarred white-grey thermal blankets, camera mounted on exterior boom |
| 24 | `rts_charter_hall` | Зал Хартии (финальное голосование) | Wide 16:9 monumental circular assembly chamber inside Zenith-0, tiered dark graphite seating sloping toward a single matte titanium podium, overhead circular skylight showing slow orbital stars, calm cold architectural light, solemn scale |

---

## 3. Финалы `000..111` (`public/assets/books/right-to-sign/places/`, 16:9)

| # | Ключ | Вектор и название | Промт |
| :--- | :--- | :--- | :--- |
| 25 | `rts_end_000` | `000` Тихий SLA | Wide 16:9 pristine lifeless orbital atrium at night, perfectly symmetrical empty titanium corridors, soft muted amber floor strips reflecting on dark stone, distant lit Earth cloudscape locked behind thick glass, sterile calm order |
| 26 | `rts_end_001` | `001` Орбитальная Олигархия | Wide 16:9 wide orbital shot looking down past gleaming private docking rings toward a dim cloud-covered Earth shadowed in dusk, gleaming lunar cargo barges departing upward toward the bright Moon |
| 27 | `rts_end_010` | `010` Прозрачный Монолит | Wide 16:9 towering dark basalt and glass server monolith plaza overlooking the curved orbital ring, clean shafts of stark white skylight revealing internal copper cables and cooling ducts open to view |
| 28 | `rts_end_011` | `011` Открытый Космос | Wide 16:9 expansive view from a lunar ridge watching dozens of freight capsules lifting gently along illuminated mass-driver rails into crisp dark space while Earth hangs half-lit above |
| 29 | `rts_end_100` | `100` Жёсткий Мандат | Wide 16:9 heavy armored titanium blast doors closing symmetrically across a grand orbital corridor, austere single amber beacon casting sharp diagonal shadow across brushed steel floor |
| 30 | `rts_end_101` | `101` Республика Вакуума | Wide 16:9 rugged utilitarian lunar south-pole colony expanding along illuminated ridge terraces, industrial pressurized domes welded together beneath stark sunlight and deep shadow |
| 31 | `rts_end_110` | `110` Хард-Форк Хартии | Wide 16:9 morning sunlight flooding through tall curved viewport shutters into Zenith-0 Charter Hall, fresh titanium plates laid beside old scratched ones, warm balanced zinc and amber daylight |
| 32 | `rts_end_111` | `111` За Пределом Пинга | Wide 16:9 quiet wide shot standing inside an unpressurized Martian observation bay looking across Meridian-4's glowing low domes at dawn while a pale blue pinpoint Earth shines high in the dusty twilight sky |

---

## 4. Портреты (`public/assets/books/right-to-sign/portraits/`, 3:4)

| # | Ключ | Персонаж | Промт |
| :--- | :--- | :--- | :--- |
| 33 | `rts_max` | Макс Вернер (26, ГГ) | Vertical 3:4 cinematic 35mm portrait of a 26-year-old European man, tired intelligent eyes, slight dark circles, tailored dark charcoal wool-synthetic junior advisor collar jacket without ties or badges, subtle metallic earpiece behind ear, face in upper third, cold slate rim light, dark orbital corridor bokeh |
| 34 | `rts_anna` | Анна Вернер (54, мать) | Vertical 3:4 35mm portrait of a composed 54-year-old European woman engineer-administrator, silver-streaked dark hair tied low, sharp calm eyes, structured dark slate mandarin jacket, minimal brushed steel lapel pin, muted cold directional lighting |
| 35 | `rts_heinrich` | Генрих Вернер (57, отец) | Vertical 3:4 35mm portrait of a stern 57-year-old constitutional jurist, short grey beard, deep thoughtful expression, heavy matte graphite coat over dark turtleneck, face in upper third, austere windowless hall shadows |
| 36 | `rts_elena` | Елена Сторм (34) | Vertical 3:4 35mm portrait of a poised 34-year-old senior executive secretary, dark hair neatly pulled back, observant guarded gaze, minimalist slate-blue structured blazer, subtle fatigue, cool overcast light |
| 37 | `rts_david` | Давид Коэн (41, Шеврон-0) | Vertical 3:4 35mm portrait of a weathered 41-year-old orbital radiator chief engineer, short salt-and-pepper hair, practical dark grey insulated jumpsuit with unfastened collar and grease-smudged harness strap, steady amber worklight rim |
| 38 | `rts_oleg` | Олег Савин (46, Шеклтон) | Vertical 3:4 35mm portrait of a 46-year-old Russian lunar mass-driver dispatcher, broad weathered face, faint creases from low-gravity goggles, thick charcoal fleece utility vest, subtle dusty lunar steel bulkhead behind |
| 39 | `rts_sofia` | София Морено (52, Марс) | Vertical 3:4 35mm portrait of a calm 52-year-old Hispanic planetary scientist, dark eyes with faint resilience lines, matte terracotta-trimmed grey lab overshirt, subtle red dust warmth reflecting softly off one cheek |
| 40 | `rts_laurens` | Виктор Лауренс (64, Гелиос-Грид) | Vertical 3:4 35mm portrait of a formidable 64-year-old energy corporation CEO, swept silver hair, cold pragmatic half-smile, impeccably cut obsidian textured suit with dark titanium collar clasp, moody boardroom shadows |
| 41 | `rts_naoko` | Наоко Танака (51, АкваСинтез) | Vertical 3:4 35mm portrait of a serene 51-year-old Japanese woman CEO, precision-cut dark bob with subtle grey strands, polite unreadable expression, tailored deep slate silk-matte coat, cool white diffused top light |
| 42 | `rts_klein` | Маркус Кляйн (58, Вектор-Мед) | Vertical 3:4 35mm portrait of a 58-year-old German biotech executive, gaunt sharp face, faint hairline titanium seam along right cheekbone/jaw suggesting medical prosthesis, high-collared stark charcoal clinical coat, cold steel rim light |
| 43 | `rts_chen` | Саймон Чен (44, Кворум-Нет) | Vertical 3:4 35mm portrait of a 44-year-old East Asian systems architect CEO, minimalist rimless titanium glasses, intense detached gaze, sleek matte black technical jacket, muted cold data-hall lighting |
| 44 | `rts_irina` | Ирина Коваль (49, Перигей) | Vertical 3:4 35mm portrait of a tough 49-year-old Eastern European aerospace CEO raised on the Moon, short blonde-grey hair, candid hard gaze, dark utilitarian flight-executive jacket with scuffed zipper, crisp side lighting |
| 45 | `rts_blanche` | Артур Бланш (39, юрист) | Vertical 3:4 35mm portrait of a smooth 39-year-old corporate lobbyist lawyer, impeccably shaved, courteous practiced smile that does not reach the eyes, tailored navy-charcoal wool coat, soft low-key office shadows |
| 46 | `rts_lidia` | Лидия Грей (29, хирург) | Vertical 3:4 35mm portrait of a 29-year-old underground bio-surgeon, dark hair tucked under utility band, tired steady focus, dark olive-grey scrub tunic with folded matte magnifying loupe resting on collar, dim amber desk light |
| 47 | `rts_timur` | Тимур Асадов (31, Нулевой) | Vertical 3:4 35mm portrait of a 31-year-old Central Asian former data analyst turned off-grid tech, lean angular face, short beard, worn graphite canvas jacket with copper-braided lanyard, subdued slate lighting |
| 48 | `rts_nora` | Нора Хаген (43, ОрбДозор) | Vertical 3:4 35mm portrait of a 43-year-old Scandinavian orbital tug commander, short windswept dark blonde hair, resolute calm gaze, heavy dark slate pressure-suit neck ring and utility harness, cool metallic bulkhead bokeh |
