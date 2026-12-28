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

// Вещи и флаги Главы II («Город без неба»)
VAR has_wastes_token = false
VAR has_ayato_dagger = false
VAR ch2_gate_result = ""     // "respected" | "bribed_lie" | "tense" | "blunt"
VAR ch2_apprentice_fate = "" // "hid" | "betrayed" | "ignored"
VAR ch2_ambush_action = ""   // "knife" | "brawl" | "witness" | "watch"
VAR ch2_ariel_stance = ""    // "honest" | "guarded"
VAR ch2_zakaria_action = ""  // "shield" | "bargain" | "smoke"
VAR ch2_tavern_rest = false
VAR ch2_tavern_listen = false
VAR ch2_korvus_deal = ""     // "accepted" | "demanded" | "refused"
VAR ch2_met_zakaria = false
VAR ch2_heard_hekata = false
VAR ch2_heard_famir = false

// Вещи и флаги Главы III («Пустоши и Маска»)
VAR has_memory_vial = false
VAR has_zakaria_letter = false
VAR ch3_coal_outcome = ""    // "blessed" | "branded" | "slipped" | "fought"
VAR ch3_camp1_done = false
VAR ch3_read_markers = false
VAR ch3_courier_action = ""  // "read" | "rations" | "burn"
VAR ch3_maska_stance = ""    // "truth" | "ember" | "lie" | "dagger"
VAR ch3_famir_outcome = ""   // "drank" | "hidden" | "ember_wall" | "ariel" | "captured"

// Вещи и флаги Главы IV («Кровь на столе перемирия»)
VAR has_charon_coin = false
VAR ch4_checkpoint = ""      // "token" | "ember" | "mask" | "drain"
VAR ch4_exposed_betrayal = false
VAR ch4_table_action = ""    // "letter" | "mask" | "vial" | "wait"
VAR ch4_hekata_action = ""   // "listen" | "burn_pool" | "witness_mirror" | "stand" | "retreat"
VAR ch4_tavern_fate = ""     // "standing" | "fallen"
VAR ch4_helda_stance = ""    // "sworn" | "lore" | "bread"
VAR ch4_shaft_action = ""    // "steam" | "blade" | "chute"
VAR ch4_camp_done = false
VAR ch4_asked_korvus = false

// Вещи и флаги Главы V («Переправа»)
VAR ch5_toll_paid = ""       // "coin" | "blood" | "memory"
VAR ch5_bell_action = ""     // "satchel" | "bell" | "skip"
VAR ch5_break_seen = false
VAR ch5_echo_choice = ""     // "spoke" | "listened" | "passed"
VAR ch5_camp_done = false
VAR ch5_camp_inspected = false
VAR ch5_archive_choice = ""  // "read_own" | "burn_wire" | "witness_all" | "seal_mask"
VAR ch5_final_stance = ""    // "confront" | "keep_secret" | "call_ariel"

// Флаги и концовки Главы VI («Цена Корвуса» — Финал)
VAR ch6_korvus_stance = ""   // "compassion" | "pact" | "defy" | "deceive"
VAR ch6_camp_rest = false
VAR ch6_camp_ariel = false
VAR ch6_camp_maska = false
VAR ch6_camp_zakaria = false
VAR ch6_camp_famir = false
VAR ch6_camp_keepers = false
VAR ch6_ending = ""          // "ash_seal" | "throne" | "ember" | "vulture" | "true_name"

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
