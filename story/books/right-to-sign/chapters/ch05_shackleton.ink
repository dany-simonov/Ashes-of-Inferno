=== rts_ch05_start ===
# format: spread
# spread_title: Глава V · Кратер Шеклтон
# spread_subtitle: Бит 100 · Луна (0,165 g · пинг 1,28 с)
# bg: library_hero
# music: rts_mars
# unlock_codex: rts_case_shackleton_strike
# unlock_codex: rts_index_deltav_bond
~ chapter_title = "V. Кратер Шеклтон"
~ location_name = "Луна · Кратер Шеклтон"
~ level_num = 5
~ key_shackleton = true

Каркас главы V (текст будет добавлен на этапе написания книги).

Станция на южном полюсе Луны: Ирина Коваль, диспетчер Олег Савин, электромагнитная катапульта и реверсивный разбор телеметрии ночи инцидента «В-04» с паузой канала 2,56 с.

+ [Принять входящую связку DTN с Марса] -> rts_ch05_choice

=== rts_ch05_choice ===
# format: choice
# bg: library_hero
# music: rts_mars
# unlock_codex: rts_slang_ping_tax

Как ответить на предложение шахтёров Луны о резервной квоте льда?

+ [Передать квоту через «Перигей»]
    ~ rep_perigee += 1
    -> rts_ch06_start
+ [Закрепить прямую линию за «Шеклтоном»]
    ~ rep_perigee -= 1
    ~ stability += 1
    ~ clamp_rts_state()
    -> rts_ch06_start
