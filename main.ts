player.onChat("castle", function castle(length: number, height: number) {
    let i: number;
    if (length < 20) {
        length = 20
    }
    
    if (length % 2 != 0) {
        length = length + 1
    }
    
    if (height < 2) {
        height = 2
    }
    
    let half_wall = length / 2
    if (height > length - 7) {
        height = length - 7
    }
    
    builder.teleportTo(pos(half_wall, 0, half_wall))
    builder.setOrigin()
    for (i = 0; i < 4; i++) {
        builder.mark()
        builder.shift(length - 2, height, 2)
        builder.fill(MOSSY_STONE_BRICKS)
        builder.turn(TurnDirection.Left)
        height *= -1
    }
    builder.shift(1, 0, 3)
    builder.turn(TurnDirection.Left)
    height += 1
    for (i = 0; i < height; i++) {
        builder.mark()
        builder.raiseWall(STONE_BRICK_STAIRS, height - i)
        builder.move(FORWARD, 1)
    }
    builder.teleportToOrigin()
    builder.shift(0, height, 2)
    for (i = 0; i < 4; i++) {
        for (let j = 0; j < half_wall; j++) {
            builder.place(SEA_LANTERN)
            builder.move(FORWARD, 2)
        }
        builder.turn(TurnDirection.Right)
    }
    builder.turn(TurnDirection.Right)
})
player.onChat("door", function door() {
    let i: number;
    agent.teleport(pos(0, 0, 0), positions.toCompassDirection(player.getOrientation()))
    agent.setItem(DARK_OAK_DOOR, 1, 1)
    for (i = 0; i < 3; i++) {
        agent.destroy(FORWARD)
        agent.move(FORWARD, 1)
        agent.destroy(UP)
        agent.move(UP, 1)
        agent.destroy(RIGHT)
        agent.move(RIGHT, 1)
        agent.destroy(DOWN)
        agent.move(DOWN, 1)
        agent.move(LEFT, 1)
    }
    for (i = 0; i < 3; i++) {
        agent.move(BACK, 1)
        agent.place(FORWARD)
        agent.move(RIGHT, 1)
        agent.place(FORWARD)
        agent.move(LEFT, 1)
    }
})
//  #Einführung zu Listen in Python
//  namen = ["Kian", "Nik", "Alexandros"]
//  player.say(namen[0]) #Erstes Element
//  player.say(namen[1]) #Zweites Element
//  player.say(namen[2]) #Drittes Element
//  player.say(namen[3]) #undefined
//  player.say(len(namen)) #3
player.onChat("eq", function equipment() {
    let items = [IRON_SWORD, 1, IRON_AXE, 1, BOW, 1, ARROW, 64, IRON_HELMET, 1, TORCH, 16]
    // Zusatz: Mehr Ausrüstung hinzufügen
    for (let i = 0; i < items.length; i += 2) {
        mobs.give(mobs.target(NEAREST_PLAYER), items[i], items[i + 1])
    }
})
//  TODO: summon a horse and give the player a saddle and horse armor
player.onChat("wolf", function wolf() {
    mobs.spawn(WOLF, pos(1, 0, 0))
    mobs.give(mobs.target(NEAREST_PLAYER), BONE, 64)
    mobs.give(mobs.target(NEAREST_PLAYER), WOLF_ARMOR, 1)
})
player.onChat("bow", function enchant_bow() {
    mobs.enchant(mobs.target(NEAREST_PLAYER), "Flame", 1)
    mobs.enchant(mobs.target(NEAREST_PLAYER), "Power", 5)
})
player.onItemInteracted(IRON_SWORD, function tnt_trap() {
    let direction = positions.toCompassDirection(player.getOrientation())
    let size = 30
    let start = pos(7, 8, 5)
    let stop = pos(7, 3, 5)
    if (direction == WEST) {
        start = pos(-size, 5, size)
        stop = pos(-size * 2, 7, -size)
    } else if (direction == EAST) {
        start = pos(size, 3, size)
        stop = pos(size * 2, 8, -size)
    } else if (direction == NORTH) {
        start = pos(size, 6, -size)
        stop = pos(-size, 1, -size * 2)
    } else if (direction == SOUTH) {
        start = pos(size, 4, size)
        stop = pos(-size, 4, size * 2)
    }
    
    for (let i = 0; i < 20; i++) {
        blocks.place(TNT, randpos(start, stop))
    }
    loops.pause(15000)
})
// Aufgabe: Funktion Pfeilregen bzw arrow_rain() erstellen
// Tipp: mobs.spawn() mit ARROW_PROJECTILE_MOB statt block.place(TNT,....)
player.onItemInteracted(ARROW, function arrow_rain() {
    let direction = positions.toCompassDirection(player.getOrientation())
    let size = 30
    let height = 35
    let start = pos(2, 8, 4)
    let stop = pos(2, 3, 5)
    if (direction == WEST) {
        start = pos(-size, height, size)
        stop = pos(-size * 2, height, -size)
    } else if (direction == EAST) {
        start = pos(size, height, size)
        stop = pos(size * 2, height, -size)
    } else if (direction == NORTH) {
        start = pos(size, height, -size)
        stop = pos(-size, height, -size * 2)
    } else if (direction == SOUTH) {
        start = pos(size, height, size)
        stop = pos(-size, height, size * 2)
    }
    
    for (let i = 0; i < 20; i++) {
        mobs.spawn(ARROW_PROJECTILE_MOB, randpos(start, stop))
    }
    loops.pause(5000)
})
