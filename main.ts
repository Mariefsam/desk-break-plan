import { mkdirSync, writeFileSync } from "node:fs";

// Seven-Day Desk-Break Plan: one 5-minute routine per day, no equipment,
// at your desk. Written to /output/entry.txt (must be 1-1000 chars).
const plan = `7-DAY DESK-BREAK PLAN - 5 min a day, no equipment, at your desk. Stop any move that hurts.

Day 1 - Eyes (10:30): Look 20 ft away, 20 sec. Blink slowly 10x. Eye rolls, 5x each way. Breathe in 4, out 6, 3x.
Day 2 - Neck (11:00): Ear to shoulder, 15 sec each side. Chin tucks, 8x. Slow half-circles, 4x each way. 3 slow breaths.
Day 3 - Shoulders (14:00): Shoulder rolls, 10x each way. Squeeze shoulder blades 5 sec, 5x. Arms overhead, 15 sec. 3 deep breaths.
Day 4 - Back (10:30): Seated twist, 15 sec each side. Arch and round back, 5x. Stand, reach up, 15 sec. 3 slow breaths.
Day 5 - Hands (15:00): Wrist circles, 10x each way. Spread fingers, hold 5 sec, 5x. Prayer stretch, 15 sec. 3 slow breaths.
Day 6 - Posture (11:00): Sit tall, chin tuck, hold 5 sec, 5x. Squeeze shoulder blades 5 sec, 5x. Stand, march 30 sec. 3 deep breaths.
Day 7 - Full reset (14:30): Neck half-circles, 4x each way. Shoulder rolls, 10x. Seated twist, 15 sec each side. Look away, 20 sec. 5 slow breaths, in 4, out 6.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
console.log(`Wrote /output/entry.txt (${plan.length} chars)`);
