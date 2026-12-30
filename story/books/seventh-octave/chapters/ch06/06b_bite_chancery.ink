// ============================================================
// ГЛАВА VI — УКУС № 4А: ТРЕБОВАНИЕ КАНЦЕЛЯРИИ И БРАТ АКИМ
// ============================================================

=== oct_ch06_bite_chancery ===
# format: dialogue
# bg: octave_raphael_hall
# music: octave_organ
# portrait: octave_akim
# speaker: Брат Аким
# speaker_role: Писец Канцелярии Власти и Суда

Аким провёл чистым пальцем по краю строки с моей фамилией.

— Не во гнев сказано, сверщик, — проговорил он тихо и гладко. — Но вы дошли до самого верха с открытым счётом перед Канцелярией Власти и Суда ({debt_arch}). Если желаете шагнуть на Каменный клирос и заговорить с Эзраелом — долг должен быть погашен прямо сейчас, на этом пюпитре. Выбирайте, чем платите.

+ [Сдать одну из найденных бумаг — отдать копию Шестой поправки или расписку в счёт долга] -> oct_ch06_bite_chancery_pay
+ [Срезать собственный чин: отказаться от допуска Поверенного и пройти как простой свидетель] -> oct_ch06_bite_chancery_rank
+ {has_cherub_ash_seal} [Показать Печать Пепла Херувимов — погасить надзор Канцелярии знаком Слепой Палаты] -> oct_ch06_bite_chancery_seal

=== oct_ch06_bite_chancery_pay ===
~ debt_arch = 0
~ ch6_bite_arch_outcome = "paid_document"
~ has_sixth_amendment_copy = false
~ harmony = harmony + 3
~ clamp_harmony()
# format: narrative
# bg: octave_raphael_hall
# music: octave_cello
# toast: Долг Канцелярии закрыт ценой копии документа

Я молча положил казённый лист прямо на раскрытый переплёт. Аким аккуратно сложил его пополам, опустил в кожаный футляр и сухо перечеркнул красную строку напротив моего имени. Облегчения не было — только неприятный холодок от того, что ещё одной уликой перед Седьмым звоном стало меньше.

+ {debt_bell > 0} [Спуститься на две ступени к мастеру Фоме Клину] -> oct_ch06_bite_bells
+ {debt_bell == 0 and (debt_tainted > 0 or taint >= 3)} [Подойти к Исаие у холодной колонны] -> oct_ch06_bite_tainted
+ {debt_bell == 0 and debt_tainted == 0 and taint < 3} [Пройти мимо пюпитра на Каменный клирос] -> oct_ch06_stone_choir

=== oct_ch06_bite_chancery_rank ===
~ debt_arch = 0
~ rank = rank - 1
~ clamp_rank()
~ ch6_bite_arch_outcome = "surrendered_rank"
~ harmony = harmony - 5
~ clamp_harmony()
# format: narrative
# bg: octave_raphael_hall
# music: octave_organ
# toast: Чин понижен на 1 · Долг Канцелярии снят

Я снял с ворота тонкий свинцовый знак чина и с глухим стуком опустил его на край бронзового пюпитра. Аким слегка побледнел, потом ровно перечеркнул мою графу. Бумаги остались при мне — зато на последнем пороге двери Канцелярии захлопнулись навсегда.

+ {debt_bell > 0} [Повернуться к мастеру Фоме Клину] -> oct_ch06_bite_bells
+ {debt_bell == 0 and (debt_tainted > 0 or taint >= 3)} [Подойти к Исаие у колонны] -> oct_ch06_bite_tainted
+ {debt_bell == 0 and debt_tainted == 0 and taint < 3} [Подняться на Каменный клирос] -> oct_ch06_stone_choir

=== oct_ch06_bite_chancery_seal ===
~ debt_arch = 0
~ ch6_bite_arch_outcome = "cleared_by_cherub"
~ rep_cherubs = rep_cherubs + 1
# format: narrative
# bg: octave_raphael_hall
# music: octave_chant
# toast: Печать Пепла Херувимов остановила Акима

Едва я приоткрыл обложку с серым кружком золы, пальцы Акима замерли над строкой. Он надолго уставился на отпечаток жаровни, сжал губы в тонкую нить и молча закрыл раздел Канцелярии.

— У вас тяжёлые покровители, сверщик, — прошептал он. — Но не думайте, что зола защитит вас от печей наверху.

+ {debt_bell > 0} [Спуститься к мастеру Фоме Клину] -> oct_ch06_bite_bells
+ {debt_bell == 0 and (debt_tainted > 0 or taint >= 3)} [Подойти к Исаие у колонны] -> oct_ch06_bite_tainted
+ {debt_bell == 0 and debt_tainted == 0 and taint < 3} [Подняться на Каменный клирос] -> oct_ch06_stone_choir
