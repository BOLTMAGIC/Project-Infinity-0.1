const mythicBotanyFlowers = [
    'exoblaze',
    'wither_aconite',
    'aquapanthus',
    'hellebore',
    'raindeletia',
    'petrunia'
]

ServerEvents.recipes((event) => {
    mythicBotanyFlowers.forEach((flower) => {
        event.shapeless(`mythicbotany:${flower}`, `mythicbotany:${flower}_floating`);
    });
});