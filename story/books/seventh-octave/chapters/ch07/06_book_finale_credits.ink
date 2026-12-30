// ============================================================
// ФИНАЛЬНАЯ ХРОНИКА И ТИТРЫ КНИГИ «СЕДЬМАЯ ОКТАВА»
// ============================================================

=== oct_book_credits ===
~ chapter_title = "Книга завершена"
~ location_name = "Конец «Седьмой Октавы»"
# format: spread
# bg: octave_hero
# music: octave_polyphony
# chapter: Седьмая Октава
# subtitle: Все семь звонов прозвучали · Финал книги
# unlock_codex: oct_lore_seven_endings

Вы завершили «Седьмую Октаву».

Открытая концовка: «{ch7_ending_title}» ({ch7_ending == "harmony_measure":I / VII|{ch7_ending == "choir_silence":II / VII|{ch7_ending == "powers_rebuild":III / VII|{ch7_ending == "college_secret":IV / VII|{ch7_ending == "tainted_reckoning":V / VII|{ch7_ending == "open_gate_exodus":VI / VII|VII / VII}}}}}}).

Итоговые меры: Чин — {rank} · Согласие / Трещина — {harmony}% · Скверна — {taint}.

Оставшиеся долги: Канцелярия — {debt_arch} · Звонари — {debt_bell} · Осквернённые — {debt_tainted}.

Спутники и находки: {has_cherub_ash_seal:Печать Пепла; }{has_dome_blueprint:схема купола Наоми; }{has_outside_memory_token:петля внешних ворот; }{has_nafanael_feather_seal:перо Нафанаила; }{has_ezrael_black_quill:Чёрное перо Эзраела; }{has_original_first_page:Первая страница Эзраела.}

Исход для Нафанаила: {ch6_nafanael_wing_revealed:тайна единственного крыла раскрыта|осталась невысказанной}.

В книге 7 полноценных финалов — от «Неровной Меры» до «Ветра Снаружи» и «Последней Строки».

+ [Переиграть финал — выбрать другую концовку Главы VII] -> oct_ch07_last_choice
+ [Переиграть Главу VII с самого порога Верхнего Хора] -> oct_ch07_opening
+ [Начать всю книгу заново с Первой Поправки (Глава I)] -> oct_ch01_opening
