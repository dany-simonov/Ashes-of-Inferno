=== rts_ch03_start ===
# format: spread
# spread_title: Глава III · Трафик и Лобби
# spread_subtitle: Бит 010 · Стек «Кворум-Нет»
# bg: library_hero
# music: rts_lobby
# unlock_codex: rts_case_silent_tuesday
# unlock_codex: rts_charter_art_1
~ chapter_title = "III. Трафик и Лобби"
~ location_name = "Зенит-0 · Стек Кворум-Нет"
~ level_num = 3

Каркас главы III (текст будет добавлен на этапе написания книги).

Закрытый торг с главами «Гелиос-Грид», «АкваСинтез» и «Кворум-Нет». Распределение голосов Антимонопольного Арбитража.

+ [Подписать повестку и перейти к проверке нейромоста] -> rts_ch03_choice

=== rts_ch03_choice ===
# format: choice
# bg: library_hero
# music: rts_corp
# unlock_codex: rts_slang_cold_coffee

Чья поддержка нужна для прохода в нижний пояс Кольца B?

+ [Запросить аудит энергетики у Виктора Лауренса]
    ~ rep_helios += 1
    ~ rep_quorum -= 1
    -> rts_ch04_start
+ [Удержать водную квоту через Наоко Танаку]
    ~ rep_aqua += 1
    -> rts_ch04_start
