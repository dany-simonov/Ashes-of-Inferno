// ============================================================
// Переменные состояния мира «Пепел Инферно»
// Все главы подключаются через main.ink и делят это состояние.
// На старте герой ничего не знает: руны = 0, Кодекс пуст,
// нити сил не раскрыты.
// ============================================================

// Тело (Плоть): 0 = Сломан, 1 = На краю, 2 = Ранен, 3 = Потрёпан, 4 = Цел
VAR body = 4

// Стойкость / Рассудок (Пепел): 0..100 (ниже = безумнее, но зрячее к Туману)
VAR ash_mind = 80

// Текущая глава и локация (для HUD, сейвов и тихой стоянки)
VAR chapter_title = "Глава I · Серая черта"
VAR location_name = "Неизвестные руины"
VAR level_num = 1

// Клейма (руны на коже): 0 = не открыта, 1 = выжжена
VAR rune_gatekeeper = 0
VAR rune_witness = 0
VAR rune_ember = 0
VAR rune_nav = 0
VAR rune_mask = 0
VAR rune_charon = 0
VAR rune_angel = 0

// Нити Сил (репутация и долг — на старте все 0)
VAR rep_cult = 0
VAR rep_pyro = 0
VAR rep_kriptos = 0
VAR debt_korvus = 0
VAR trust_ariel = 0

// Кодекс (изначально пуст — никаких спойлеров)
VAR codex_unlocked = ""

// Вещи и находки Главы I (используются в будущих главах)
VAR has_plate = false
VAR has_awl = false
VAR has_oil_rag = false
VAR has_brass_token = false
VAR has_korvus_knife = false
VAR has_dry_bread = false

// Судьбы и развилки Главы I (аукнутся дальше)
VAR ch1_inspected_corpse = false
VAR ch1_took_plate = false
VAR ch1_touched_arch = false
VAR ch1_scout_fate = ""      // "helped" | "robbed" | "mercy" | "left"
VAR ch1_bunker_action = ""   // "sleep" | "watch" | "ledger"
VAR ch1_ledger_read = false
VAR ch1_troll_method = ""    // "stealth" | "fire" | "bait" | "fight"
VAR ch1_korvus_pact = ""     // "accepted" | "questioned" | "refused"
VAR ch1_rest_done = false
VAR ch1_camp2_done = false
VAR ch1_camp2_fire = false
VAR ch1_fog_entry = ""       // "mark" | "blind"

// Служебные счётчики и старые совместимости
VAR took_plate = false
VAR demo_rest_done = false

// Безопасное ограничение характеристик
=== function clamp_body() ===
{ body < 0:
    ~ body = 0
}
{ body > 4:
    ~ body = 4
}

=== function clamp_mind() ===
{ ash_mind < 0:
    ~ ash_mind = 0
}
{ ash_mind > 100:
    ~ ash_mind = 100
}
