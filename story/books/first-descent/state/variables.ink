// ============================================================
// «ПЕРВЫЙ СПУСК» — ПЕРЕМЕННЫЕ И ХЕЛПЕРЫ СОСТОЯНИЯ
// ============================================================

VAR chapter_title = "Глава I · Первый фонарь: Устье"
VAR location_name = "Устье Первого колодца"
VAR level_num = 1
VAR codex_unlocked = ""

// Главные меры книги (вместо рун «Пепла Инферно»)
VAR lanterns = 3      // Живые фонари: 3 -> 2 -> 1 -> 0
VAR oil = 78          // Масло и жар: 0..100
VAR guilt = 0         // Тяжесть ключа: 0..10

// Ключи и реликвии экспедиции (6 шт.)
VAR key_ash = false
VAR key_coal = false
VAR key_mirror = false
VAR item_eva_locket = true
VAR item_survey_ledger = true
VAR item_bronze_wire = false

// Нити экспедиции / фракции (5 шт.)
VAR trust_eva = 3
VAR trust_hekata = 1
VAR trust_oswin = 1
VAR rep_settlement = 1
VAR debt_gate = 0

// Маршруты и флаги Главы I («Первый фонарь: Устье»)
VAR ch1_visited_aqueduct = false
VAR ch1_visited_smithy = false
VAR ch1_visited_eva_camp = false
VAR ch1_hub_first = ""
VAR ch1_hub_count = 0
VAR ch1_found_crew_belt = false
VAR ch1_heard_jeremiya = false
VAR ch1_witness_plate_taken = false
VAR ch1_arch_studied = false
VAR ch1_eva_wound = "none"          // "mild" | "deep"
VAR ch1_bite1_choice = ""           // "dim_lantern" | "bribe_key" | "carry_bleeding"
VAR ch1_ash_lantern_state = "lit"   // "lit" | "cracked" | "spent"

// Маршруты и флаги Главы II («Второй фонарь: Город под небом»)
VAR ch2_visited_foundry = false
VAR ch2_visited_census = false
VAR ch2_visited_tavern = false
VAR ch2_hub_first = ""
VAR ch2_hub_count = 0
VAR ch2_darren_helped = false
VAR ch2_zakariya_trust = ""         // "allied" | "wary" | "confronted"
VAR ch2_helda_shaft_checked = false
VAR ch2_walker_outcome = ""         // "spared" | "burned" | "sealed"
VAR ch2_bite2_choice = ""           // "give_coal" | "hide_eva" | "warn_all"
VAR ch2_coal_lantern_state = "lit"  // "lit" | "cracked" | "spent"
VAR ch2_hekata_stance = ""          // "seal_now" | "wait_proof" | "split"

// Маршруты и флаги Главы III («Третий фонарь: Цена ключа»)
VAR ch3_visited_boat_check = false
VAR ch3_visited_jeremiya_farewell = false
VAR ch3_visited_names_wall = false
VAR ch3_jeremiya_blinded = false
VAR ch3_first_name_carved = ""      // "eva" | "korvus" | "crew" | "none"
VAR ch3_eva_last_wish = ""          // "stay_closed" | "pull_out" | "silent"
VAR ch3_door_choice = ""            // "sold_keys" | "mirror_pact" | "coal_wall" | "first_wire" | "quiet_watch"
VAR ch3_ending_title = ""

=== function clamp_lanterns() ===
{
    - lanterns > 3:
        ~ lanterns = 3
    - lanterns < 0:
        ~ lanterns = 0
}

=== function clamp_oil() ===
{
    - oil > 100:
        ~ oil = 100
    - oil < 0:
        ~ oil = 0
}

=== function clamp_guilt() ===
{
    - guilt > 10:
        ~ guilt = 10
    - guilt < 0:
        ~ guilt = 0
}
