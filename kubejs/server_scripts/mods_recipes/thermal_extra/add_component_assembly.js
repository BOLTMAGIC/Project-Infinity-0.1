ServerEvents.recipes((event) => {
  const getResultId = (result) => {
    const entry = result[0];
    const id = entry.fluid ?? entry.item;

    return id.split(':')[1];
  };

  const componentAssembly = (energy, ingredients, result) => {
    event
      .custom({
        type: 'thermal_extra:component_assembly',
        energy: energy,
        ingredients: ingredients,
        result: result,
      })
      .id(`component_assembly/${getResultId(result)}`);
  };

  componentAssembly(
    500000,
    [
      { count: 1, item: 'molecularmanipulator:white_hole' },
      { count: 1, item: 'mekanism:pellet_antimatter' },
      { amount: 1000, fluid: 'advanced_ae:quantum_infusion_source' },
    ],
    [{ amount: 500, fluid: 'kubejs:neutronium_condensate_fluid' }]
  );
});