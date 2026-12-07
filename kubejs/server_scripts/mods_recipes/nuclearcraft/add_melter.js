ServerEvents.recipes((event) => {
  function melter (
    input_item,
    output_fluid,
    powerModifier,
    radiation,
    timeModifier
  ) {
    if (powerModifier === undefined) powerModifier = 1.0;
    if (radiation === undefined) radiation = 1.0;
    if (timeModifier === undefined) timeModifier = 1.0;

    let parsed_input_item = parseStack(input_item);
    let parsed_output_fluid = parseStack(output_fluid);

    event
      .custom({
        type: 'nuclearcraft:melter',
        input: [
          {
            count: parsed_input_item.count,
            item: parsed_input_item.id,
          },
        ],
        outputFluids: [
          {
            amount: parsed_output_fluid.count,
            fluid: parsed_output_fluid.id,
          },
        ],
        powerModifier: powerModifier,
        radiation: radiation,
        timeModifier: timeModifier,
      })
      .id('kubejs:melting_' + parsed_output_fluid.id.replace(/:/g, '_'));
  }

  melter('thermal:basalz_rod', '1000x kubejs:molten_basalz');
  melter('thermal:blizz_rod', '1000x kubejs:molten_blizz');
  melter('thermal:blitz_rod', '1000x kubejs:molten_blitz');
  melter('minecraft:magma_block', '1000x cyclic:magma');
  melter('minecraft:honey_block', '1000x cyclic:honey');
});
