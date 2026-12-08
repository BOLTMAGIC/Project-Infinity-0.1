ServerEvents.recipes((event) => {
  create3x3(event, 'mekanism:creative_energy_cube', [
    'evolvedmekanism:alloy_creative',
    'evolvedmekanism:creative_control_circuit',
    'evolvedmekanism:alloy_creative',
    'mekanism_extras:infinite_energy_cube',
    'minecraft:nether_star',
    'mekanism_extras:infinite_energy_cube',
    'evolvedmekanism:alloy_creative',
    'evolvedmekanism:creative_control_circuit',
    'evolvedmekanism:alloy_creative',
  ]);

  create3x3(event, 'mekanism:chargepad', [
    'minecraft:polished_blackstone_pressure_plate',
    'minecraft:polished_blackstone_pressure_plate',
    'minecraft:polished_blackstone_pressure_plate',
    'minecraft:polished_blackstone_pressure_plate',
    'minecraft:polished_blackstone_pressure_plate',
    'minecraft:polished_blackstone_pressure_plate',
    'thermal:steel_ingot',
    'mekanism:energy_tablet',
    'thermal:steel_ingot',
  ]);

  create3x3(event, 'mekanism:module_gravitational_modulating_unit', [
    'mekanism:alloy_atomic',
    'minecraft:nether_star',
    'mekanism:alloy_atomic',
    'mekanism:ultimate_induction_provider',
    'mekanism:module_base',
    'mekanism:ultimate_induction_provider',
    'mekanism:pellet_antimatter',
    'kubejs:infinity_4',
    'mekanism:pellet_antimatter',
  ]);

  create3x3(event, 'mekanism:basic_induction_cell', [
    'mekanism:dust_lithium',
    'mekanism:energy_tablet',
    'mekanism:dust_lithium',
    'mekanism:energy_tablet',
    'mekanism:basic_energy_cube',
    'mekanism:energy_tablet',
    'mekanism:dust_lithium',
    'mekanism:energy_tablet',
    'mekanism:dust_lithium',
  ]);

  create3x3(event, 'mekanism:basic_induction_provider', [
    'mekanism:dust_lithium',
    'mekanism:basic_control_circuit',
    'mekanism:dust_lithium',
    'mekanism:basic_control_circuit',
    'mekanism:basic_energy_cube',
    'mekanism:basic_control_circuit',
    'mekanism:dust_lithium',
    'mekanism:basic_control_circuit',
    'mekanism:dust_lithium',
  ]);
});
