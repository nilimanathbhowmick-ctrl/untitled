// ================= ENUMS =================
enum BlockType { Empty, Grass, Dirt, Stone, Wood }
enum ToolType { Hand, Pickaxe }

let selectedBlock = BlockType.Grass
let tool = ToolType.Hand
let armor = 0

// ================= PLAYER =================
let player = sprites.create(img`
    . . 2 2 2 2 . .
        . 2 2 2 2 2 2 .
            2 2 2 2 2 2 2 2
                2 2 2 2 2 2 2 2
                    . 2 2 2 2 2 2 .
                        . . 2 2 2 2 . .
                        `, SpriteKind.Player)

                        controller.moveSprite(player, 100, 0)
                        player.ay = 350
                        scene.cameraFollowSprite(player)
                        info.setLife(10)

                        // ================= INVENTORY =================
                        let inventory = [0, 0, 0, 0, 0]

                        // ================= TILES =================
                        namespace myTiles {
                            export const empty = sprites.castle.tileGrass1
                                export const grass = sprites.castle.tileGrass2
                                    export const dirt = sprites.castle.tilePath5
                                        export const stone = sprites.castle.tile Stone1
                                            export const wood = sprites.castle.tileTree
                                            }

                                            // ================= TILEMAP =================
                                            tiles.setTilemap(tiles.createTilemap(
                                            hex`
                                            11111111111111111111
                                            10000000000000000001
                                            10000000000000000001
                                            10000000000000000001
                                            10000000000000000001
                                            10000000000000000001
                                            10000000000000000001
                                            11111111111111111111
                                            `,
                                            img`
                                            2 2 2 2 2 2 2 2 2 2
                                            2 . . . . . . . . 2
                                            2 . . . . . . . . 2
                                            2 . . . . . . . . 2
                                            2 . . . . . . . . 2
                                            2 . . . . . . . . 2
                                            2 . . . . . . . . 2
                                            2 2 2 2 2 2 2 2 2 2
                                            `,
                                            [myTiles.empty, myTiles.grass],
                                            TileScale.Sixteen
                                            ))

                                            for (let t of [myTiles.grass, myTiles.dirt, myTiles.stone, myTiles.wood]) {
                                                for (let loc of tiles.getTilesByType(t)) {
                                                        tiles.setWallAt(loc, true)
                                                            }
                                                            }

                                                            // ================= HELPERS =================
                                                            function tileForBlock(b: BlockType): Image {
                                                                if (b == BlockType.Grass) return myTiles.grass
                                                                    if (b == BlockType.Dirt) return myTiles.dirt
                                                                        if (b == BlockType.Stone) return myTiles.stone
                                                                            if (b == BlockType.Wood) return myTiles.wood
                                                                                return myTiles.empty
                                                                                }

                                                                                // ================= JUMP =================
                                                                                controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
                                                                                    if (player.isHittingTile(CollisionDirection.Bottom)) {
                                                                                            player.vy = -180
                                                                                                }
                                                                                                })

                                                                                                // ================= PLACE BLOCK =================
                                                                                                controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
                                                                                                    if (inventory[selectedBlock] <= 0) return
                                                                                                        let loc = tiles.locationInDirection(
                                                                                                                tiles.locationOfSprite(player),
                                                                                                                        CollisionDirection.Bottom
                                                                                                                            )
                                                                                                                                tiles.setTileAt(loc, tileForBlock(selectedBlock))
                                                                                                                                    tiles.setWallAt(loc, true)
                                                                                                                                        inventory[selectedBlock]--
                                                                                                                                        })

                                                                                                                                        // ================= BREAK BLOCK =================
                                                                                                                                        controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
                                                                                                                                            let loc = tiles.locationInDirection(
                                                                                                                                                    tiles.locationOfSprite(player),
                                                                                                                                                            CollisionDirection.Bottom
                                                                                                                                                                )
                                                                                                                                                                    let img = tiles.getTileImage(loc)
                                                                                                                                                                        let gain = (tool == ToolType.Pickaxe) ? 2 : 1

                                                                                                                                                                            if (img == myTiles.grass) inventory[1]++
                                                                                                                                                                                else if (img == myTiles.dirt) inventory[2]++
                                                                                                                                                                                    else if (img == myTiles.stone) inventory[3] += gain
                                                                                                                                                                                        else if (img == myTiles.wood) inventory[4] += gain

                                                                                                                                                                                            tiles.setTileAt(loc, myTiles.empty)
                                                                                                                                                                                                tiles.setWallAt(loc, false)
                                                                                                                                                                                                })

                                                                                                                                                                                                // ================= SELECT BLOCK =================
                                                                                                                                                                                                controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
                                                                                                                                                                                                    selectedBlock = (selectedBlock + 1) % 5
                                                                                                                                                                                                    })

                                                                                                                                                                                                    // ================= CRAFTING =================
                                                                                                                                                                                                    controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
                                                                                                                                                                                                        if (inventory[BlockType.Wood] >= 3) {
                                                                                                                                                                                                                inventory[BlockType.Wood] -= 3
                                                                                                                                                                                                                        tool = ToolType.Pickaxe
                                                                                                                                                                                                                                game.splash("Pickaxe crafted")
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                        if (inventory[BlockType.Stone] >= 5) {
                                                                                                                                                                                                                                                inventory[BlockType.Stone] -= 5
                                                                                                                                                                                                                                                        armor = 1
                                                                                                                                                                                                                                                                game.splash("Armor crafted")
                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                    })

                                                                                                                                                                                                                                                                    // ================= DAY / NIGHT =================
                                                                                                                                                                                                                                                                    let night = false
                                                                                                                                                                                                                                                                    game.onUpdateInterval(10000, function () {
                                                                                                                                                                                                                                                                        night = !night
                                                                                                                                                                                                                                                                            scene.setBackgroundColor(night ? 1 : 9)
                                                                                                                                                                                                                                                                            })

                                                                                                                                                                                                                                                                            // ================= ENEMIES =================
                                                                                                                                                                                                                                                                            game.onUpdateInterval(3000, function () {
                                                                                                                                                                                                                                                                                let e = sprites.create(img`
                                                                                                                                                                                                                                                                                        . f f f .
                                                                                                                                                                                                                                                                                                f 1 1 1 f
                                                                                                                                                                                                                                                                                                        f 1 1 1 f
                                                                                                                                                                                                                                                                                                                . f f f .
                                                                                                                                                                                                                                                                                                                    `, SpriteKind.Enemy)
                                                                                                                                                                                                                                                                                                                        e.follow(player, 30)
                                                                                                                                                                                                                                                                                                                        })

                                                                                                                                                                                                                                                                                                                        // ================= DAMAGE =================
                                                                                                                                                                                                                                                                                                                        sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (p, e) {
                                                                                                                                                                                                                                                                                                                            info.changeLifeBy(-(1 - armor))
                                                                                                                                                                                                                                                                                                                                e.destroy()
                                                                                                                                                                                                                                                                                                                                })

                                                                                                                                                                                                                                                                                                                                // ================= BOSS =================
                                                                                                                                                                                                                                                                                                                                let boss = sprites.create(img`
                                                                                                                                                                                                                                                                                                                                    9 9 9 9 9
                                                                                                                                                                                                                                                                                                                                        9 2 2 2 9
                                                                                                                                                                                                                                                                                                                                            9 2 2 2 9
                                                                                                                                                                                                                                                                                                                                                9 9 9 9 9
                                                                                                                                                                                                                                                                                                                                                `, SpriteKind.Enemy)

                                                                                                                                                                                                                                                                                                                                                boss.setPosition(200, 0)
                                                                                                                                                                                                                                                                                                                                                boss.follow(player, 20)
                                                                                                                                                                                                                                                                                                                                                let bossHP = 10

                                                                                                                                                                                                                                                                                                                                                sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (p, e) {
                                                                                                                                                                                                                                                                                                                                                    if (e == boss) {
                                                                                                                                                                                                                                                                                                                                                            bossHP--
                                                                                                                                                                                                                                                                                                                                                                    p.vy = -120
                                                                                                                                                                                                                                                                                                                                                                            if (bossHP <= 0) {
                                                                                                                                                                                                                                                                                                                                                                                        boss.destroy()
                                                                                                                                                                                                                                                                                                                                                                                                    game.over(true, effects.confetti)
                                                                                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                                                                })

                                                                                                                                                                                                                                                                                                                                                                                                                // ================= SAVE =================
                                                                                                                                                                                                                                                                                                                                                                                                                controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
                                                                                                                                                                                                                                                                                                                                                                                                                    for (let i = 0; i < inventory.length; i++) {
                                                                                                                                                                                                                                                                                                                                                                                                                            blockSettings.writeNumber("inv" + i, inventory[i])
                                                                                                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                                                                                                    blockSettings.writeNumber("armor", armor)
                                                                                                                                                                                                                                                                                                                                                                                                                                        game.splash("Saved")
                                                                                                                                                                                                                                                                                                                                                                                                                                        })

                                                                                                                                                                                                                                                                                                                                                                                                                                        // ================= LOAD =================
                                                                                                                                                                                                                                                                                                                                                                                                                                        for (let i = 0; i < inventory.length; i++) {
                                                                                                                                                                                                                                                                                                                                                                                                                                            inventory[i] = blockSettings.readNumber("inv" + i)
                                                                                                                                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                                                                                                                                            armor = blockSettings.readNumber("armor")

                                                                                                                                                                                                                                                                                                                                                                                                                                            // ================= HUD =================
                                                                                                                                                                                                                                                                                                                                                                                                                                            game.onUpdate(function () {
                                                                                                                                                                                                                                                                                                                                                                                                                                                player.say(
                                                                                                                                                                                                                                                                                                                                                                                                                                                        "Block:" + selectedBlock +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                "\nTool:" + tool +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        "\nG:" + inventory[1] +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                " D:" + inventory[2] +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        " S:" + inventory[3] +
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                " W:" + inventory[4],
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        200
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            )
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            })
