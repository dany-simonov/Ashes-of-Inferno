// ============================================================
// Переменные состояния мира «Пепел Инферно»
// Все главы подключаются через main.ink и делят это состояние.
// ============================================================

// Тело (Плоть): 0 = Мёртв, 1 = На краю, 2 = Ранен, 3 = Потрёпан, 4 = Цел
VAR body = 4

// Стойкость / Рассудок (Пепел): 0..100 (ниже = безумнее, но зрячее к Туману)
VAR ash_mind = 78

// Текущая глава и уровень (для HUD, сейвов и тихой стоянки)
VAR chapter_title = "Демонстрация системы"
VAR location_name = "Серая черта"
VAR level_num = 1

// Клейма (руны на коже): 0 = не открыта, 1 = выжжена
VAR rune_gatekeeper = 1
VAR rune_witness = 0
VAR rune_ember = 0
VAR rune_nav = 0
VAR rune_mask = 0
VAR rune_charon = 0
VAR rune_angel = 0

// Нити Сил (репутация и долг)
VAR rep_cult = 0
VAR rep_pyro = 0
VAR rep_kriptos = 0
VAR debt_korvus = 0
VAR trust_ariel = 0

// Кодекс (записи, открытые по ходу чтения — изначально пуст, без спойлеров!)
VAR codex_unlocked = ""

// Флаги технических демонстрационных развилок
VAR took_plate = false
VAR demo_rest_done = false

// Безопасное ограничение характеристик (чтобы математика Ink не уходила за рамки)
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

