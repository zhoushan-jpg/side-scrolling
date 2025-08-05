scene.onOverlapTile(SpriteKind.Player, sprites.builtin.forestTiles0, function (sprite, location) {
    game.gameOver(true)
    game.showLongText("congradulations", DialogLayout.Top)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (human.isHittingTile(CollisionDirection.Bottom)) {
        human.vy = -200
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava1, function (sprite, location) {
    game.gameOver(false)
    game.showLongText("too bad", DialogLayout.Top)
})
let human: Sprite = null
info.setScore(0)
scene.setBackgroundColor(9)
tiles.setCurrentTilemap(tilemap`level7`)
human = sprites.create(assets.image`human`, SpriteKind.Player)
human.x = 0
human.y = 104
human.ay = 400
scene.cameraFollowSprite(human)
forever(function () {
    human.vx = 100
})
