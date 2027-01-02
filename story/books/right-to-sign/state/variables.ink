// Глобальное состояние Книги V — «Право Подписи» (2222 год)

VAR chapter_title = "Право Подписи"
VAR location_name = "Зенит-0 · Кольцо A"
VAR level_num = 1
VAR current_bg = "library_hero"
VAR current_music = "rts_menu"

// Основные шкалы
VAR stability = 3
VAR stack = 68
VAR compromat = 0

// Сквозной вектор 2^3 = 8 финалов (000..111)
VAR bit_a = 0
VAR bit_b = 0
VAR bit_c = 0

// 7 аппаратных токенов
VAR key_sig = false
VAR key_dump = false
VAR key_shaper = false
VAR key_rad = false
VAR key_bypass = false
VAR key_shackleton = false
VAR key_mars = false

// 6 сил (5 мегакорпораций + компромат)
VAR rep_helios = 0
VAR rep_aqua = 0
VAR rep_vector = 0
VAR rep_quorum = 0
VAR rep_perigee = 0
VAR debt_compromat = 0

// Флаги Главы I («Исполняющий обязанности»)
VAR ch01_done_atrium = false
VAR ch01_done_b04 = false
VAR ch01_done_dossier = false
VAR ch01_visits = 0
VAR ch01_log_read = false
VAR ch01_blanche_signed = false
VAR ch01_blanche_warned = false
VAR ch01_showed_dump = false
VAR ch01_cited_charter = false
VAR ch01_kept_cool = false
VAR ch01_nm6_refused = false
VAR ch01_koval_respect = false

// Флаги Главы II («Теневая Сторона»)
VAR ch02_done_rad = false
VAR ch02_done_null = false
VAR ch02_done_hagen = false
VAR ch02_visits = 0
VAR ch02_dump_analyzed = false
VAR ch02_hagen_debris = false
VAR ch02_drill_mode = ""

// Флаги Главы III («Трафик и Лобби»)
VAR ch03_done_optics = false
VAR ch03_done_arb = false
VAR ch03_done_salon = false
VAR ch03_visits = 0
VAR ch03_shaper_used = false
VAR ch03_arb_votes = 0
VAR ch03_broker_paid = false
VAR ch03_vote_result = ""

// Флаги Главы IV («Лизинг Тела»)
VAR ch04_done_lydia = false
VAR ch04_done_belt = false
VAR ch04_done_clinic = false
VAR ch04_visits = 0
VAR ch04_bypass_installed = false
VAR ch04_vargas_helped = false
VAR ch04_klein_scanned = false
VAR ch04_bite_source = ""

// Флаги Главы V («Кратер Шеклтон»)
VAR ch05_done_driver = false
VAR ch05_done_koval = false
VAR ch05_done_gallery = false
VAR ch05_visits = 0
VAR ch05_reverse_done = false
VAR ch05_koval_pact = false
VAR ch05_article44_heard = false

// Флаги Главы VI («Пакет с Марса»)
VAR ch06_done_sofia = false
VAR ch06_done_dump = false
VAR ch06_done_zenit = false
VAR ch06_visits = 0
VAR ch06_memo_read = false
VAR ch06_chen_rejected = false

// Флаги Главы VII («Шлюз Перекрыт»)
VAR ch07_done_rad = false
VAR ch07_done_hagen = false
VAR ch07_done_tunnel = false
VAR ch07_visits = 0
VAR ch07_rad_saved = false
VAR ch07_hagen_blocked = false
VAR ch07_tunnel_clean = false
VAR ch07_impeachment_stand = ""

// Кодекс и финал
VAR codex_unlocked = ""
VAR ending_id = ""
VAR game_completed = false

=== function clamp_rts_state() ===
{ stability < 1:
    ~ stability = 1
}
{ stability > 4:
    ~ stability = 4
}
{ stack < 0:
    ~ stack = 0
}
{ stack > 100:
    ~ stack = 100
}
{ compromat < 0:
    ~ compromat = 0
}
{ compromat > 10:
    ~ compromat = 10
}
{ debt_compromat < 0:
    ~ debt_compromat = 0
}
{ debt_compromat > 10:
    ~ debt_compromat = 10
}
~ return 0
