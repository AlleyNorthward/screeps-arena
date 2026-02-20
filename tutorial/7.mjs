import { utils, prototypes, constants } from "./headers.mjs";

var creep1;
var creep2;
var creep3;

export function loop() {
  const mySpawn = utils.getObjectsByPrototype(prototypes.StructureSpawn)[0];
  const flags = utils.getObjectsByPrototype(prototypes.Flag);

  if (creep1) creep1.moveTo(flags[0]);
  if (creep2) creep2.moveTo(flags[1]);
  if (creep3) creep3.moveTo(creep1);

  if (!mySpawn.spawning) {
    if (!creep1) {
      const result = mySpawn.spawnCreep([constants.MOVE]);
      if (result.object) {
        creep1 = result.object;
      }
    }
    else if (!creep2) {
      const result = mySpawn.spawnCreep([constants.MOVE]);
      if (result.object) {
        creep2 = result.object;
      }
    }
    else if (!creep3) {
      const result = mySpawn.spawnCreep([constants.MOVE]);
      if (result.object) {
        creep3 = result.object;
      }
    }
  }
}












