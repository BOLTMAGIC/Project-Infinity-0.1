ServerEvents.recipes((event) => {
  function irradiator_item_fluid_item (
    input_item,
    input_fluid,
    output_item,
    powerModifier,
    radiation,
    timeModifier
  ) {
    if (powerModifier === undefined) powerModifier = 1.0;
    if (radiation === undefined) radiation = 1.0;
    if (timeModifier === undefined) timeModifier = 0.5;

    let parsed_input_item = parseStack(input_item);
    let parsed_input_fluid = parseStack(input_fluid);
    let parsed_output_item = parseStack(output_item);

    event
      .custom({
        type: 'nuclearcraft:irradiator',
        input: [
          {
            count: parsed_input_item.count,
            item: parsed_input_item.id,
          },
        ],
        inputFluids: [
          {
            amount: parsed_input_fluid.count,
            fluid: parsed_input_fluid.id,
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
      .id('kubejs:irradiator_' + parsed_output_item.id.replace(/:/g, '_'));
  }

  irradiator_item_fluid_item(
    'outer_end:ancient_ice',
    '1000x nuclearcraft:cryotheum',
    'nuclearcraft:supercold_ice_block'
  );
});
