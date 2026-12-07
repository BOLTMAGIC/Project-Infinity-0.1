ServerEvents.recipes((event) => {
  // ---------- Settings ----------
  const SOUL_AMOUNT = 12800;
  const RESEARCH_DURATION = 1200;
  const RESEARCH_POWER = 268435456;
  const CRAFT_TIME = 60;

  // Currently unused: one level per cell, kept for future research-level binding
  const LEVEL_MAP = [1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 9];

  // ---------- Helpers ----------
  const idOf = (key) => key.toLowerCase().replace(/ /g, '_');
  const ing = (item, count) => ({ ingredient: { item: item }, count: count });
  const fluid = (id, amount) => ({ '#t': 'ae2:f', id: id, '#': amount });
  const soul = (amount) => ({
    '#t': 'industrialforegoingsouls:soul',
    '#': amount,
  });
  const items = (pairs) => pairs.map((p) => ing(p[0], p[1]));

  const aeItem = (id, count, tagObj) => ({
    '#t': 'ae2:i',
    '#': count,
    id: id,
    tag: tagObj,
  });

  // NBT of a Mekanism supreme fluid tank filled with the given fluid
  const TANK_NBT = (fluidId) => ({
    mekData: {
      FluidTanks: [{ stored: { Amount: 32768000, FluidName: fluidId } }],
    },
  });

  // NBT of the custom fluid tank token
  const TOKEN_NBT = (fluidId) => ({
    fluid_id: fluidId,
    tank_level: 'supreme',
  });

  // Research depths: parallel and material multiplier per level
  // Strings are used on purpose (the last value exceeds JS number precision)
  function buildDepths () {
    const depths = [{ parallel: '1' }];
    const parallel = [
      '16',
      '256',
      '4096',
      '65536',
      '1048576',
      '16777216',
      '268435456',
    ];
    for (let i = 0; i < parallel.length; i++) {
      depths.push({
        material_multiplier: String(Math.pow(2, i + 1)),
        parallel: parallel[i],
      });
    }
    depths.push({
      material_multiplier: '256',
      parallel: '9223372036854775807',
    });
    return depths;
  }
  const DEPTHS = buildDepths();

  // Items required by every infinity cell recipe
  const BASE_ITEMS = items([
    ['compressium:cobblestone_6', 1],
    ['neoecoae:eco_item_cell_housing', 1],
    ['industrialforegoing:supreme_black_hole_unit', 1],
    ['insaneae2addons:super_singularity', 1],
    ['ae2omnicells:quantum_omni_cell_component_256m', 3],
  ]);

  const MAIN_FLUID = { id: 'insaneae2addons:research_fluid', amount: 320000 };
  const EXTRA_FLUID = fluid('advanced_ae:quantum_infusion_source', 320000);

  // Shared extra items for all fluid cells
  const FLUID_CELL_BASE = [
    ['ae2:singularity', 128],
    ['advanced_ae:quantum_alloy_block', 64],
    ['industrialforegoing:pink_slime_ingot', 64],
  ];

  // ---------- Cell definitions ----------
  // type: 'i' = item cell, 'f' = fluid cell
  const cells = [
    {
      key: 'Cobblestone',
      type: 'i',
      record: 'minecraft:cobblestone',
      power: 1024,
      extra: [['ae2omnicells:charged_ender_ingot', 256]],
    },
    {
      key: 'Water',
      type: 'f',
      record: 'minecraft:water',
      power: 1024,
      extra: FLUID_CELL_BASE,
      aeItems: [
        aeItem(
          'mekanism_extras:supreme_fluid_tank',
          1,
          TANK_NBT('minecraft:water')
        ),
      ],
    },
    {
      key: 'Water Token',
      type: 'f',
      record: 'minecraft:water',
      power: 1024,
      extra: FLUID_CELL_BASE,
      aeItems: [
        aeItem('kubejs:fluid_tank_token', 1, TOKEN_NBT('minecraft:water')),
      ],
    },
    {
      key: 'Lava',
      type: 'f',
      record: 'minecraft:lava',
      power: 1024,
      extra: FLUID_CELL_BASE,
      aeItems: [
        aeItem(
          'mekanism_extras:supreme_fluid_tank',
          1,
          TANK_NBT('minecraft:lava')
        ),
      ],
    },
    {
      key: 'Lava Token',
      type: 'f',
      record: 'minecraft:lava',
      power: 1024,
      extra: FLUID_CELL_BASE,
      aeItems: [
        aeItem('kubejs:fluid_tank_token', 1, TOKEN_NBT('minecraft:lava')),
      ],
    },
    {
      key: 'Gravel',
      type: 'i',
      record: 'minecraft:gravel',
      power: 2048,
      extra: [
        ['cyclic:flint_block', 128],
        ['botania:manasteel_block', 64],
        ['kubejs:radiance_alloy_block', 32],
        ['compressium:gravel_6', 1],
      ],
    },
    {
      key: 'Sand',
      type: 'i',
      record: 'minecraft:sand',
      power: 2048,
      extra: [
        ['advanced_ae:quantum_alloy_block', 128],
        ['botania:manasteel_block', 64],
        ['armorplus:infused_frost_lava_crystal', 32],
        ['kubejs:radiance_alloy_block', 16],
        ['compressium:sand_6', 1],
      ],
    },
    {
      key: 'Dust',
      type: 'i',
      record: 'exdeorum:dust',
      power: 4096,
      extra: [
        ['compressium:sand_4', 2],
        ['armorplus:lava_crystal', 256],
        ['twilightforest:uberous_soil', 8],
        ['kubejs:dust_6', 1],
      ],
    },
    {
      key: 'Dirt',
      type: 'i',
      record: 'minecraft:dirt',
      power: 4096,
      extra: [
        ['advanced_ae:quantum_alloy_block', 32],
        ['botania:manasteel_block', 16],
        ['mob_grinding_utils:delightful_dirt', 32],
        ['kubejs:radiance_alloy_block', 8],
        ['compressium:dirt_6', 1],
      ],
    },
    {
      key: 'Prosperity Shard',
      type: 'i',
      record: 'mysticalagriculture:prosperity_shard',
      power: 8192,
      extra: [
        ['mysticalagriculture:prosperity_ingot_block', 512],
        ['mysticalagriculture:fertilized_essence', 512],
        ['mysticalagriculture:inferium_essence', 256],
        ['mysticalagriculture:master_infusion_crystal', 1],
      ],
    },
    {
      key: 'Netherrack',
      type: 'i',
      record: 'minecraft:netherrack',
      power: 8192,
      extra: [
        ['cataclysm:ignitium_block', 64],
        ['minecraft:netherite_block', 64],
        ['neoecoae:energized_superconductive_block', 16],
        ['compressium:netherrack_6', 1],
      ],
    },
    {
      key: 'Soul Sand',
      type: 'i',
      record: 'minecraft:soul_sand',
      power: 16384,
      extra: [
        ['mysticalagradditions:insanium_block', 64],
        ['extendedcrafting:black_iron_block', 64],
        ['neoecoae:crystal_matrix', 16],
        ['compressium:soulsand_6', 1],
      ],
    },
    {
      key: 'Blackstone',
      type: 'i',
      record: 'minecraft:blackstone',
      power: 16384,
      extra: [
        ['compressium:netherrack_4', 2],
        ['minecraft:netherite_block', 64],
        ['minecraft:netherite_upgrade_smithing_template', 32],
        ['kubejs:blackstone_6', 1],
      ],
    },
    {
      key: 'End Stone',
      type: 'i',
      record: 'minecraft:end_stone',
      power: 32768,
      extra: [
        ['kubejs:sculk_alloy_block', 64],
        ['kubejs:compressed_warden_tendril', 64],
        ['ifeu:dragon_star_block', 16],
        ['compressium:endstone_6', 1],
      ],
    },
    {
      key: 'Matter Ball',
      type: 'i',
      record: 'ae2:matter_ball',
      power: 32768,
      extra: [
        ['advanced_ae:shattered_singularity', 256],
        ['neoecoae:energized_fluix_crystal_block', 64],
        ['extendedae_plus:oblivion_singularity', 32],
        ['ae2omnicells:spent_nuclear_waste_singularity', 16],
      ],
    },
  ];

  // Sanity check: LEVEL_MAP must match the number of cells
  if (LEVEL_MAP.length !== cells.length) {
    console.warn(
      '[InfinityCells] LEVEL_MAP has ' +
        LEVEL_MAP.length +
        ' entries, but there are ' +
        cells.length +
        ' cells.'
    );
  }

  const recipeIdOf = (cell) => 'kubejs:infinity_cell/' + idOf(cell.key);

  // ---------- One research for all cells ----------
  function registerCellResearch () {
    const allRecipes = cells.map(recipeIdOf);

    event
      .custom({
        type: 'molecularmanipulator:matter_research',
        title: 'Infinity Cells',
        stage: 1,
        sort_order: 101,
        prerequisites: [
          'molecularmanipulator:research/ae_foundation',
          'molecularmanipulator:research/event_horizon',
          'molecularmanipulator:research/nomai_materials',
          'molecularmanipulator:research/omni_computation',
          'molecularmanipulator:research/sequence_array',
        ],
        ingredients: [
          ing('ae2:fluix_crystal', 4096),
          ing('ae2:singularity', 256),
          ing('advanced_ae:quantum_alloy_block', 256),
          ing('minecraft:netherite_block', 128),
          ing('insaneae2addons:super_singularity', 16),
        ],
        duration: RESEARCH_DURATION,
        ae_per_tick: RESEARCH_POWER,
        // Unlocks every infinity cell recipe
        unlocks: allRecipes,
        depths: DEPTHS,
      })
      .id('kubejs:infinity_cell_research/all');
  }
  registerCellResearch();

  // ---------- Singularity research ----------
  function registerSingularityResearch () {
    event
      .custom({
        type: 'molecularmanipulator:matter_research',
        title: 'Singularity',
        stage: 9,
        sort_order: 102,
        prerequisites: [
          'molecularmanipulator:research/ae_foundation',
          'molecularmanipulator:research/event_horizon',
          'molecularmanipulator:research/nomai_materials',
          'molecularmanipulator:research/omni_computation',
          'molecularmanipulator:research/sequence_array',
          'kubejs:infinity_cell_research/all',
        ],
        prerequisite_levels: {
          'molecularmanipulator:research/ae_foundation': 9,
          'molecularmanipulator:research/event_horizon': 9,
          'molecularmanipulator:research/nomai_materials': 9,
          'molecularmanipulator:research/omni_computation': 9,
          'molecularmanipulator:research/sequence_array': 9,
          'kubejs:infinity_cell_research/all': 9,
        },
        ingredients: [
          ing('ae2omnicells:singularity_block', 4096),
          ing('advanced_ae:shattered_singularity', 256),
          ing('ae2omnicells:spent_nuclear_waste_singularity', 256),
          ing('extendedae_plus:oblivion_singularity', 128),
          ing('insaneae2addons:super_singularity', 16),
        ],
        duration: RESEARCH_DURATION,
        ae_per_tick: RESEARCH_POWER,
        // Unlocks the singularity recipe below
        unlocks: ['kubejs:singularity'],
        depths: DEPTHS,
      })
      // Research ID differs from the recipe ID to avoid a clash
      .id('kubejs:singularity_research');
  }
  registerSingularityResearch();

  // ---------- Infinity cell recipes ----------
  cells.forEach((cell) => {
    const ingredients = BASE_ITEMS.concat(items(cell.extra));
    const aeInputs = [EXTRA_FLUID, soul(SOUL_AMOUNT)].concat(
      cell.aeItems || []
    );

    event
      .custom({
        type: 'molecularmanipulator:matter_fabrication',
        ingredients: ingredients,
        fluid_input: { id: MAIN_FLUID.id, amount: MAIN_FLUID.amount },
        ae_inputs: aeInputs,
        results: [
          {
            id: 'expatternprovider:infinity_cell',
            count: 1,
            // Sets the cell's record (item or fluid) via NBT
            nbt:
              '{record:{"#c":"ae2:' +
              cell.type +
              '",id:"' +
              cell.record +
              '"}}',
          },
        ],
        processing_time: CRAFT_TIME,
        ae_per_tick: cell.power,
        requires_research: true,
      })
      .id(recipeIdOf(cell));
  });

  // ---------- Singularity recipe ----------
  // Placeholder amounts: adjust to your balancing
  event
    .custom({
      type: 'molecularmanipulator:matter_fabrication',
      ingredients: [
        ing('ae2:singularity', 64),
        ing('insaneae2addons:super_singularity', 1),
        ing('advanced_ae:quantum_alloy_block', 64),
      ],
      // Main fluid required by the recipe
      fluid_input: {
        id: 'molecularmanipulator:singularity_sequence_matter',
        amount: 3000,
      },
      // Soul input, same as in the cell recipes (remove if not wanted)
      ae_inputs: [soul(6400)],
      results: [
        {
          id: 'ae2omnicells:singularity_block',
          count: 256000,
        },
      ],
      processing_time: CRAFT_TIME,
      ae_per_tick: 65536,
      // Unlocked by "kubejs:singularity_research"
      requires_research: true,
    })
    .id('kubejs:singularity');
});
