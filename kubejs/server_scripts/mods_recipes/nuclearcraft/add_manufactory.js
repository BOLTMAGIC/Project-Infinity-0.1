ServerEvents.recipes((event) => {
  function manufactoring (
    input_item,
    output_item,
    powerModifier,
    radiation,
    timeModifier
  ) {
    if (powerModifier === undefined) powerModifier = 1.0;
    if (radiation === undefined) radiation = 1.0;
    if (timeModifier === undefined) timeModifier = 1.0;
    
    let parsed_input_item = parseStack(input_item);
    let parsed_output_item = parseStack(output_item);

    event
      .custom({
        type: 'nuclearcraft:manufactory',
        input: [
          {
            count: parsed_input_item.count,
            item: parsed_input_item.id,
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
      .id('kubejs:manufactoring_' + parsed_output_item.id.replace(/:/g, '_'));
  }

  manufactoring(
    'common_ore_library:cobalt_ore',
    '2x common_ore_library:cobalt_dust'
  );
  manufactoring('nuclearcraft:thorium_ore', '2x nuclearcraft:thorium_dust');
  manufactoring('nuclearcraft:magnesium_ore', '2x nuclearcraft:magnesium_dust');
  manufactoring('nuclearcraft:lithium_ore', '2x nuclearcraft:lithium_dust');
  manufactoring('nuclearcraft:boron_ore', '2x nuclearcraft:boron_dust');
  manufactoring(
    'exdeorum:aluminum_ore_chunk',
    '2x common_ore_library:aluminum_dust'
  );
  manufactoring('exdeorum:nickel_ore_chunk', '2x thermal:nickel_dust');
  manufactoring(
    'exdeorum:iridium_ore_chunk',
    '2x common_ore_library:iridium_dust'
  );

  manufactoring(
    'draconicevolution:draconium_ingot',
    'draconicevolution:draconium_dust'
  );
});
