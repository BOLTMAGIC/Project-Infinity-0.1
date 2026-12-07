priority: 1;
const BLOCK_COUNT2 = 512;
const TICKS2 = 1;
const SIMPLE_ENERGY2 = 200000;
const EMPOWERED_ENERGY2 = 40000000;
let recipeCounter = 0;

MMEvents.createProcesses((event) => {
  recipeCounter = 0; // Reset counter for each event to prevent duplicates
  //#region Actually Additions Blocks
  createSimple12(
    event,
    'minecraft:iron_block',
    'actuallyadditions:enori_crystal_block'
  );
  createSimple12(
    event,
    'minecraft:lapis_block',
    'actuallyadditions:palis_crystal_block'
  );
  createSimple12(
    event,
    'minecraft:diamond_block',
    'actuallyadditions:diamatine_crystal_block'
  );
  createSimple12(
    event,
    'minecraft:coal_block',
    'actuallyadditions:void_crystal_block'
  );
  createSimple12(
    event,
    'minecraft:emerald_block',
    'actuallyadditions:emeradic_crystal_block'
  );
  createSimple12(event, 'minecraft:red_mushroom', 'minecraft:nether_wart');
  createSimple12(event, 'minecraft:sand', 'minecraft:soul_sand');
  createSimple12(
    event,
    'armorplus:frost_crystal',
    'armorplus:infused_frost_crystal'
  );

  createSimple22(
    event,
    'minecraft:iron_ingot',
    'minecraft:glowstone_dust',
    'armorplus:en_iron'
  );
  createSimple22(
    event,
    'minecraft:gold_ingot',
    'minecraft:glowstone_dust',
    'armorplus:en_gold'
  );
  createSimple22(
    event,
    'minecraft:netherite_ingot',
    'minecraft:glowstone_dust',
    'armorplus:en_netherite'
  );
  createSimple22(
    event,
    'minecraft:diamond',
    'minecraft:glowstone_dust',
    'armorplus:en_diamond'
  );

  //#region Actually Additions Empowered Blocks
  createEmpowered2(
    event,
    [
      'actuallyadditions:enori_crystal_block',
      'minecraft:stone_button',
      'minecraft:snowball',
      'minecraft:gray_dye',
      'minecraft:cobblestone',
    ],
    'actuallyadditions:empowered_enori_crystal_block'
  );

  createEmpowered2(
    event,
    [
      'actuallyadditions:restonia_crystal_block',
      'minecraft:redstone',
      'minecraft:nether_brick',
      'minecraft:red_dye',
      'minecraft:brick',
    ],
    'actuallyadditions:empowered_restonia_crystal_block'
  );

  createEmpowered2(
    event,
    [
      'actuallyadditions:palis_crystal_block',
      'minecraft:prismarine_shard',
      'minecraft:prismarine_shard',
      'minecraft:prismarine_shard',
      'minecraft:cyan_dye',
    ],
    'actuallyadditions:empowered_palis_crystal_block'
  );

  createEmpowered2(
    event,
    [
      'actuallyadditions:diamatine_crystal_block',
      'minecraft:clay_ball',
      'minecraft:clay_ball',
      'minecraft:light_blue_dye',
      'minecraft:clay',
    ],
    'actuallyadditions:empowered_diamatine_crystal_block'
  );

  createEmpowered2(
    event,
    [
      'actuallyadditions:void_crystal_block',
      'minecraft:coal',
      'minecraft:black_dye',
      'minecraft:stone',
      'minecraft:flint',
    ],
    'actuallyadditions:empowered_void_crystal_block'
  );

  createEmpowered2(
    event,
    [
      'actuallyadditions:emeradic_crystal_block',
      'minecraft:lime_dye',
      'minecraft:grass',
      'minecraft:slime_ball',
      'minecraft:oak_sapling',
    ],
    'actuallyadditions:empowered_emeradic_crystal_block'
  );

  createEmpowered2(
    event,
    [
      'enderio:double_layer_capacitor',
      'enderio:double_layer_capacitor',
      'enderio:vibrant_alloy_ingot',
      'enderio:vibrant_alloy_ingot',
      'minecraft:glowstone',
    ],
    'enderio:octadic_capacitor'
  );

  createEmpowered2(
    event,
    [
      'mekanism:dust_coal',
      'enderio:basic_capacitor',
      'enderio:basic_capacitor',
      'enderio:energetic_alloy_ingot',
      'enderio:energetic_alloy_ingot',
    ],
    'enderio:double_layer_capacitor'
  );

  createRecipe22(
    event,
    [
      { item: 'redstone_arsenal:flux_gem', count: 256 },
      { item: 'minecraft:redstone', count: 256 },
      { item: 'enderio:redstone_alloy_ingot', count: 256 },
      { item: 'extendedcrafting:redstone_ingot', count: 256 },
      { item: 'mysticalagriculture:fire_essence', count: 1024 },
    ],
    'armorplus:lava_crystal',
    256
  );

  createRecipe22(
    event,
    [
      { item: 'armorplus:en_diamond', count: 256 },
      { item: 'minecraft:lapis_lazuli', count: 256 },
      { item: 'ae2omnicells:charged_ender_ingot', count: 256 },
      { item: 'common_ore_library:platinum_ingot', count: 256 },
      { item: 'mysticalagriculture:water_essence', count: 256 },
    ],
    'armorplus:frost_crystal',
    256
  );

  createRecipe22(
    event,
    [
      { item: 'mysticalagriculture:fire_essence', count: 2560 },
      { item: 'minecraft:iron_ingot', count: 64 },
    ],
    'kubejs:fire_ingot',
    64
  );
  createRecipe22(
    event,
    [
      { item: 'mysticalagriculture:air_essence', count: 2560 },
      { item: 'minecraft:iron_ingot', count: 64 },
    ],
    'kubejs:air_ingot',
    64
  );
  createRecipe22(
    event,
    [
      { item: 'mysticalagriculture:water_essence', count: 2560 },
      { item: 'minecraft:iron_ingot', count: 64 },
    ],
    'kubejs:water_ingot',
    64
  );
  createRecipe22(
    event,
    [
      { item: 'mysticalagriculture:earth_essence', count: 2560 },
      { item: 'minecraft:iron_ingot', count: 64 },
    ],
    'kubejs:earth_ingot',
    64
  );

  createRecipe22(
    event,
    [
      { item: 'minecraft:redstone_block', count: 512 },
      { item: 'actuallyadditions:restonia_crystal_block', count: 1 },
    ],
    'actuallyadditions:restonia_crystal_block',
    512
  );

  //#region Black Lotus Botania
  createRecipe2(
    event,
    [
      'minecraft:black_dye',
      'botania:manasteel_ingot',
      'botania:mana_pearl',
      'botania:mana_diamond',
    ],
    'botania:black_lotus',
    2048
  );

  //#region EnderIO Soul Vial Recipes
  enderio_recipe12(event, 'witch', 'kubejs:filled_witch_soul_vial');
  enderio_recipe12(event, 'enderman', 'kubejs:filled_enderman_soul_vial');
  enderio_recipe12(event, 'shulker', 'kubejs:filled_shulker_soul_vial');
  enderio_recipe12(event, 'zombie', 'kubejs:filled_zombie_soul_vial');
  enderio_recipe12(event, 'villager', 'kubejs:filled_villager_soul_vial');
  enderio_recipe22(
    event,
    'kubejs:filled_witch_soul_vial',
    'enderio:ender_resonator',
    'enderio:sentient_ender'
  );
  enderio_recipe22(
    event,
    'kubejs:filled_enderman_soul_vial',
    'enderio:vibrant_crystal',
    'enderio:ender_crystal'
  );
  enderio_recipe22(
    event,
    'kubejs:filled_shulker_soul_vial',
    'enderio:vibrant_crystal',
    'enderio:prescient_crystal'
  );
  enderio_recipe22(
    event,
    'kubejs:filled_zombie_soul_vial',
    'enderio:z_logic_controller',
    'enderio:frank_n_zombie'
  );
  enderio_recipe22(
    event,
    'kubejs:filled_villager_soul_vial',
    'enderio:dark_steel_grinding_ball',
    'enderio:player_token'
  );
});

//#region Functions
// Helper: add an item or tag input depending on whether the value is a tag
function addItemInput (recipe, item, count, nbt) {
  let itemStr = item;
  if (
    typeof item === 'object' &&
    item !== null &&
    typeof item.item === 'string'
  ) {
    itemStr = item.item;
  }

  if (!itemStr) {
    console.warn(
      'addItemInput: ingredient has no item id, skipping: ' +
        String(item) +
        ' (count: ' +
        count +
        ', type: ' +
        typeof item +
        ')'
    );
    return;
  }

  let ingredient;
  if (itemStr.startsWith('#')) {
    ingredient = { type: 'mm:item', tag: itemStr.slice(1), count: count };
  } else {
    ingredient = { type: 'mm:item', item: itemStr, count: count };
    if (nbt) {
      ingredient.nbt_snbt = nbt;
      ingredient.nbt_match = 'strong';
    }
  }
  recipe.input({ type: 'mm:input/consume', ingredient: ingredient });
}

function createSimple12 (event, input, output) {
  const sanitizedOutput = output.replace(':', '_');
  event
    .create(`mm:me_2_${sanitizedOutput}_${recipeCounter++}`)
    .structureId('mm:mechanical_empowerer_structure2')
    .ticks(TICKS2)
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:item',
        item: input,
        count: BLOCK_COUNT2,
      },
    })
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:energy',
        amount: SIMPLE_ENERGY2,
      },
    })
    .output({
      type: 'mm:output/simple',
      ingredient: {
        type: 'mm:item',
        item: output,
        count: BLOCK_COUNT2,
      },
    });
}

function createSimple22 (event, input1, input2, output) {
  const sanitizedOutput = output.replace(':', '_');
  event
    .create(`mm:me_2_${sanitizedOutput}_${recipeCounter++}`)
    .structureId('mm:mechanical_empowerer_structure2')
    .ticks(TICKS2)
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:item',
        item: input1,
        count: 512,
      },
    })
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:item',
        item: input2,
        count: 4096,
      },
    })
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:energy',
        amount: SIMPLE_ENERGY2,
      },
    })
    .output({
      type: 'mm:output/simple',
      ingredient: {
        type: 'mm:item',
        item: output,
        count: 512,
      },
    });
}

function createEmpowered2 (event, inputs, output) {
  const sanitizedOutput = output.replace(':', '_');
  const recipe = event
    .create(`mm:me_empowered_2_${sanitizedOutput}_${recipeCounter++}`)
    .structureId('mm:mechanical_empowerer_structure2')
    .ticks(TICKS2);

  inputs.forEach((item) => {
    addItemInput(recipe, item, BLOCK_COUNT2);
  });

  recipe.input({
    type: 'mm:input/consume',
    ingredient: {
      type: 'mm:energy',
      amount: EMPOWERED_ENERGY2,
    },
  });

  recipe.output({
    type: 'mm:output/simple',
    ingredient: {
      type: 'mm:item',
      item: output,
      count: BLOCK_COUNT2,
    },
  });
}

function createRecipe2 (event, inputs, output, outputCount) {
  const sanitizedOutput = output.replace(':', '_');
  const recipe = event
    .create(`mm:me_empowered_2_${sanitizedOutput}_${recipeCounter++}`)
    .structureId('mm:mechanical_empowerer_structure2')
    .ticks(TICKS2);

  inputs.forEach((item) => {
    addItemInput(recipe, item, 1024);
  });

  recipe.input({
    type: 'mm:input/consume',
    ingredient: {
      type: 'mm:energy',
      amount: SIMPLE_ENERGY2,
    },
  });

  recipe.output({
    type: 'mm:output/simple',
    ingredient: {
      type: 'mm:item',
      item: output,
      count: outputCount,
    },
  });
}

function createRecipe22 (event, inputs, output, outputCount) {
  const sanitizedOutput = output.replace(':', '_');
  const recipe = event
    .create(`mm:me_empowered_2_${sanitizedOutput}_${recipeCounter++}`)
    .structureId('mm:mechanical_empowerer_structure2')
    .ticks(1);

  inputs.forEach((input) => {
    addItemInput(recipe, input.item, input.count);
  });

  recipe.input({
    type: 'mm:input/consume',
    ingredient: {
      type: 'mm:energy',
      amount: EMPOWERED_ENERGY2,
    },
  });

  recipe.output({
    type: 'mm:output/simple',
    ingredient: {
      type: 'mm:item',
      item: output,
      count: outputCount,
    },
  });
}

function enderio_recipe12 (event, input, output) {
  const sanitizedOutput = output.replace(':', '_');
  event
    .create(`mm:me_2_${sanitizedOutput}_${recipeCounter++}`)
    .structureId('mm:mechanical_empowerer_structure2')
    .ticks(TICKS2)
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:item',
        item: 'enderio:filled_soul_vial',
        count: 1,
        nbt_snbt: `{BlockEntityTag:{EntityStorage:{Entity:{id:"minecraft:${input}"}}}}`,
        nbt_match: 'weak',
      },
    })
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:energy',
        amount: 40000,
      },
    })
    .output({
      type: 'mm:output/simple',
      ingredient: {
        type: 'mm:item',
        item: output,
        count: 1,
      },
    });
}

function enderio_recipe22 (event, input1, input2, output) {
  const sanitizedOutput = output.replace(':', '_');
  event
    .create(`mm:me_2_${sanitizedOutput}_${recipeCounter++}`)
    .structureId('mm:mechanical_empowerer_structure2')
    .ticks(TICKS2)
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:item',
        item: input1,
        count: 1,
      },
    })
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:item',
        item: input2,
        count: 1,
      },
    })
    .input({
      type: 'mm:input/consume',
      ingredient: {
        type: 'mm:energy',
        amount: 400000,
      },
    })
    .output({
      type: 'mm:output/simple',
      ingredient: {
        type: 'mm:item',
        item: 'enderio:empty_soul_vial',
        count: 1,
      },
    })
    .output({
      type: 'mm:output/simple',
      ingredient: {
        type: 'mm:item',
        item: output,
        count: 1,
      },
    });
}
