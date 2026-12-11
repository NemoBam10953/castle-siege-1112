def castle(length, height):
    if length < 20:
        length = 20
    if length % 2 != 0:
        length = length + 1
    if height < 2:
        height = 2
    half_wall = length / 2
    if height > length - 7:
        height = length - 7
    builder.teleport_to(pos(half_wall, 0, half_wall))
    builder.set_origin()
    for i in range(4):
        builder.mark()
        builder.shift(length - 2, height, 2)
        builder.fill(MOSSY_STONE_BRICKS)
        builder.turn(TurnDirection.LEFT)
        height *= -1
    builder.shift(1, 0, 3)
    builder.turn(TurnDirection.LEFT)
    height += 1
    for i in range(height):
        builder.mark()
        builder.raise_wall(STONE_BRICK_STAIRS, height - i)
        builder.move(FORWARD, 1)
    builder.teleport_to_origin()
    builder.shift(0, height, 2)
    for i in range(4):
        for j in range(half_wall):
            builder.place(SEA_LANTERN)
            builder.move(FORWARD, 2)
        builder.turn(TurnDirection.RIGHT)
    builder.turn(TurnDirection.RIGHT)

player.on_chat("castle", castle)

def door():
    agent.teleport(pos(0, 0, 0), positions.to_compass_direction(player.get_orientation()))
    agent.set_item(DARK_OAK_DOOR, 1, 1)
    for i in range(3):
        agent.destroy(FORWARD)
        agent.move(FORWARD, 1)
        agent.destroy(UP)
        agent.move(UP, 1)
        agent.destroy(RIGHT)
        agent.move(RIGHT, 1)
        agent.destroy(DOWN)
        agent.move(DOWN, 1)
        agent.move(LEFT, 1)
    for i in range(3):
        agent.move(BACK, 1)
        agent.place(FORWARD)
        agent.move(RIGHT, 1)
        agent.place(FORWARD)
        agent.move(LEFT, 1)

player.on_chat("door", door)

# #Einführung zu Listen in Python

# namen = ["Kian", "Nik", "Alexandros"]
# player.say(namen[0]) #Erstes Element
# player.say(namen[1]) #Zweites Element
# player.say(namen[2]) #Drittes Element
# player.say(namen[3]) #undefined

# player.say(len(namen)) #3


def equipment():
    items = [
        IRON_SWORD,1,
        IRON_AXE,1,
        BOW,1,
        ARROW,64,
        IRON_HELMET,1,
        TORCH, 16
        #Zusatz: Mehr Ausrüstung hinzufügen
    ]

    for i in range(0, len(items),2):
        mobs.give(mobs.target(NEAREST_PLAYER), items[i], items[i+1])

player.on_chat("eq", equipment)

# TODO: summon a horse and give the player a saddle and horse armor

def wolf():
    mobs.spawn(WOLF, pos(1,0,0))
    mobs.give(mobs.target(NEAREST_PLAYER), BONE, 64)
    mobs.give(mobs.target(NEAREST_PLAYER), WOLF_ARMOR, 1)

player.on_chat("wolf", wolf)

def enchant_bow():
    mobs.enchant(mobs.target(NEAREST_PLAYER), "Flame", 1)
    mobs.enchant(mobs.target(NEAREST_PLAYER), "Power", 5)

player.on_chat("bow", enchant_bow)

def tnt_trap():
    direction = positions.to_compass_direction(player.get_orientation())
    size = 30
    start = pos(7, 8, 5)
    stop = pos(7, 3, 5)

    if direction == WEST:
        start = pos(-size, 5, size)
        stop = pos(-size * 2, 7, -size)
    elif direction == EAST:
        start = pos(size, 3, size)
        stop = pos(size * 2, 8, -size)
    elif direction == NORTH:
        start = pos(size, 6, -size)
        stop = pos(-size, 1, -size * 2)
    elif direction == SOUTH:
        start = pos(size, 4, size)
        stop = pos(-size, 4, size * 2)
    
    for i in range(20):
        blocks.place(TNT, randpos(start,stop ))

    loops.pause(15000)

player.on_item_interacted(IRON_SWORD, tnt_trap)

#Aufgabe: Funktion Pfeilregen bzw arrow_rain() erstellen
#Tipp: mobs.spawn() mit ARROW_PROJECTILE_MOB statt block.place(TNT,....)


def arrow_rain():
    direction = positions.to_compass_direction(player.get_orientation())
    size = 30
    height = 35
    start = pos(2, 8, 4)
    stop = pos(2, 3, 5)

    if direction == WEST:
        start = pos(-size, height, size)
        stop = pos(-size * 2, height, -size)
    elif direction == EAST:
        start = pos(size, height, size)
        stop = pos(size * 2, height, -size)
    elif direction == NORTH:
        start = pos(size, height, -size)
        stop = pos(-size, height, -size * 2)
    elif direction == SOUTH:
        start = pos(size, height, size)
        stop = pos(-size, height, size * 2)
    
    for i in range(20):
        mobs.spawn(ARROW_PROJECTILE_MOB, randpos(start,stop))

    loops.pause(5000)

player.on_item_interacted(ARROW, arrow_rain)