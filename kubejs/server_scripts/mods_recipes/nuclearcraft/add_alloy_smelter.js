ServerEvents.recipes((event) => {
  function alloy_smelter (
    input_item_1,
    input_item_2,
    output_item,
    powerModifier,
    radiation,
    timeModifier
  ) {
    if (powerModifier === undefined) powerModifier = 1.0;
    if (radiation === undefined) radiation = 1.0;
    if (timeModifier === undefined) timeModifier = 1.0;
    
    let parsed_input_item_1 = parseStack(input_item_1);
    let parsed_input_item_2 = parseStack(input_item_2);
    let parsed_output_item = parseStack(output_item);

    event
      .custom({
        type: 'nuclearcraft:alloy_smelter',
        input: [
          {
            count: parsed_input_item_1.count,
            item: parsed_input_item_1.id,
          },
          {
            count: parsed_input_item_2.count,
            item: parsed_input_item_2.id,
          },
        ],
        output: [
          {
            count: parsed_output_item.count,
            item: parsed_output_item.id,
          },
        ],
        powerModifier: powerModifier,
        radiation: radiation,
        timeModifier: timeModifier,
      })
      .id('kubejs:alloy_smelting_' + parsed_output_item.id.replace(/:/g, '_'));
  }

  alloy_smelter(
    'thermal:steel_block',
    'nuclearcraft:boron_block',
    '2x kubejs:ferroboron_block'
  );
  alloy_smelter(
    'kubejs:ferroboron_block',
    'nuclearcraft:lithium_block',
    '2x kubejs:tough_alloy_block'
  );
  alloy_smelter(
    'minecraft:diamond_block',
    'nuclearcraft:graphite_block',
    '2x kubejs:hard_carbon_block'
  );
  alloy_smelter(
    'kubejs:tough_alloy_block',
    'kubejs:hard_carbon_block',
    '2x kubejs:extreme_block'
  );
});
