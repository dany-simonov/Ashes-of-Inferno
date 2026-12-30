// ============================================================
// ГЛАВА VI — УКУС № 4Б: СЧЁТ ЗВОНАРНОЙ ГИЛЬДИИ (ФОМА КЛИН)
// ============================================================

=== oct_ch06_bite_bells ===
# format: dialogue
# bg: octave_raphael_hall
# music: octave_bells
# portrait: octave_foma
# speaker: Фома Клин
# speaker_role: Старший смены Звонарной Гильдии

Фома шагнул ближе и бросил к моим ногам свёрнутый узел пенькового каната.

— Настала пора закрыть наш счёт, парень. Вы просили отсрочку в первую ночь, и я дал её без свидетелей. Сегодня Седьмой звон. Мне нужно твёрдое слово, которое услышит даже сам Аким — и чтобы ты знал цену.

+ [Присягнуть, что не дашь перетянуть верхний канат — заплатить резким падением Согласия] -> oct_ch06_bite_bells_vow
+ [Закрыть обет молчанием — отказаться обещать больше и принять гнев Гильдии] -> oct_ch06_bite_bells_break

=== oct_ch06_bite_bells_vow ===
~ debt_bell = 0
~ ch6_bite_bell_outcome = "honored"
~ rep_bells = rep_bells + 2
~ harmony = harmony - 6
~ clamp_harmony()
# format: narrative
# bg: octave_raphael_hall
# music: octave_bells
# toast: Обет Звонарям исполнен · Согласие снижено

Я поднял мокрый узел каната и сжал его в кулаке при всех. На щеках Фомы проступила тихая, усталая благодарность. Он молча наклонил голову, отступая с дороги.

+ {debt_tainted > 0 or taint >= 3} [Подойти к Исаие у холодной колонны] -> oct_ch06_bite_tainted
+ {debt_tainted == 0 and taint < 3} [Пройти дальше на Каменный клирос] -> oct_ch06_stone_choir

=== oct_ch06_bite_bells_break ===
~ debt_bell = 0
~ ch6_bite_bell_outcome = "broken"
~ rep_bells = rep_bells - 3
~ harmony = harmony + 4
~ clamp_harmony()
# format: narrative
# bg: octave_raphael_hall
# music: octave_cello
# toast: Обет Звонарям разорван · Гильдия отвернулась

Я оставил канат лежать на белой плите. Фома не стал кричать — только долго смотрел в пол, сплюнул рядом и ушёл вниз по ступеням, тяжело забирая с собой свою свинцовую гирьку. На Седьмом звоне звонари больше не придержат для меня ни одного удара.

+ {debt_tainted > 0 or taint >= 3} [Подойти к Исаие у холодной колонны] -> oct_ch06_bite_tainted
+ {debt_tainted == 0 and taint < 3} [Пройти дальше на Каменный клирос] -> oct_ch06_stone_choir
