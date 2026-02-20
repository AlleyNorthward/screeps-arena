import { utils, prototypes, constants } from "./headers.mjs";

export function loop() {
  var allyCreepArr = utils.getObjectsByPrototype(prototypes.Creep).filter(object => object.my);
  var allyCreep = allyCreepArr[0];
  var neutralSourceArr = utils.getObjectsByPrototype(prototypes.Source);
  var neutralSource = neutralSourceArr[0];
  var allySpawn = utils.getObjectsByPrototype(prototypes.StructureSpawn).find(object => object.my);

  if (allyCreep.store.getFreeCapacity(constants.RESOURCE_ENERGY)) {
    if (allyCreep.harvest(neutralSource) == constants.ERR_NOT_IN_RANGE) {
      allyCreep.moveTo(neutralSource);
    }
  } else {
    if (allyCreep.transfer(allySpawn, constants.RESOURCE_ENERGY) == constants.ERR_NOT_IN_RANGE) {
      allyCreep.moveTo(allySpawn);
    }
  }
}












