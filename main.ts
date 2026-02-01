sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    otherSprite.y = 20
    info.changeScoreBy(1)
    tiles.placeOnRandomTile(mySprite, sprites.castle.tileGrass1)
    if (info.score() == 5) {
        game.gameOver(true)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
})
let mySprite: Sprite = null
scene.setBackgroundColor(7)
tiles.setCurrentTilemap(tilemap`nivel1`)
let ligth = sprites.create(assets.image`miImagen5`, SpriteKind.Player)
controller.moveSprite(ligth, 100, 100)
scene.cameraFollowSprite(ligth)
let ryuk = sprites.create(assets.image`miImagen1`, SpriteKind.Enemy)
ryuk.setPosition(0, 0)
ryuk.follow(ligth, 80)
tiles.placeOnTile(mySprite, tiles.getTileLocation(0, 0))
mySprite = sprites.create(assets.image`miImagen3`, SpriteKind.Food)
info.startCountdown(30)
