ServerEvents.recipes((event) => {
  //Mekanism Extra Upgrade Creative
  event
    .custom({
      type: 'extendedcrafting:shaped_table',
      pattern: [
        'ABCDEBF',
        'BGHGHGB',
        'IHJKLHM',
        'DGNOPGD',
        'MHLQJHI',
        'BGHGHGB',
        'FBEDCBA',
      ],
      key: {
        A: {
          item: 'mekanism:upgrade_speed',
        },
        B: {
          item: 'mekanism_extras:upgrade_stack',
        },
        C: {
          item: 'mekanism:upgrade_muffling',
        },
        D: {
          item: 'mekanism_extras:ingot_naquadah',
        },
        E: {
          item: 'mekanism:upgrade_gas',
        },
        F: {
          item: 'mekanism:upgrade_energy',
        },
        G: {
          item: 'mekanism_extras:alloy_spectrum',
        },
        H: {
          item: 'evolvedmekanism:alloy_exoversal',
        },
        I: {
          item: 'mekanism:upgrade_anchor',
        },
        J: {
          item: 'mekanism_extras:infinite_tier_installer',
        },
        K: {
          type: 'forge:partial_nbt',
          item: 'mekanism_extras:supreme_fluid_tank',
          count: 1,
          nbt: '{mekData:{FluidTanks:[{Tank:0b,stored:{Amount:32768000,FluidName:"mekanism_extras:polonium_containing_solution"}}]}}'
        },
        L: {
          item: 'mekanism_extras:cosmic_tier_installer',
        },
        M: {
          item: 'mekanism:upgrade_stone_generator',
        },
        N: {
          type: 'forge:partial_nbt',
          item: 'mekanism:ultimate_fluid_tank',
          count: 1,
          nbt: '{mekData:{FluidTanks:[{Tank:0b,stored:{Amount:256000,FluidName:"mekanism:hydrogen_chloride"}}]}}'
        },
        O: {
          type: 'forge:partial_nbt',
          item: 'mekanism:ultimate_fluid_tank',
          count: 1,
          nbt: '{mekData:{FluidTanks:[{Tank:0b,stored:{Amount:256000,FluidName:"mekanismgenerators:fusion_fuel"}}]}}'
        },
        P: {
          type: 'forge:partial_nbt',
          item: 'mekanism:ultimate_fluid_tank',
          count: 1,
          nbt: '{mekData:{FluidTanks:[{Tank:0b,stored:{Amount:256000,FluidName:"mekanism_extras:naquadah_hexafluoride"}}]}}'
        },
        Q: {
          type: 'forge:partial_nbt',
          item: 'mekanism_extras:supreme_fluid_tank',
          count: 1,
          nbt: '{mekData:{FluidTanks:[{Tank:0b,stored:{Amount:32768000,FluidName:"mekanism:sodium"}}]}}'
        },
      },
      result: {
        item: 'mekanism_extras:upgrade_creative',
      },
    })
    .id('mekanism_extras:upgrade_creative1');

  event
    .custom({
      type: 'extendedcrafting:shaped_table',
      pattern: [
        'ABCDEBF',
        'BGHGHGB',
        'IHJKLHM',
        'DGNOPGD',
        'MHLQJHI',
        'BGHGHGB',
        'FBEDCBA',
      ],
      key: {
        A: {
          item: 'mekanism:upgrade_speed',
        },
        B: {
          item: 'mekanism_extras:upgrade_stack',
        },
        C: {
          item: 'mekanism:upgrade_muffling',
        },
        D: {
          item: 'mekanism_extras:ingot_naquadah',
        },
        E: {
          item: 'mekanism:upgrade_gas',
        },
        F: {
          item: 'mekanism:upgrade_energy',
        },
        G: {
          item: 'mekanism_extras:alloy_spectrum',
        },
        H: {
          item: 'evolvedmekanism:alloy_exoversal',
        },
        I: {
          item: 'mekanism:upgrade_anchor',
        },
        J: {
          item: 'mekanism_extras:infinite_tier_installer',
        },
        K: {
          type: 'forge:partial_nbt',
          item: 'kubejs:fluid_tank_token',
          count: 1,
          nbt: '{tank_level:"supreme", fluid_id:"mekanism_extras:polonium_containing_solution"}'
        },
        L: {
          item: 'mekanism_extras:cosmic_tier_installer',
        },
        M: {
          item: 'mekanism:upgrade_stone_generator',
        },
        N: {
          type: 'forge:partial_nbt',
          item: 'kubejs:fluid_tank_token',
          count: 1,
          nbt: '{tank_level:"ultimate", fluid_id:"mekanism:hydrogen_chloride"}'
        },
        O: {
          type: 'forge:partial_nbt',
          item: 'kubejs:fluid_tank_token',
          count: 1,
          nbt: '{tank_level:"ultimate", fluid_id:"mekanismgenerators:fusion_fuel"}'
        },
        P: {
          type: 'forge:partial_nbt',
          item: 'kubejs:fluid_tank_token',
          count: 1,
          nbt: '{tank_level:"ultimate", fluid_id:"mekanism_extras:naquadah_hexafluoride"}'
        },
        Q: {
          type: 'forge:partial_nbt',
          item: 'kubejs:fluid_tank_token',
          count: 1,
          nbt: '{tank_level:"supreme", fluid_id:"mekanism:sodium"}'
        },
      },
      result: {
        item: 'mekanism_extras:upgrade_creative',
      },
    })
    .id('mekanism_extras:upgrade_creative2');
});
