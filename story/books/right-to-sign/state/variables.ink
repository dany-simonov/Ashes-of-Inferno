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
