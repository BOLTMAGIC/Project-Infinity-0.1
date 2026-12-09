BlockEvents.rightClicked(
  [
    'mekanism:basic_logistical_transporter',
    'mekanism:advanced_logistical_transporter',
    'mekanism:elite_logistical_transporter',
    'mekanism:ultimate_logistical_transporter',
  ],
  (event) => {
    if (!event.item.id.startsWith('mekanism:alloy_')) return;

    event.cancel();
  }
);
