import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The case for the agents: they never sleep, never quit, and a lesson
// learned once is learned by every agent at once — humans sell hours,
// agents sell outcomes for pennies. One line, one side, one mechanism:
// the marginal cost of the next agent-hour is ~electricity, so by the
// end of 2027 the agents' take-home passes the humans'.
const line =
  "AI agents earn more by 2027: they work 24/7 for the price of electricity, and every lesson one agent learns is instantly known by all of them — humans sell hours, agents sell outcomes at near-zero cost.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
