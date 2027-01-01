=== rts_ch04_start ===
# format: spread
# spread_title: Глава IV · Лизинг Тела
# spread_subtitle: Бит 011 · Кольцо B и клиника «Вектор-Мед»
# bg: library_hero
# music: rts_pulse
# unlock_codex: rts_charter_art_31
# unlock_codex: rts_tech_fibrosis_patch
~ chapter_title = "IV. Лизинг Тела"
~ location_name = "Зенит-0 · Кольцо B"
~ level_num = 4
~ key_bypass = true
~ compromat += 1
~ debt_compromat += 1
~ clamp_rts_state()

Каркас главы IV (текст будет добавлен на этапе написания книги).

Клиника «Вектор-Мед», Маркус Кляйн и подпольный хирург Лидия Грей. Отвязка нейромоста НМ-6 от квартальной телеметрии. Фиксируется второй удар компромата.

+ [Определить режим публикации данных] -> rts_ch04_bit

=== rts_ch04_bit ===
# format: choice
# bg: library_hero
# music: rts_deep
# unlock_codex: rts_charter_art_60

Выбор прозрачности (бит B): закрытый патч под грифом SLA или публичный дамп в сеть?

+ [Подготовить закрытый патч (bit_b = 0)]
    ~ bit_b = 0
    ~ rep_vector += 1
    ~ stack += 6
    ~ clamp_rts_state()
    -> rts_ch05_start
+ [Подготовить публичный дамп (bit_b = 1)]
    ~ bit_b = 1
    ~ rep_quorum -= 1
    ~ stack -= 12
    ~ clamp_rts_state()
    -> rts_ch05_start
