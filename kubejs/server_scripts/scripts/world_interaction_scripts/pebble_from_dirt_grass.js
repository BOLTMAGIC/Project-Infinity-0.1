BlockEvents.rightClicked(
  ['minecraft:grass_block', 'minecraft:dirt'],
  (event) => {
    const { block, player, level, server, item } = event;

    if (player.persistentData['pebble_disabled'] == true) return;

    const COOLDOWN_TICKS = 1;

    if (
      level.dimension !== 'minecraft:overworld' &&
      level.dimension !== 'compactmachines:compact_world'
    )
      return;

    if (
      player.cooldowns.isOnCooldown('exdeorum:stone_pebble') ||
      !player.isCrouching() ||
      (!player.mainHandItem.isEmpty() && item.id != 'exdeorum:stone_pebble') ||
      player.mainHandItem.isBlock()
    )
      return;

    player.give('exdeorum:stone_pebble');
    player.cooldowns.addCooldown('exdeorum:stone_pebble', COOLDOWN_TICKS);

    level.runCommandSilent(
      `particle minecraft:block minecraft:grass_block ${block.x + 0.5} ${
        block.y + 1.0
      } ${block.z + 0.5} 0.25 0.25 0.25 0.02 7`
    );

    level.runCommandSilent(
      `particle minecraft:block minecraft:cobblestone ${block.x + 0.5} ${
        block.y + 1.0
      } ${block.z + 0.5} 0.25 0.25 0.25 0.02 7`
    );

    server.runCommandSilent(
      `playsound minecraft:block.grass.break block @a ${block.x + 0.5} ${
        block.y + 0.5
      } ${block.z + 0.5} 0.1 1`
    );

    event.cancel();
  }
);
