=== rts_ch01_start ===
# format: spread
# spread_title: Глава I · Исполняющий обязанности
# spread_subtitle: Бит 000 · Зенит-0, Кольцо A (0,78 g)
# bg: library_hero
# music: rts_corp
# unlock_codex: rts_charter_art_14
# unlock_codex: rts_case_verner_crash
~ chapter_title = "I. Исполняющий обязанности"
~ location_name = "Зенит-0 · Кольцо A"
~ level_num = 1
~ key_sig = true
~ key_dump = true

Каркас главы I (текст будет добавлен на этапе написания книги).

Совет директоров Большой Пятёрки принимает временный токен TIER-1. В кэше стыковочного шлюза остаётся нестыковка по давлению шаттла «В-04». Фиксируется первый удар компромата.

+ [Принять регламент SLA и открыть переход (компромат +1)] -> rts_ch01_gate

=== rts_ch01_gate ===
# format: choice
# bg: library_hero
# music: rts_lobby
# unlock_codex: rts_index_uptime
~ compromat += 1
~ debt_compromat += 1
~ clamp_rts_state()

Первый контрольный узел вектора 2³: с чего начать работу с мандатом?

+ [Спуститься на ось 0 g к профсоюзу «Шеврон-0»] -> rts_ch02_start
+ [Запросить логи шлюза и перейти в стек «Кворум-Нет»] -> rts_ch03_start
