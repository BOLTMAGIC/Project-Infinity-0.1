// priority: -999999

/*
 * Stable recipe ids for script recipes that have no .id(...)
 *
 * KubeJS 2001.6.x gives such recipes an automatic id (e.g. kubejs:kjs/<output>, then _2, _3 for more recipes with the
 * same output), but it hands those ids out inside a parallel stream after all scripts have run. So when several
 * recipes share an output, which one gets _2 or _3 can change from one boot to the next. AE2 patterns store the recipe
 * id, so a pattern can suddenly point at a different recipe and turn "invalid" after a restart.
 *
 * This script runs after every other recipe script (lowest priority) and asks KubeJS for those same automatic ids
 * itself, one recipe at a time, in script order. Script order is the same on every boot, so the ids are too.
 * Recipes that are alone with their output keep the id they already had; recipes with an explicit .id(...) are untouched.
 */
ServerEvents.recipes(event => {
  let assigned = 0
  let failed = 0
  event.addedRecipes.forEach(recipe => {
    try {
      recipe.serialize()      // the automatic id can depend on the recipe's JSON, so build it first
      recipe.getOrCreateId()  // keeps an explicit id; otherwise takes the next free automatic one, now and in order
      assigned++
    } catch (e) {
      failed++
      console.warn(`[stable recipe ids] could not fix the id of ${recipe}: ${e}`)
    }
  })
  console.info(`[stable recipe ids] ${assigned} script recipes have a stable id${failed ? `, ${failed} failed` : ''}`)
})
