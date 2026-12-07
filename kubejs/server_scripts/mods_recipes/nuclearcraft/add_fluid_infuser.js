ServerEvents.recipes((event) => {
  function fluidInfuser (
    input_item,
    input_fluid,
    output_item,
    powerModifier,
    radiation,
    timeModifier
  ) {
    if (powerModifier === undefined) powerModifier = 1.0;
    if (radiation === undefined) radiation = 1.0;
    if (timeModifier === undefined) timeModifier = 1.0;

    let parsed_input_item = parseStack(input_item);
    let parsed_input_fluid = parseStack(input_fluid);
    let parsed_output_item = parseStack(output_item);

    event
      .custom({
        type: 'nuclearcraft:fluid_infuser',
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
      .id('kubejs:fluid_infusing_' + parsed_output_item.id.replace(/:/g, '_'));
  }

  fluidInfuser(
    'kubejs:infinity_1',
    '1000x kubejs:molten_basalz',
    'kubejs:infinity_1_333333'
  );
  fluidInfuser(
    'kubejs:infinity_1',
    '1000x kubejs:molten_blizz',
    'kubejs:infinity_1_666666'
  );
  fluidInfuser(
    'kubejs:infinity_1',
    '1000x kubejs:molten_blitz',
    'kubejs:infinity_1_999999'
  );
});
