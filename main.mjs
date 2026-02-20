import { utils, prototypes, constants, pos } from "./headers.mjs";

export function loop() {
  const allyCreep = utils.getObjectsByPrototype(prototypes.Creep).find(object => object.my);
  if (!allyCreep.store[constants.RESOURCE_ENERGY]) {
    const neutralContainer = utils.findClosestByPath(allyCreep, utils.getObjectsByPrototype(prototypes.StructureContainer));
    if (allyCreep.withdraw(neutralContainer, constants.RESOURCE_ENERGY) == constants.ERR_NOT_IN_RANGE) {
      allyCreep.moveTo(neutralContainer);
    }
  } else {
    const allyConstructionSite = utils.getObjectsByPrototype(prototypes.ConstructionSite).find(object => object.my);
    if (!allyConstructionSite) {
      utils.createConstructionSite(pos.getPosition(50, 55), prototypes.StructureTower);
    } else {
      if (allyCreep.build(allyConstructionSite) == constants.ERR_NOT_IN_RANGE) {
        allyCreep.moveTo(allyConstructionSite);
      }
    }
  }
}
