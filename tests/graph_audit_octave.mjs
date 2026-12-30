import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const chapterFiles = [
  'story/books/seventh-octave/chapters/ch01/01_night_summons.ink',
  'story/books/seventh-octave/chapters/ch01/01b_morning_liturgy.ink',
  'story/books/seventh-octave/chapters/ch01/02_scriptorium.ink',
  'story/books/seventh-octave/chapters/ch01/02b_old_archive_stacks.ink',
  'story/books/seventh-octave/chapters/ch01/03_wax_yard.ink',
  'story/books/seventh-octave/chapters/ch01/03b_confessional_and_deaf.ink',
  'story/books/seventh-octave/chapters/ch01/04_bell_tower.ink',
  'story/books/seventh-octave/chapters/ch01/04b_ossuary_and_rumors.ink',
  'story/books/seventh-octave/chapters/ch01/05_tainted_crypt.ink',
  'story/books/seventh-octave/chapters/ch01/05b_tainted_workshop.ink',
  'story/books/seventh-octave/chapters/ch01/06_reckoning_and_stair.ink',
  'story/books/seventh-octave/chapters/ch01/06b_stair_memory.ink',
  'story/books/seventh-octave/chapters/ch02/01_ward_arrival.ink',
  'story/books/seventh-octave/chapters/ch02/01b_ward_market_and_scales.ink',
  'story/books/seventh-octave/chapters/ch02/02_vow_bites.ink',
  'story/books/seventh-octave/chapters/ch02/02b_pilgrims_inn.ink',
  'story/books/seventh-octave/chapters/ch02/03_deaf_undercroft.ink',
  'story/books/seventh-octave/chapters/ch02/03b_sound_tubes_memory.ink',
  'story/books/seventh-octave/chapters/ch02/03c_varnava_confession.ink',
  'story/books/seventh-octave/chapters/ch02/04_forgers_loft.ink',
  'story/books/seventh-octave/chapters/ch02/04b_archive_clerk_trap.ink',
  'story/books/seventh-octave/chapters/ch02/04c_forgers_ledger.ink',
  'story/books/seventh-octave/chapters/ch02/05_longin_hall.ink',
  'story/books/seventh-octave/chapters/ch02/05b_apocrypha_niche.ink',
  'story/books/seventh-octave/chapters/ch02/05c_longin_armory.ink',
  'story/books/seventh-octave/chapters/ch02/06_tier2_gate_and_summary.ink',
  'story/books/seventh-octave/chapters/ch02/06b_tier2_bell_vigil.ink',
  'story/books/seventh-octave/chapters/ch03/01_gallery_arrival.ink',
  'story/books/seventh-octave/chapters/ch03/01b_scribe_refectory.ink',
  'story/books/seventh-octave/chapters/ch03/01c_gallery_procession.ink',
  'story/books/seventh-octave/chapters/ch03/02_nikodim_letter.ink',
  'story/books/seventh-octave/chapters/ch03/02b_nikodim_archive.ink',
  'story/books/seventh-octave/chapters/ch03/02c_nikodim_clerk_room.ink',
  'story/books/seventh-octave/chapters/ch03/03_savva_parish.ink',
  'story/books/seventh-octave/chapters/ch03/03b_savva_petitioners.ink',
  'story/books/seventh-octave/chapters/ch03/03c_savva_infirmary.ink',
  'story/books/seventh-octave/chapters/ch03/04_kassiy_mirrors.ink',
  'story/books/seventh-octave/chapters/ch03/04b_kassiy_lens_gallery.ink',
  'story/books/seventh-octave/chapters/ch03/05_tainted_eavesdrop.ink',
  'story/books/seventh-octave/chapters/ch03/05b_tainted_parable.ink',
  'story/books/seventh-octave/chapters/ch03/06_raphael_session.ink',
  'story/books/seventh-octave/chapters/ch03/06c_vow_echoes_and_akim.ink',
  'story/books/seventh-octave/chapters/ch03/06b_gallery_camp_and_exit.ink',
  'story/books/seventh-octave/chapters/ch04/01_foundry_arrival.ink',
  'story/books/seventh-octave/chapters/ch04/01b_shift_canteen.ink',
  'story/books/seventh-octave/chapters/ch04/01c_valve_gallery.ink',
  'story/books/seventh-octave/chapters/ch04/01d_oil_scale_court.ink',
  'story/books/seventh-octave/chapters/ch04/02_hub_three_lines.ink',
  'story/books/seventh-octave/chapters/ch04/02b_lead_cisterns.ink',
  'story/books/seventh-octave/chapters/ch04/02c_deaf_valve_choice.ink',
  'story/books/seventh-octave/chapters/ch04/02d_cistern_widows.ink',
  'story/books/seventh-octave/chapters/ch04/03_water_organ.ink',
  'story/books/seventh-octave/chapters/ch04/03b_organ_memory_pipe.ink',
  'story/books/seventh-octave/chapters/ch04/03c_organ_maintenance.ink',
  'story/books/seventh-octave/chapters/ch04/04_tower_shaft.ink',
  'story/books/seventh-octave/chapters/ch04/04b_coverup_or_alarm.ink',
  'story/books/seventh-octave/chapters/ch04/04c_tower_catwalk_memory.ink',
  'story/books/seventh-octave/chapters/ch04/05_naomi_alcove.ink',
  'story/books/seventh-octave/chapters/ch04/05b_naomi_dome_truth.ink',
  'story/books/seventh-octave/chapters/ch04/05c_naomi_taint_trade.ink',
  'story/books/seventh-octave/chapters/ch04/05d_naomi_past.ink',
  'story/books/seventh-octave/chapters/ch04/06_vow_bite_two.ink',
  'story/books/seventh-octave/chapters/ch04/06c_fourth_bell_aftermath.ink',
  'story/books/seventh-octave/chapters/ch04/06b_fourth_bell_and_exit.ink',
  'story/books/seventh-octave/chapters/ch05/01_judicial_arrival.ink',
  'story/books/seventh-octave/chapters/ch05/01b_witness_booths.ink',
  'story/books/seventh-octave/chapters/ch05/01c_gedeon_cell.ink',
  'story/books/seventh-octave/chapters/ch05/01d_judicial_clerk_registry.ink',
  'story/books/seventh-octave/chapters/ch05/01e_empty_hall_echo.ink',
  'story/books/seventh-octave/chapters/ch05/01f_witness_booth_notes.ink',
  'story/books/seventh-octave/chapters/ch05/02_hub_judicial.ink',
  'story/books/seventh-octave/chapters/ch05/02b_warm_vault.ink',
  'story/books/seventh-octave/chapters/ch05/02c_ezrael_margin.ink',
  'story/books/seventh-octave/chapters/ch05/02d_vault_ash_drawers.ink',
  'story/books/seventh-octave/chapters/ch05/02e_vault_scribe_ghost.ink',
  'story/books/seventh-octave/chapters/ch05/02f_vault_burned_index.ink',
  'story/books/seventh-octave/chapters/ch05/03_echo_passage.ink',
  'story/books/seventh-octave/chapters/ch05/03b_tainted_swap_bite.ink',
  'story/books/seventh-octave/chapters/ch05/03c_isaiah_quiet_word.ink',
  'story/books/seventh-octave/chapters/ch05/03d_echo_tainted_ledger.ink',
  'story/books/seventh-octave/chapters/ch05/03e_echo_black_salt_rite.ink',
  'story/books/seventh-octave/chapters/ch05/04_blind_chamber_entry.ink',
  'story/books/seventh-octave/chapters/ch05/04b_reverse_break.ink',
  'story/books/seventh-octave/chapters/ch05/04c_reverse_morning.ink',
  'story/books/seventh-octave/chapters/ch05/04d_reverse_varnava.ink',
  'story/books/seventh-octave/chapters/ch05/04e_reverse_ezrael.ink',
  'story/books/seventh-octave/chapters/ch05/04f_reverse_agafia_night.ink',
  'story/books/seventh-octave/chapters/ch05/04g_reverse_naomi_crack.ink',
  'story/books/seventh-octave/chapters/ch05/05_papers_on_slate.ink',
  'story/books/seventh-octave/chapters/ch05/05b_akim_final_tally.ink',
  'story/books/seventh-octave/chapters/ch05/05c_cherub_heat_debate.ink',
  'story/books/seventh-octave/chapters/ch05/05d_raphael_private_word.ink',
  'story/books/seventh-octave/chapters/ch05/06_cherub_verdict.ink',
  'story/books/seventh-octave/chapters/ch05/06b_bridge_threshold_exit.ink',
  'story/books/seventh-octave/chapters/ch05/06c_bridge_vigil_before_act3.ink',
  'story/books/seventh-octave/chapters/ch06/01_bridge_arrival.ink',
  'story/books/seventh-octave/chapters/ch06/01b_bridge_first_ring_memorial.ink',
  'story/books/seventh-octave/chapters/ch06/02_hub_bridge.ink',
  'story/books/seventh-octave/chapters/ch06/02b_old_company_post.ink',
  'story/books/seventh-octave/chapters/ch06/02c_miron_outside_memory.ink',
  'story/books/seventh-octave/chapters/ch06/02d_outer_wall_shutter.ink',
  'story/books/seventh-octave/chapters/ch06/02e_old_soldiers_roll.ink',
  'story/books/seventh-octave/chapters/ch06/02f_miron_young_soldier.ink',
  'story/books/seventh-octave/chapters/ch06/02g_old_company_hearth.ink',
  'story/books/seventh-octave/chapters/ch06/03_throne_anchor.ink',
  'story/books/seventh-octave/chapters/ch06/03b_foma_last_bell.ink',
  'story/books/seventh-octave/chapters/ch06/03c_throne_resonance.ink',
  'story/books/seventh-octave/chapters/ch06/03d_anchor_weights.ink',
  'story/books/seventh-octave/chapters/ch06/03e_foma_apprentices_letter.ink',
  'story/books/seventh-octave/chapters/ch06/03f_anchor_bronze_scribe.ink',
  'story/books/seventh-octave/chapters/ch06/04_side_ledge.ink',
  'story/books/seventh-octave/chapters/ch06/04b_isaiah_and_naomi.ink',
  'story/books/seventh-octave/chapters/ch06/04c_erased_names_stone.ink',
  'story/books/seventh-octave/chapters/ch06/04d_isaiah_before_fall.ink',
  'story/books/seventh-octave/chapters/ch06/04e_ledge_wind_chime.ink',
  'story/books/seventh-octave/chapters/ch06/05_nafanael_meeting.ink',
  'story/books/seventh-octave/chapters/ch06/05b_nafanael_wing_truth.ink',
  'story/books/seventh-octave/chapters/ch06/05c_nafanael_choice.ink',
  'story/books/seventh-octave/chapters/ch06/05d_nafanael_threshold_memories.ink',
  'story/books/seventh-octave/chapters/ch06/06_vow_bite_four.ink',
  'story/books/seventh-octave/chapters/ch06/06b_bite_chancery.ink',
  'story/books/seventh-octave/chapters/ch06/06c_bite_bells.ink',
  'story/books/seventh-octave/chapters/ch06/06d_bite_tainted.ink',
  'story/books/seventh-octave/chapters/ch06/06e_bite_akim_last_plea.ink',
  'story/books/seventh-octave/chapters/ch06/07_stone_choir.ink',
  'story/books/seventh-octave/chapters/ch06/07b_ezrael_study.ink',
  'story/books/seventh-octave/chapters/ch06/07c_ezrael_first_cut.ink',
  'story/books/seventh-octave/chapters/ch06/07d_ezrael_questions.ink',
  'story/books/seventh-octave/chapters/ch06/07e_ezrael_three_ledgers.ink',
  'story/books/seventh-octave/chapters/ch06/07f_ezrael_allies_tally.ink',
  'story/books/seventh-octave/chapters/ch06/07g_choir_lecterns.ink',
  'story/books/seventh-octave/chapters/ch06/07h_ezrael_farewell_note.ink',
  'story/books/seventh-octave/chapters/ch06/08_seventh_door_camp.ink',
  'story/books/seventh-octave/chapters/ch06/08b_vigil_and_summary.ink',
  'story/books/seventh-octave/chapters/ch06/08c_vigil_final_names.ink',
  'story/books/seventh-octave/chapters/ch07/01_upper_choir_entry.ink',
  'story/books/seventh-octave/chapters/ch07/01b_seraphim_heat_vestibule.ink',
  'story/books/seventh-octave/chapters/ch07/01c_final_bell_vibration.ink',
  'story/books/seventh-octave/chapters/ch07/01d_choir_wax_gallery.ink',
  'story/books/seventh-octave/chapters/ch07/01e_seraphim_ash_ledger.ink',
  'story/books/seventh-octave/chapters/ch07/01f_upper_choir_clock.ink',
  'story/books/seventh-octave/chapters/ch07/01g_upper_choir_silent_window.ink',
  'story/books/seventh-octave/chapters/ch07/02_council_gathering.ink',
  'story/books/seventh-octave/chapters/ch07/02b_delegation_college.ink',
  'story/books/seventh-octave/chapters/ch07/02c_delegation_powers.ink',
  'story/books/seventh-octave/chapters/ch07/02d_delegation_cherub.ink',
  'story/books/seventh-octave/chapters/ch07/02e_lower_voices_echo.ink',
  'story/books/seventh-octave/chapters/ch07/02f_del_isaiah_final.ink',
  'story/books/seventh-octave/chapters/ch07/02g_del_naomi_final.ink',
  'story/books/seventh-octave/chapters/ch07/02h_del_akim_final.ink',
  'story/books/seventh-octave/chapters/ch07/02i_del_foma_bell_cord.ink',
  'story/books/seventh-octave/chapters/ch07/02j_del_gedeon_memory.ink',
  'story/books/seventh-octave/chapters/ch07/02k_del_agafia_parcel.ink',
  'story/books/seventh-octave/chapters/ch07/02l_del_verona_tap.ink',
  'story/books/seventh-octave/chapters/ch07/02m_del_savva_last_bread.ink',
  'story/books/seventh-octave/chapters/ch07/02n_del_raphael_last_margin.ink',
  'story/books/seventh-octave/chapters/ch07/03_seraphim_furnace_core.ink',
  'story/books/seventh-octave/chapters/ch07/03b_seraphim_memory_test.ink',
  'story/books/seventh-octave/chapters/ch07/03c_final_debts_reckoning.ink',
  'story/books/seventh-octave/chapters/ch07/03d_seraphim_voices_three.ink',
  'story/books/seventh-octave/chapters/ch07/03e_seraphim_silence_walk.ink',
  'story/books/seventh-octave/chapters/ch07/03f_seraphim_old_name.ink',
  'story/books/seventh-octave/chapters/ch07/04_last_choice.ink',
  'story/books/seventh-octave/chapters/ch07/04b_last_breath_at_bell.ink',
  'story/books/seventh-octave/chapters/ch07/05a_ending_measure.ink',
  'story/books/seventh-octave/chapters/ch07/05b_ending_choir.ink',
  'story/books/seventh-octave/chapters/ch07/05c_ending_powers.ink',
  'story/books/seventh-octave/chapters/ch07/05d_ending_college.ink',
  'story/books/seventh-octave/chapters/ch07/05e_ending_tainted.ink',
  'story/books/seventh-octave/chapters/ch07/05f_ending_exodus.ink',
  'story/books/seventh-octave/chapters/ch07/05g_ending_personal.ink',
  'story/books/seventh-octave/chapters/ch07/06_book_finale_credits.ink',
];

const manifest = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'public', 'assets', 'manifest.json'), 'utf8')
);
const loreSource = fs.readFileSync(
  path.join(rootDir, 'src', 'data', 'books', 'seventhOctave.ts'),
  'utf8'
);
const codexIds = new Set([...loreSource.matchAll(/id:\s*'(oct_[^']+)'/g)].map((m) => m[1]));

const knots = new Map();
const refs = new Set(['oct_ch01_opening']);
const errors = [];
const warnings = [];
let totalWords = 0;
let totalChars = 0;
let choiceKnots = 0;
let totalOptions = 0;

for (const rel of chapterFiles) {
  const full = path.join(rootDir, rel);
  const content = fs.readFileSync(full, 'utf8');
  const parts = content.split(/^===\s+([a-zA-Z0-9_]+)\s+===/m);

  for (let i = 1; i < parts.length; i += 2) {
    const name = parts[i];
    const body = parts[i + 1];

    if (knots.has(name)) {
      errors.push(`Duplicate knot "${name}" in ${rel}`);
    }
    knots.set(name, { file: rel, body });

    for (const m of body.matchAll(/->\s*([a-zA-Z0-9_]+)/g)) {
      refs.add(m[1]);
    }

    for (const m of body.matchAll(/#\s*unlock_codex:\s*([^\r\n]+)/g)) {
      for (const id of m[1].split(',').map((s) => s.trim()).filter(Boolean)) {
        if (!codexIds.has(id)) {
          errors.push(`Unknown codex ID "${id}" in knot "${name}" (${rel})`);
        }
      }
    }

    for (const m of body.matchAll(/#\s*bg:\s*([a-zA-Z0-9_]+)/g)) {
      if (!manifest.places[m[1]]) {
        errors.push(`Unknown bg "${m[1]}" in knot "${name}" (${rel})`);
      }
    }
    for (const m of body.matchAll(/#\s*portrait:\s*([a-zA-Z0-9_]+)/g)) {
      if (!manifest.portraits[m[1]]) {
        errors.push(`Unknown portrait "${m[1]}" in knot "${name}" (${rel})`);
      }
    }
    for (const m of body.matchAll(/#\s*music:\s*([a-zA-Z0-9_]+)/g)) {
      if (!manifest.music[m[1]]) {
        errors.push(`Unknown music "${m[1]}" in knot "${name}" (${rel})`);
      }
    }

    const choiceLines = body.split('\n').filter((l) => /^\s*\+/.test(l));
    if (choiceLines.length === 0) {
      errors.push(`Dead-end knot "${name}" has no choices (${rel})`);
    }
    if (choiceLines.length > 1) choiceKnots++;
    totalOptions += choiceLines.length;

    const proseLines = body
      .split('\n')
      .map((l) => l.trim())
      .filter(
        (l) =>
          l.length > 0 &&
          !l.startsWith('//') &&
          !l.startsWith('~') &&
          !l.startsWith('#') &&
          !l.startsWith('+') &&
          !l.startsWith('-') &&
          !l.startsWith('{') &&
          !l.startsWith('}')
      );
    const prose = proseLines.join(' ');
    totalChars += prose.length;
    totalWords += prose.split(/\s+/).filter(Boolean).length;

    if (/\*/.test(prose)) {
      errors.push(`Raw markdown asterisk found in prose of "${name}" (${rel})`);
    }
    if (/(словно|будто бы|неведомая сила|древняя тайна)/i.test(prose)) {
      warnings.push(`Style cliché detected in "${name}" (${rel})`);
    }
    if (/\bра(й|я|ю|ем|йск)/i.test(prose)) {
      errors.push(`Forbidden word "рай" used in "${name}" (${rel})`);
    }
    if (/TODO|FIXME|lorem ipsum/i.test(body)) {
      errors.push(`Placeholder text found in "${name}" (${rel})`);
    }

    const opens = (body.match(/\{/g) || []).length;
    const closes = (body.match(/\}/g) || []).length;
    if (opens !== closes) {
      errors.push(`Unbalanced braces ({:${opens} vs }:${closes}) in "${name}" (${rel})`);
    }

    for (const pl of proseLines) {
      if (/\{[^}]*[^\s|]\s+\|/.test(pl) || /\}\s+[.,:;!?)]/.test(pl)) {
        errors.push(`Inline conditional trailing space before "|" or punctuation in "${name}" (${rel}): ${pl}`);
      }
    }
  }
}

for (const target of refs) {
  if (target !== 'END' && !knots.has(target)) {
    errors.push(`Dangling divert -> ${target}`);
  }
}

const unreachable = [];
for (const name of knots.keys()) {
  if (!refs.has(name)) unreachable.push(`${name} (${knots.get(name).file})`);
}
if (unreachable.length > 0) {
  errors.push(`Unreachable knots:\n  - ${unreachable.join('\n  - ')}`);
}

const varsInk = fs.readFileSync(
  path.join(rootDir, 'story', 'books', 'seventh-octave', 'state', 'variables.ink'),
  'utf8'
);
for (const m of loreSource.matchAll(/varName:\s*'([^']+)'/g)) {
  if (!varsInk.includes(`VAR ${m[1]} `)) {
    errors.push(`Lore variable "${m[1]}" missing from variables.ink`);
  }
}

console.log('=== SEVENTH OCTAVE GRAPH AUDIT (CH I–VII) ===');
console.log(`Files scanned: ${chapterFiles.length}`);
console.log(`Total knots: ${knots.size} (${choiceKnots} with multi-choice, ${totalOptions} total options)`);
console.log(`Prose volume: ${totalWords} words / ${totalChars} chars`);
console.log(`Codex entries defined: ${codexIds.size}`);
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings) console.warn('  WARN:', w);

if (errors.length > 0) {
  console.error('ERRORS:', errors.length);
  for (const e of errors) console.error('  ✗', e);
  process.exit(1);
}

assert.equal(errors.length, 0);
console.log('OCTAVE GRAPH AUDIT PASSED: 0 errors, 0 orphans, 0 dead ends, 0 forbidden words!');
