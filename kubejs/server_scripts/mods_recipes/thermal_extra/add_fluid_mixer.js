ServerEvents.recipes((event) => {
  let recipe_count = 0;

  function fluid_mixer (input_fluid_1, input_fluid_2, output_fluid) {
    let parsed_input_fluid_1 = parseStack(input_fluid_1);
    let parsed_input_fluid_2 = parseStack(input_fluid_2);
    let parsed_output_fluid = parseStack(output_fluid);

    recipe_count = recipe_count + 1;

    event
      .custom({
        type: 'thermal_extra:fluid_mixer',
        energy: 10000,
        ingredients: [
          {
            amount: parsed_input_fluid_1.count,
            fluid: parsed_input_fluid_1.id,
          },
          {
            amount: parsed_input_fluid_2.count,
            fluid: parsed_input_fluid_2.id,
          },
        ],
        result: [
          {
            amount: parsed_output_fluid.count,
            fluid: parsed_output_fluid.id,
          },
        ],
      })
      .id(
        'kubejs:fluid_mixing_' +
          parsed_output_fluid.id.replace(/:/g, '_') +
          '_' +
          recipe_count
      );
  }

  fluid_mixer(
    '100x thermal:crude_oil',
    '100x nuclearcraft:redstone',
    '100x thermal_extra:flux_infused_oil'
  );
  fluid_mixer(
    '100x thermal:crude_oil',
    '100x thermal:redstone',
    '100x thermal_extra:flux_infused_oil'
  );
  fluid_mixer(
    '100x pneumaticcraft:oil',
    '100x nuclearcraft:redstone',
    '100x thermal_extra:flux_infused_oil'
  );
  fluid_mixer(
    '100x pneumaticcraft:oil',
    '100x thermal:redstone',
    '100x thermal_extra:flux_infused_oil'
  );
});
