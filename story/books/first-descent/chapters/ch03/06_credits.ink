// ============================================================
// ФИНАЛЬНАЯ ХРОНИКА И ТИТРЫ КНИГИ «ПЕРВЫЙ СПУСК»
// ============================================================

=== fd_credits ===
~ chapter_title = "Книга завершена"
~ location_name = "Конец «Первого спуска»"
# format: spread
# bg: cover_first_descent
# music: ash_theme
# chapter: Первый спуск
# subtitle: Три фонаря отгорело · Мост к «Пеплу Инферно»

Вы завершили «Первый спуск».

Открытая концовка: «{ch3_ending_title}» ({ch3_door_choice == "sold_keys":I / V|{ch3_door_choice == "buried_eva":II / V|{ch3_door_choice == "mirror_pact":III / V|{ch3_door_choice == "coal_wall":IV / V|V / V}}}}).

Итоговые меры: Живых фонарей — {lanterns} из 3 · Масло — {oil}% · Тяжесть ключа — {guilt} · Цена ключа — {debt_gate}.

Ключи и находки: {key_ash:Пепельный ключ; }{key_coal:Угольный жетон; }{key_mirror:Зеркальная печать; }{item_eva_locket:медальон Эвы; }{item_survey_ledger:путевая тетрадь; }{item_bronze_wire:Первая струна.}

Первая медная струна: {ch3_first_name_carved == "crew":имена семерых каменщиков|{ch3_first_name_carved == "korvus":имя самого Корвуса|пустой круг}}.

Теперь в библиотеке Story Vault эта история стыкуется прямо с первой главой «Пепла Инферно».

+ [Переиграть финал — выбрать другой исход у Третьей Двери] -> fd_ch03_final_choice
+ [Переиграть Главу III с берега чёрной воды] -> fd_ch03_opening
+ [Начать «Первый спуск» заново (Глава I)] -> fd_ch01_opening
