=== rts_ch02_start ===
# format: spread
# spread_title: Глава II · Теневая Сторона
# spread_subtitle: Бит 001 · Зенит-0, Ось 0 g и радиаторы
# bg: library_hero
# music: rts_deep
# unlock_codex: rts_place_zenit_rad_ring
# unlock_codex: rts_charter_art_53
~ chapter_title = "II. Теневая Сторона"
~ location_name = "Зенит-0 · Ось 0 g"
~ level_num = 2
~ key_shaper = true
~ key_rad = true

Каркас главы II (текст будет добавлен на этапе написания книги).

Встреча с лидером профсоюза «Шеврон-0» Давидом Коэном и «Нулевым» Тимуром Асадовым. Получение шейпера трафика и аварийного ключа южных радиаторов.

+ [Уйти в переговоры о трафике] -> rts_ch02_bit

=== rts_ch02_bit ===
# format: choice
# bg: library_hero
# music: rts_pulse
# unlock_codex: rts_slang_white_gray

Выбор стороны (бит A): опираться на закрытые соглашения корпораций или на Конфедерацию и профсоюз?

+ [Держаться соглашений Большой Пятёрки (bit_a = 0)]
    ~ bit_a = 0
    ~ rep_helios += 1
    ~ stack += 6
    ~ clamp_rts_state()
    -> rts_ch03_start
+ [Связаться с «Шеврон-0» и Арбитражем (bit_a = 1)]
    ~ bit_a = 1
    ~ stack -= 10
    ~ stability += 1
    ~ clamp_rts_state()
    -> rts_ch03_start
