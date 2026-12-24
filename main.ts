let bat_cave: Position = null
player.onChat("cave", function () {
    player.say("dig a cave!")
    gameplay.timeSet(gameplay.time(DAY))
    for (let index = 0; index < 50; index++) {
        blocks.fill(
        PLANKS_OAK,
        pos(-1, 0, -1),
        pos(1, 2, 1),
        FillOperation.Replace
        )
    }
    bat_cave = player.position()
    player.say("You have 10 seconds to go out before the bats arrive!")
    loops.pause(10000)
    player.say("Watch for bats!")
    gameplay.timeSet(gameplay.time(DUSK))
    for (let index = 0; index < 200; index++) {
        mobs.spawn(BAT, bat_cave)
    }
})
