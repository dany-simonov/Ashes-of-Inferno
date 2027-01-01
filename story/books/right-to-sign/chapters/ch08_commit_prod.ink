=== rts_ch08_start ===
# format: spread
# spread_title: Глава VIII · Коммит в Прод
# spread_subtitle: Бит 111 · Зал Хартии
# bg: library_hero
# music: rts_finale
# unlock_codex: rts_mem_zenit_day
~ chapter_title = "VIII. Коммит в Прод"
~ location_name = "Зенит-0 · Зал Хартии"
~ level_num = 8

Каркас главы VIII (текст будет добавлен на этапе написания книги).

Двухфазное голосование по Пятому Пересмотру Хартии. Маршрутизация строго по накопленному вектору 2³ = (bit_a, bit_b, bit_c).

+ [Зафиксировать коммит в прод] -> rts_route_ending

=== rts_route_ending ===
{ bit_a == 0 and bit_b == 0 and bit_c == 0:
    -> rts_end_000
}
{ bit_a == 0 and bit_b == 0 and bit_c == 1:
    -> rts_end_001
}
{ bit_a == 0 and bit_b == 1 and bit_c == 0:
    -> rts_end_010
}
{ bit_a == 0 and bit_b == 1 and bit_c == 1:
    -> rts_end_011
}
{ bit_a == 1 and bit_b == 0 and bit_c == 0:
    -> rts_end_100
}
{ bit_a == 1 and bit_b == 0 and bit_c == 1:
    -> rts_end_101
}
{ bit_a == 1 and bit_b == 1 and bit_c == 0:
    -> rts_end_110
}
-> rts_end_111

=== rts_end_000 ===
# format: spread
# spread_title: Финал 000 · Тихий SLA
# spread_subtitle: Закрытый корпоративный порядок
# bg: library_hero
# music: rts_finale
~ ending_id = "000"
~ game_completed = true

Каркас концовки 000 «Тихий SLA». Победа закрытого корпоративного порядка: мир стабилен, но права человека окончательно в аренде.
-> DONE

=== rts_end_001 ===
# format: spread
# spread_title: Финал 001 · Орбитальная Олигархия
# spread_subtitle: Корпоративный сдвиг на Луну
# bg: library_hero
# music: rts_finale
~ ending_id = "001"
~ game_completed = true

Каркас концовки 001 «Орбитальная Олигархия». Мегакорпорации переносят центр власти на Луну и астероиды, оставляя Землю на остаточном пайке.
-> DONE

=== rts_end_010 ===
# format: spread
# spread_title: Финал 010 · Прозрачный Монолит
# spread_subtitle: Власть удержана, но код открыт
# bg: library_hero
# music: rts_finale
~ ending_id = "010"
~ game_completed = true

Каркас концовки 010 «Прозрачный Монолит». Корпорации удержали руль, но весь аудит слит в паблик.
-> DONE

=== rts_end_011 ===
# format: spread
# spread_title: Финал 011 · Открытый Космос
# spread_subtitle: Свободные протоколы вне Земли
# bg: library_hero
# music: rts_finale
~ ending_id = "011"
~ game_completed = true

Каркас концовки 011 «Открытый Космос». Патенты и дамп выложены всем; Луна и Марс получают свободное сырьё и собственный трафик.
-> DONE

=== rts_end_100 ===
# format: spread
# spread_title: Финал 100 · Жёсткий Мандат
# spread_subtitle: Возврат власти Конфедерации
# bg: library_hero
# music: rts_finale
~ ending_id = "100"
~ game_completed = true

Каркас концовки 100 «Жёсткий Мандат». Конфедерация возвращает контроль закрытым указом ценой ручной цензуры.
-> DONE

=== rts_end_101 ===
# format: spread
# spread_title: Финал 101 · Республика Вакуума
# spread_subtitle: Союз Конфедерации и «Шеклтона»
# bg: library_hero
# music: rts_finale
~ ending_id = "101"
~ game_completed = true

Каркас концовки 101 «Республика Вакуума». Центр силы переносится в дальний космос под закрытым протоколом.
-> DONE

=== rts_end_110 ===
# format: spread
# spread_title: Финал 110 · Хард-Форк Хартии
# spread_subtitle: Открытый перезапуск на «Зените-0»
# bg: library_hero
# music: rts_finale
~ ending_id = "110"
~ game_completed = true

Каркас концовки 110 «Хард-Форк Хартии». Открытый перезапуск Конфедерации с публичным аудитом энергии, воды и лизинга.
-> DONE

=== rts_end_111 ===
# format: spread
# spread_title: Финал 111 · За Пределом Пинга
# spread_subtitle: Полный пересмотр архитектуры 2222
# bg: library_hero
# music: rts_finale
~ ending_id = "111"
~ game_completed = true

Каркас концовки 111 «За Пределом Пинга». Открытые данные, власть у техников и курс на автономные города Луны и Марса вне досягаемости земных лобби.
-> DONE
