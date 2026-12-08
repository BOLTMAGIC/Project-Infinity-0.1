ServerEvents.recipes((event) => {
  function oxidizing (item_input, gas_output_amount, gas_output) {
    event
      .custom({
        type: 'mekanism:oxidizing',
        input: {
          ingredient: {
            item: item_input,
          },
        },
        output: {
          amount: gas_output_amount,
          gas: gas_output,
        },
      })
      .id(
        'oxi_' +
          gas_output_amount +
          '_' +
          gas_output.replace(/[:]/g, '_').toLowerCase()
      );
  }

  oxidizing('mekanism:ingot_osmium', 200, 'mekanism:osmium');

  oxidizing('mekanism:block_osmium', 1800, 'mekanism:osmium');

  oxidizing('mekanism_extras:enriched_osmium', 1600, 'mekanism:osmium');
  
  oxidizing(
    'kubejs:compressed_yellow_cake_uranium',
    2250,
    'mekanism:uranium_oxide'
  );

  oxidizing(
    'mekanism:dust_lithium',
    100,
    'mekanism:lithium'
  );
});
