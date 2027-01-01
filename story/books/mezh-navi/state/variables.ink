// ============================================================
// «МЕЖА НАВИ» — ПЕРЕМЕННЫЕ И ХЕЛПЕРЫ СОСТОЯНИЯ (ГЛАВЫ I–VII)
// ============================================================

VAR chapter_title = "Глава I · Осенние Деды"
VAR location_name = "Погост Берёзовый Бор"
VAR level_num = 1
VAR codex_unlocked = ""

// Главные меры книги
VAR dola = 3          // Доля (1..4): 1 Лихо, 2 Тонкая нить, 3 Ровная, 4 Полная
VAR prav = 52         // Явь <-> Навь (0..100): 75+ Явь, 30..74 Межа, 0..29 Навь
VAR treba = 0         // Требный долг (0..10)

// 7 знаков Межи
VAR mark_domovoy = false
VAR mark_leshy = false
VAR mark_bereginya = false
VAR mark_nav = false
VAR mark_perun = false
VAR mark_veles = false
VAR mark_khor = false

// 6 сил Руси
VAR rep_obshchina = 2
VAR rep_volkhv = 2
VAR rep_knyaz = 0
VAR rep_les = 1
VAR rep_predki = 2
VAR debt_treba = 0

// Глава I («Осенние Деды»)
VAR ch1_visited_hearth = false
VAR ch1_visited_ovyn = false
VAR ch1_visited_bath = false
VAR ch1_visited_smith = false
VAR ch1_visited_milada = false
VAR ch1_hub_first = ""
VAR ch1_hub_count = 0
VAR ch1_domovoy_peace = false
VAR ch1_ovinnik_fed = false
VAR ch1_bannik_respected = false
VAR ch1_kikimora_found = false
VAR ch1_yaromir_note_read = false
VAR ch1_dobrynya_stance = ""       // "open" | "hide" | "help"
VAR ch1_zalozhny_outcome = ""      // "named" | "iron_bound" | "driven_out"
VAR ch1_bite1_choice = ""          // "pay_blood" | "delay_treba" | "bind_with_ash"
VAR ch1_exit_route = ""            // "forest_trail" | "old_road" | "river_fog"

// Глава II («Тропа Лешего»)
VAR ch2_visited_vedana = false
VAR ch2_visited_swamp = false
VAR ch2_visited_hollow = false
VAR ch2_visited_courier = false
VAR ch2_hub_count = 0
VAR ch2_coat_reversed = false
VAR ch2_vedana_ally = false
VAR ch2_swamp_staff_found = false
VAR ch2_courier_helped = false
VAR ch2_leshy_pact = ""            // "salt_bread" | "true_word" | "iron_threat" | "debt_promise"
VAR ch2_exit_stance = ""           // "open_gate" | "night_wall" | "shrine_path"

// Глава III («Посад и Новая Вера»)
VAR ch3_visited_court = false
VAR ch3_visited_shrine = false
VAR ch3_visited_cell = false
VAR ch3_visited_barracks = false
VAR ch3_hub_count = 0
VAR ch3_ioann_talk = ""            // "debate" | "listen" | "reject"
VAR ch3_vsevolod_deal = ""         // "silver" | "autonomy" | "refuse"
VAR ch3_ratibor_trust = false
VAR ch3_shrine_saved = false
VAR ch3_bite2_choice = ""          // "confess_treba" | "bribe_silver" | "bear_weight"
VAR ch3_culprit_clue = ""          // "monk" | "merchant" | "own_village"

// Глава IV («Омут Водяного»)
VAR ch4_visited_mill = false
VAR ch4_visited_reeds = false
VAR ch4_visited_bridge_ruin = false
VAR ch4_visited_dam = false
VAR ch4_hub_count = 0
VAR ch4_mlada_freed = false
VAR ch4_vodyanoy_deal = ""         // "bread_ring" | "name_breaker" | "break_dam"
VAR ch4_breaker_revealed = ""      // "dobrynya_fear" | "monk_zeal" | "volkhv_burden"
VAR ch4_mill_restarted = false

// Глава V («Изба на Меже»)
VAR ch5_visited_well = false
VAR ch5_visited_loom = false
VAR ch5_visited_bones = false
VAR ch5_hub_count = 0
VAR ch5_yaga_test = ""             // "bread_first" | "banya_humble" | "bold_word"
VAR ch5_likho_outcome = ""         // "outwitted" | "fed_dola" | "bound_thread"
VAR ch5_flashback_seen = false
VAR ch5_yaromir_secret = ""        // "broke_it_himself" | "took_sin" | "sealed_gap"
VAR ch5_bite3_choice = ""          // "give_memory" | "give_dola" | "refuse_loom"

// Глава VI («Дуб и Калинов мост»)
VAR ch6_visited_oak = false
VAR ch6_visited_veles_pit = false
VAR ch6_visited_camp = false
VAR ch6_hub_count = 0
VAR ch6_council_ally = ""          // "verv" | "volkhv" | "knyaz" | "forest"
VAR ch6_bite4_choice = ""          // "last_blood" | "burn_debt" | "split_oath"
VAR ch6_zmei_outcome = ""          // "driven_fire" | "answered_grief" | "crossed_iron"
VAR ch6_bridge_ready = false

// Глава VII («Зимний Слом» и 7 финалов)
VAR ch7_yaromir_reconciled = false
VAR ch7_final_rite = ""            // "border" | "forest" | "cross" | "oak" | "veles" | "bridge" | "root"
VAR ending_id = ""
VAR game_completed = false

=== function clamp_dola() ===
{
    - dola > 4:
        ~ dola = 4
    - dola < 1:
        ~ dola = 1
}

=== function clamp_prav() ===
{
    - prav > 100:
        ~ prav = 100
    - prav < 0:
        ~ prav = 0
}

=== function clamp_treba() ===
{
    - treba > 10:
        ~ treba = 10
    - treba < 0:
        ~ treba = 0
}
