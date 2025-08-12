namespace SpriteKind {
    export const barrera = SpriteKind.create()
    export const cofre = SpriteKind.create()
}
controller.combos.attachCombo("u, u, u", function () {
    if (shop_openclose == false) {
        myMenu = miniMenu.createMenuFromArray(chest_inventory)
        shop_openclose = true
        myMenu.setPosition(90, 56)
        myMenu.setTitle("chest")
        myMenu.onButtonPressed(controller.A, function (selection, selectedIndex) {
            info.changeLifeBy(1)
            num_potions_lives += -1
            if (num_potions_lives == 0) {
                chest_inventory.removeAt(selectedIndex)
            }
        })
    } else {
        myMenu.close()
        shop_openclose = false
    }
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile2 = sprites.createProjectileFromSprite(assets.image`mega`, player1, -150, 0)
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.greenInnerSouthEast, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level3`)
    enemi.setFlag(SpriteFlag.DestroyOnWall, false)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(assets.image`bala`, player1, 200, 0)
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    projectile.startEffect(effects.starField, 500)
    sprites.destroy(otherSprite)
    info.changeScoreBy(1)
    music.play(music.melodyPlayable(music.knock), music.PlaybackMode.UntilDone)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite)
})
let mega_bala = 0
let projectile: Sprite = null
let enemi: Sprite = null
let projectile2: Sprite = null
let myMenu: miniMenu.MenuSprite = null
let chest_inventory: miniMenu.MenuItem[] = []
let shop_openclose = false
let num_potions_lives = 0
let player1: Sprite = null
info.setScore(0)
info.setLife(3)
tiles.setCurrentTilemap(tilemap`level1`)
player1 = sprites.create(assets.image`space ship`, SpriteKind.Player)
num_potions_lives = 3
shop_openclose = false
controller.moveSprite(player1)
player1.setStayInScreen(true)
player1.setPosition(90, 40)
chest_inventory = [miniMenu.createMenuItem("potion (extra live)", img`
    ....................
    ....................
    ....................
    ....................
    ....................
    ....................
    ........4eee........
    .......eeeeee.......
    .........cc.........
    .........4c.........
    ........4444........
    .......424424.......
    ......42222224......
    .....4422222244.....
    .....4442222444.....
    .....4444224444.....
    ......44444444......
    .......eeeeee.......
    ....................
    ....................
    `)]
game.onUpdateInterval(800, function () {
    enemi = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . 2 . 2 . 2 . 2 . . . . . 
        . . . . 2 . 2 . 2 . 2 . . . . . 
        . . . . 3 3 3 3 3 3 3 . . . . . 
        . 2 2 3 8 a a a a a 8 3 2 2 . . 
        . . . 3 a 3 3 3 3 3 a 3 . . . . 
        . 2 2 3 a 3 a a a 3 a 3 2 2 . . 
        . . . 3 a 3 a 2 a 3 a 3 . . . . 
        . 2 2 3 a 3 a a a 3 a 3 2 2 . . 
        . . . 3 a 3 3 3 3 3 a 3 . . . . 
        . 2 2 3 8 a a a a a 8 3 2 2 . . 
        . . . . 3 3 3 3 3 3 3 . . . . . 
        . . . . 2 . 2 . 2 . 2 . . . . . 
        . . . . 2 . 2 . 2 . 2 . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Enemy)
    enemi.setPosition(940, randint(10, 630))
    enemi.setVelocity(-100, 0)
    mega_bala = 0
})
forever(function () {
    scene.cameraFollowSprite(player1)
})
forever(function () {
    enemi.setBounceOnWall(true)
})
forever(function () {
    enemi.setFlag(SpriteFlag.DestroyOnWall, true)
})
forever(function () {
	
})
