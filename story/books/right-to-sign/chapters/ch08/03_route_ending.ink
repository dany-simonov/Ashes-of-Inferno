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
