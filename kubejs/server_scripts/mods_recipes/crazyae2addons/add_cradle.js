ServerEvents.recipes((event) => {
  //Infinity 9 Block
  event
    .custom({
      type: 'insaneae2addons:cradle',
      result_block: 'kubejs:infinity_9_block',
      preview_nbt: 'kubejs:infinity_9_structure.nbt',
      pattern: {
        symbols: {
          A: ['minecraft:crying_obsidian'],
          B: ['kubejs:empowered_super_block'],
          C: ['advancednetherite:netherite_diamond_block'],
          D: ['ae2omnicells:ender_ingot_block'],
          E: ['botanicalextramachinery:saffron_dragonstone_block'],
          F: ['advanced_ae:quantum_alloy_block'],
          G: ['ae2omnicells:singularity_block'],
          H: ['kubejs:infinity_8_block'],
        },
        layers: [
          ['A A A A A', 'A B B B A', 'A B B B A', 'A B B B A', 'A A A A A'],
          ['E E F E E', 'E E D E E', 'F D G D F', 'E E D E E', 'E E F E E'],
          ['C C F C C', 'C C D C C', 'F D H D F', 'C C D C C', 'C C F C C'],
          ['E E F E E', 'E E D E E', 'F D G D F', 'E E D E E', 'E E F E E'],
          ['A A A A A', 'A B B B A', 'A B B B A', 'A B B B A', 'A A A A A'],
        ],
      },
    })
    .id('kubejs:ae2/crazy_entropy_cradle/infinity_9_block');

  //Spawner Extractor Recipe
  event
    .custom({
      type: 'insaneae2addons:cradle',
      result_block: 'insaneae2addons:spawner_extractor_controller',
      preview_nbt: 'kubejs:spawner_extractor_recipe.nbt',
      pattern: {
        symbols: {
          A: ['insaneae2addons:spawner_extractor_wall'],
          B: ['minecraft:obsidian'],
          C: ['insaneae2addons:energy_storage_256m'],
          D: ['minecraft:iron_block'],
          E: ['extendedcrafting:nether_star_block'],
          F: ['botanicalextramachinery:saffron_dragonstone_block'],
          G: ['ae2:fluix_block'],
          H: ['voidminers:rosarium_block'],
        },
        layers: [
          ['A A A A A', 'A B B B A', 'A B C B A', 'A B B B A', 'A A A A A'],
          ['A B B B A', 'B D D D B', 'B D E D B', 'B D D D B', 'A B B B A'],
          ['A B C B A', 'B F G F B', 'C G H G C', 'B F G F B', 'A B C B A'],
          ['A B B B A', 'B D D D B', 'B D E D B', 'B D D D B', 'A B B B A'],
          ['A A A A A', 'A B B B A', 'A B C B A', 'A B B B A', 'A A A A A'],
        ],
      },
    })
    .id('kubejs:ae2/crazy_entropy_cradle/spawner_extractor_controller');

  //CompactMachines Maxmium Block
  event
    .custom({
      type: 'insaneae2addons:cradle',
      result_block: 'compactmachines:machine_maximum',
      preview_nbt: 'kubejs:compactmachines_maximum_structure.nbt',
      pattern: {
        symbols: {
          A: ['evolvedmekanism:block_alloy_singular'],
          B: ['extendedcrafting:enhanced_ender_ingot_block'],
          C: ['kubejs:spectrum_alloy_block'],
          D: ['enderio:vibrant_alloy_block'],
          E: ['mysticalagradditions:insanium_ingot_block'],
          F: ['compactmachines:wall'],
          G: ['ae2:fluix_block'],
          H: ['justdirethings:eclipsealloy_block'],
          I: ['kubejs:compressed_slate'],
          J: ['kubejs:empowered_super_block'],
        },
        layers: [
          ['A B B B A', 'B D E D B', 'B E D E B', 'B D E D B', 'A B B B A'],
          ['F F F F F', 'F G G G F', 'F G G G F', 'F G G G F', 'F F F F F'],
          ['F F F F F', 'F H I H F', 'F I J I F', 'F H I H F', 'F F F F F'],
          ['F F F F F', 'F G G G F', 'F G G G F', 'F G G G F', 'F F F F F'],
          ['C B B B C', 'B D E D B', 'B E D E B', 'B D E D B', 'C B B B C'],
        ],
      },
    })
    .id('kubejs:ae2/crazy_entropy_cradle/compactmachines_maximum');

  //Blood Altar Tier Card 3 Block
  event
    .custom({
      type: 'insaneae2addons:cradle',
      result_block: 'kubejs:blood_altar_tier_card_3_block',
      preview_nbt: 'kubejs:blood_altar_tier_card_3_block_structure.nbt',
      pattern: {
        symbols: {
          A: ['bloodmagic:altarcapacityrune'],
          B: ['bloodmagic:blankrune'],
          D: ['bloodmagic:speedrune'],
          E: ['bloodmagic:largebloodstonebrick'],
          F: ['bloodmagic:dungeon_metal'],
          G: ['kubejs:blood_infused_blood_altar_tier_card_2_block'],
        },
        layers: [
          ['A A B A A', 'A B E B A', 'B E E E B', 'A B E B A', 'A A B A A'],
          ['A B E B A', 'B F F F B', 'E F F F E', 'B F F F B', 'A B E B A'],
          ['B E E E B', 'E F F F E', 'E F G F E', 'E F F F E', 'B E E E B'],
          ['D B E B D', 'B F F F B', 'E F F F E', 'B F F F B', 'D B E B D'],
          ['D D B D D', 'D B E B D', 'B E E E B', 'D B E B D', 'D D B D D'],
        ],
      },
    })
    .id('kubejs:ae2/crazy_entropy_cradle/blood_altar_tier_card_3_block');

  //Blood Altar Tier Card 4 Block
  event
    .custom({
      type: 'insaneae2addons:cradle',
      result_block: 'kubejs:blood_altar_tier_card_4_block',
      preview_nbt: 'kubejs:blood_altar_tier_card_4_block_structure.nbt',
      pattern: {
        symbols: {
          A: ['bloodmagic:altarcapacityrune2'],
          B: ['bloodmagic:blankrune'],
          D: ['bloodmagic:speedrune2'],
          E: ['bloodmagic:largebloodstonebrick'],
          F: ['bloodmagic:dungeon_metal'],
          G: ['kubejs:blood_infused_blood_altar_tier_card_3_block'],
        },
        layers: [
          ['A A B A A', 'A B E B A', 'B E E E B', 'A B E B A', 'A A B A A'],
          ['A B E B A', 'B F F F B', 'E F F F E', 'B F F F B', 'A B E B A'],
          ['B E E E B', 'E F F F E', 'E F G F E', 'E F F F E', 'B E E E B'],
          ['D B E B D', 'B F F F B', 'E F F F E', 'B F F F B', 'D B E B D'],
          ['D D B D D', 'D B E B D', 'B E E E B', 'D B E B D', 'D D B D D'],
        ],
      },
    })
    .id('kubejs:ae2/crazy_entropy_cradle/blood_altar_tier_card_4_block');

  //Blood Altar Tier Card 5 Block
  event
    .custom({
      type: 'insaneae2addons:cradle',
      result_block: 'kubejs:blood_altar_tier_card_5_block',
      preview_nbt: 'kubejs:blood_altar_tier_card_5_block_structure.nbt',
      pattern: {
        symbols: {
          A: ['bloodmagic:altarcapacityrune2'],
          B: ['bloodmagic:blankrune'],
          D: ['bloodmagic:speedrune2'],
          E: ['bloodmagic:largebloodstonebrick'],
          F: ['kubejs:compressed_hellforgedparts'],
          G: ['kubejs:blood_infused_blood_altar_tier_card_4_block'],
        },
        layers: [
          ['A A B A A', 'A B E B A', 'B E E E B', 'A B E B A', 'A A B A A'],
          ['A B E B A', 'B F F F B', 'E F F F E', 'B F F F B', 'A B E B A'],
          ['B E E E B', 'E F F F E', 'E F G F E', 'E F F F E', 'B E E E B'],
          ['D B E B D', 'B F F F B', 'E F F F E', 'B F F F B', 'D B E B D'],
          ['D D B D D', 'D B E B D', 'B E E E B', 'D B E B D', 'D D B D D'],
        ],
      },
    })
    .id('kubejs:ae2/crazy_entropy_cradle/blood_altar_tier_card_5_block');
});
