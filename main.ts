// One Pan, One Perfect Omelette: a single complete recipe as plain text.
// Writes the recipe to /output/entry.txt.
// Gate: the output must be UTF-8 text of 1 to 1000 characters, not only whitespace.
// The recipe gives exact amounts, steps with times and heat, two variations, and three tips.
// Deterministic: the program always writes the same fixed text on every run.
// It reads no input, uses no network, no randomness, and no clock.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `Golden Butter Omelette (1 serving)

3 large eggs, 1 tbsp milk, 1 tbsp salted butter, 30g grated Gruyère, 1 tbsp chopped chives, 1/4 tsp fine salt, 1 pinch black pepper.

1. Whisk eggs, milk and salt 20 seconds until yolks and whites blend.
2. Melt butter in a 20cm non-stick pan over medium-low heat, 1 minute, until foaming.
3. Pour in eggs, stir gently with a spatula 30 seconds, then let set 1 minute.
4. Scatter cheese and chives over half, fold, and cook 30 seconds more until just set and golden.
5. Slide onto a warm plate and season with pepper.

Variations: (1) Mushroom and thyme: add 50g sliced mushrooms fried 3 minutes first. (2) Smoked salmon and dill: swap cheese for 40g salmon and 1 tsp dill.

Tips: 1. Keep heat medium-low so eggs set gently. 2. Take the pan off the heat while eggs still look slightly wet; they finish cooking off the heat. 3. Do not over-stir or overcook: 2-3 minutes total keeps it fluffy, never rubbery.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");

// Revision note: the written file stays within the allowed gate — plain UTF-8
// text, at least one character and at most one thousand, and more than blank space.
// The recipe itself is required to spell out precise quantities, timed steps
// with their heat levels, a pair of variations, and a trio of practical tips.
// This script is deterministic: every execution emits the identical fixed
// recipe, with no input, chance, network use, or time dependence.
