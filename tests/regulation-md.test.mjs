import test from "node:test";
import assert from "node:assert/strict";
import { parsePaste } from "../server/paste.mjs";
import { analyze } from "../server/analysis.mjs";
import { calculatePair, speciesName } from "../server/engine.mjs";
import { ladderSets } from "../server/sources.mjs";
import { displaySpecies, spriteCandidates } from "../shared/sprites.mjs";

test("M-D Assault Vest ladder sets calculate both directions against Regieleki", () => {
  const team = parsePaste("Regieleki\nAbility: Transistor\n- Thunderbolt");
  const sets = ladderSets({
    selected_pokemon: "Rillaboom",
    is_champions_game: true,
    items_list: [["Assault Vest"]],
    abilities_list: [["Grassy Surge"]],
    natures_list: [["Adamant"]],
    moves_list: [["Wood Hammer"]],
    spreads_list: [["32/32/0/0/2/0", "50"]],
  });
  const cell = analyze(team, [{ species: "Rillaboom", sets }])[0].cells[0];
  assert.ok(cell.out.maxPercent > 0 && cell.incoming.maxPercent > 0);
  assert.equal(cell.coverage, 50);
});

test("M-D Tatsugiri forms use Special Order and form-specific artwork", () => {
  for (const [i, name] of [
    "Tatsugiri",
    "Tatsugiri-Droopy",
    "Tatsugiri-Stretchy",
  ].entries()) {
    const [set] = parsePaste(name + " @ Tatsugirinite\n- Draco Meteor");
    const { teamStats } = calculatePair(set, {
      species: "Heatran",
      moves: ["Heat Wave"],
    });
    assert.equal(teamStats.name, "Mega Tatsugiri");
    assert.equal(teamStats.boosts.sa, 1);
    const sprite = displaySpecies(set, { Tatsugirinite: "Mega Tatsugiri" });
    assert.ok(spriteCandidates(sprite)[0].endsWith(10322 + i + ".png"));
  }
  assert.equal(speciesName("Greninja-Bond"), "Greninja-Bond");
});
