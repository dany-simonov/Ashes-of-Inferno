=== rts_ch06_start ===
# format: spread
# spread_title: Глава VI · Пакет с Марса
# spread_subtitle: Бит 101 · Задержка 14 мин 18 с
# bg: library_hero
# music: rts_mars
# unlock_codex: rts_charter_art_22
# unlock_codex: rts_tech_dtns_bundle
# unlock_codex: rts_case_m4_window
~ chapter_title = "VI. Пакет с Марса"
~ location_name = "Орбита · Пакет Меридиан-4"
~ level_num = 6
~ key_mars = true
~ compromat += 1
~ debt_compromat += 1
~ clamp_rts_state()

Каркас главы VI (текст будет добавлен на этапе написания книги).

Расшифровка кварцевого ключа 2222-M4 от д-ра Софии Морено. Правда об уходе родителей в холодный цикл. Фиксируется третий удар компромата.

+ [Зафиксировать стратегический центр тяжести] -> rts_ch06_bit

=== rts_ch06_bit ===
# format: choice
# bg: library_hero
# music: rts_pulse
# unlock_codex: rts_tech_pq_lattice

Выбор вектора (бит C): удержать центр власти на «Зените-0» и Земле или сместить опору на Луну и Марс?

+ [Сохранить опору на «Зените-0» и Земле (bit_c = 0)]
    ~ bit_c = 0
    ~ stack += 4
    ~ clamp_rts_state()
    -> rts_ch07_start
+ [Сместить центр тяжести к «Шеклтону» и «Меридиану-4» (bit_c = 1)]
    ~ bit_c = 1
    ~ rep_perigee += 1
    ~ clamp_rts_state()
    -> rts_ch07_start
