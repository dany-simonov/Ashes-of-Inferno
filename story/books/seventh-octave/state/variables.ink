// ============================================================
// ПЕРЕМЕННЫЕ «СЕДЬМОЙ ОКТАВЫ»
// ============================================================

VAR chapter_title = "Глава I · Первая Поправка"
VAR location_name = "Келья сверщика"
VAR level_num = 1

// Главная пара: Чин (1..4) и Согласие/Трещина (0..100, опасны оба края!)
VAR rank = 1
VAR harmony = 54
VAR taint = 0

// Печати и допуски (0/1)
VAR seal_inquiry = 0
VAR seal_wax = 0
VAR seal_bell = 0
VAR seal_taint_script = 0
VAR seal_deaf_ear = 0
VAR seal_arch_pass = 0
VAR seal_silent_vow = 0

// Книга Обетов (реальные долги с ценой) и репутация сил
VAR debt_bell = 0
VAR debt_arch = 0
VAR debt_tainted = 0
VAR rep_wax = 0
VAR rep_college = 0
VAR rep_tainted = 0
VAR rep_bells = 0

// Кодекс (CSV ID)
VAR codex_unlocked = ""

// Улики и предметы Главы I
VAR has_three_seal_doc = false
VAR has_tainted_ink = false
VAR has_black_salt = false
VAR has_wax_slip = false
VAR has_bell_tally = false
VAR has_ink_sample = false
VAR revealed_erased_name = false
VAR spotted_forged_seal = false

// Узел маршрута (не коридор — порядок визитов влияет на сцены!)
VAR hub_order_count = 0
VAR hub_first_visit = ""
VAR visited_scriptorium = false
VAR visited_wax_yard = false
VAR visited_bell_tower = false
VAR visited_tainted_crypt = false

// Выборы Главы I (перетекают в Главы II–VII)
VAR ch1_akim_answer = ""
VAR ch1_gedeon_stance = ""
VAR ch1_agafia_action = ""
VAR ch1_foma_vow = ""
VAR ch1_isaiah_deal = ""
VAR ch1_crypt_unlocked = false
VAR ch1_audit_result = ""
VAR ch1_gate_route = ""
VAR ch1_camp_done = false

// Глава II «Тяжёлый Воск»
VAR rep_forgers = 0
VAR rep_deaf = 0
VAR rep_longin = 0
VAR has_forged_pass = false
VAR has_varnava_key = false
VAR has_varnava_cipher = false
VAR has_patrol_note = false
VAR has_agafia_parcel = false
VAR ch2_hub_first = ""
VAR ch2_visited_deaf = false
VAR ch2_visited_forgers = false
VAR ch2_visited_longin = false
VAR ch2_bell_bite_done = false
VAR ch2_bell_bite_outcome = ""
VAR ch2_taint_bite_done = false
VAR ch2_taint_bite_outcome = ""
VAR ch2_arch_bite_done = false
VAR ch2_arch_bite_outcome = ""
VAR ch2_varnava_found = false
VAR ch2_varnava_fate = ""
VAR ch2_longin_stance = ""
VAR ch2_forger_deal = ""
VAR ch2_tier3_route = ""
VAR ch2_camp_done = false

// Расширение Глав I–II (быт, литургия, трапезная, двор весов, трубы, досмотр)
VAR visited_ch1_liturgy = false
VAR visited_ch1_refectory = false
VAR visited_ch2_market = false
VAR visited_ch2_tubes = false
VAR visited_ch2_checkpoint = false
VAR ch1_savel_spoke = false
VAR ch2_korniliy_spoke = false
VAR ch2_dorofey_passed = false

// Глава III «Три Архиепископа»
VAR rep_nikodim = 0
VAR rep_savva = 0
VAR rep_kassiy = 0
VAR rep_raphael = 0
VAR ch3_hub_count = 0
VAR ch3_hub_first = ""
VAR ch3_visited_nikodim = false
VAR ch3_visited_savva = false
VAR ch3_visited_kassiy = false
VAR ch3_visited_refectory = false
VAR ch3_visited_petitioners = false
VAR ch3_visited_lens = false
VAR ch3_visited_tainted = false
VAR ch3_nikodim_stance = ""
VAR ch3_savva_stance = ""
VAR ch3_kassiy_stance = ""
VAR ch3_found_sixth_amendment = false
VAR ch3_saw_tower_flicker = false
VAR ch3_eavesdropped_raphael = false
VAR has_tainted_cipher_key = false
VAR has_sixth_amendment_copy = false
VAR has_widow_petition = false
VAR has_mirror_ledger = false
VAR ch3_raphael_verdict = ""
VAR ch3_chosen_wing = ""
VAR ch3_tier4_route = ""
VAR ch3_camp_done = false
VAR ch3_gedeon_fate = ""

// Глава IV «Цех Дневного Света»
VAR rep_powers = 0
VAR rep_naomi = 0
VAR ch4_hub_count = 0
VAR ch4_hub_first = ""
VAR ch4_visited_cisterns = false
VAR ch4_visited_organ = false
VAR ch4_visited_shaft = false
VAR ch4_visited_canteen = false
VAR ch4_visited_valve = false
VAR ch4_deaf_saved = false
VAR ch4_powers_covered = false
VAR ch4_reported_powers = false
VAR ch4_naomi_met = false
VAR ch4_naomi_stance = ""
VAR ch4_bite_done = false
VAR ch4_bite_paid = ""
VAR has_dome_blueprint = false
VAR has_lead_valve_key = false
VAR has_oil_sample = false
VAR has_naomi_note = false
VAR has_tower_fracture_log = false
VAR ch4_resolution = ""
VAR ch4_tier5_route = ""
VAR ch4_camp_done = false

// Глава V «Заседание без Свидетелей»
VAR rep_cherubs = 0
VAR ch5_hub_count = 0
VAR ch5_hub_first = ""
VAR ch5_visited_vault = false
VAR ch5_visited_witness_hall = false
VAR ch5_visited_echo_corridor = false
VAR ch5_visited_gedeon_cell = false
VAR ch5_reverse_seen = false
VAR ch5_reverse_memory_choice = ""
VAR ch5_cherub_heat = ""
VAR ch5_papers_placed = ""
VAR ch5_papers_hidden = ""
VAR ch5_tainted_swap_offered = false
VAR ch5_tainted_swap_outcome = ""
VAR ch5_akim_final_stance = ""
VAR has_cherub_ash_seal = false
VAR has_original_first_page = false
VAR has_forged_protocol = false
VAR has_ezrael_margin_note = false
VAR ch5_verdict = ""
VAR ch5_tier6_route = ""
VAR ch5_camp_done = false

// Глава VI «Мост Престолов»
VAR rep_old_company = 0
VAR rep_ezrael = 0
VAR ch6_hub_count = 0
VAR ch6_hub_first = ""
VAR ch6_visited_old_company = false
VAR ch6_visited_anchor = false
VAR ch6_visited_side_ledge = false
VAR ch6_miron_spoke = false
VAR ch6_foma_last_met = false
VAR ch6_isaiah_last_met = false
VAR ch6_naomi_signal_seen = false
VAR ch6_nafanael_wing_revealed = false
VAR ch6_nafanael_stance = ""
VAR ch6_bite_four_done = false
VAR ch6_bite_bell_outcome = ""
VAR ch6_bite_arch_outcome = ""
VAR ch6_bite_taint_outcome = ""
VAR ch6_ezrael_met = false
VAR ch6_ezrael_stance = ""
VAR has_outside_memory_token = false
VAR has_nafanael_feather_seal = false
VAR has_ezrael_black_quill = false
VAR ch6_choir_entry = ""
VAR ch6_camp_done = false

// Глава VII «Седьмой Звон» (Финал)
VAR ch7_hub_count = 0
VAR ch7_visited_college = false
VAR ch7_visited_powers = false
VAR ch7_visited_cherub = false
VAR ch7_visited_lower_voices = false
VAR ch7_memory_kept = 0
VAR ch7_furnace_stance = ""
VAR ch7_final_debt_paid = false
VAR ch7_ending = ""
VAR ch7_ending_title = ""
VAR ch7_book_complete = false

=== function clamp_harmony() ===
{ harmony < 0:
    ~ harmony = 0
}
{ harmony > 100:
    ~ harmony = 100
}

=== function clamp_rank() ===
{ rank < 1:
    ~ rank = 1
}
{ rank > 4:
    ~ rank = 4
}

=== function clamp_taint() ===
{ taint < 0:
    ~ taint = 0
}
{ taint > 10:
    ~ taint = 10
}
