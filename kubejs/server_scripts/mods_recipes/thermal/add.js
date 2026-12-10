ServerEvents.recipes((event) => {
  event
    .shapeless('thermal:steel_ingot', [
      'minecraft:iron_ingot',
      'minecraft:coal',
      'minecraft:coal',
      'minecraft:coal',
      'minecraft:coal',
      '#kubejs:hammers_with_durability',
    ])
    .damageIngredient('#kubejs:hammers_with_durability', 1);

  event
    .shapeless('thermal:steel_block', [
      'minecraft:iron_block',
      'minecraft:coal_block',
      'minecraft:coal_block',
      'minecraft:coal_block',
      'minecraft:coal_block',
      '#kubejs:hammers_with_no_durability',
    ])
    .keepIngredient('#kubejs:hammers_with_no_durability');

  event.recipes.thermal
    .crucible(
      Fluid.of('mob_grinding_utils:fluid_xp', 50),
      'actuallyadditions:solidified_experience'
    )
    .id('thermal:solidified_experience_to_xp');

  event.recipes.thermal
    .press('kubejs:infinity_5', '9x kubejs:infinity_4')
    .id('kubejs:infinity_5_2');

  event.recipes.thermal.pulverizer(
    'kubejs:azure_electrum_dust',
    'kubejs:azure_electrum_ingot'
  );
  event.recipes.thermal.pulverizer(
    'kubejs:blaze_gold_dust',
    'kubejs:blaze_gold_ingot'
  );
  event.recipes.thermal.pulverizer(
    'kubejs:azure_silver_dust',
    'kubejs:azure_silver_ingot'
  );

  event.recipes.thermal.pulverizer(
    'draconicevolution:draconium_dust',
    'draconicevolution:draconium_ingot'
  );

  const ingots = [
    'common_ore_library:cobalt_ingot',
    'common_ore_library:iridium_ingot',
    'common_ore_library:platinum_ingot',
    'common_ore_library:tungsten_ingot',
    'common_ore_library:zinc_ingot',
    'common_ore_library:brass_ingot',
    'common_ore_library:manyullyn_ingot',
    'common_ore_library:aluminum_ingot',
  ];

  const plates = [
    'common_ore_library:cobalt_plate',
    'common_ore_library:iridium_plate',
    'common_ore_library:platinum_plate',
    'common_ore_library:tungsten_plate',
    'common_ore_library:zinc_plate',
    'common_ore_library:brass_plate',
    'common_ore_library:manyullyn_plate',
    'common_ore_library:aluminum_plate',
  ];

  for (let i = 0; i < ingots.length; i++) {
    event.recipes.thermal.press(plates[i], ingots[i]);
  }
});
