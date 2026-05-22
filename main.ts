function createAsteroids () {
    asteroidList = [
    assets.image`spaceDebris0`,
    assets.image`asteroid1`,
    assets.image`spaceDebris1`,
    assets.image`asteroid0`
    ]
    info.startCountdown(15)
    while (info.countdown() > 0) {
        projectile = sprites.createProjectileFromSide(asteroidList._pickRandom(), randint(-75, -25), randint(-25, 25))
        projectile.setPosition(160, randint(5, 115))
        pause(randint(250, 1000))
    }
}
function startGame () {
    info.setLife(3)
    scene.setBackgroundImage(assets.image`spaceBackground`)
    scroller.scrollBackgroundWithSpeed(-50, 0)
    discovery = sprites.create(assets.image`discoveryShuttle`, SpriteKind.Player)
    discovery.setPosition(30, 60)
    discovery.z = 10
    controller.moveSprite(discovery, 75, 75)
    discovery.setStayInScreen(true)
    createAsteroids()
}
info.onCountdownEnd(function () {
    hubble = sprites.create(assets.image`hubbleTelescope`, SpriteKind.Player)
    hubble.setPosition(140, 55)
    music.play(music.melodyPlayable(music.beamUp), music.PlaybackMode.InBackground)
    scroller.scrollBackgroundWithSpeed(-50, 0)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Projectile, function (sprite, otherSprite) {
    music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
    sprites.destroy(otherSprite)
    info.changeLifeBy(-1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Player, function (sprite, otherSprite) {
    sprites.destroyAllSpritesOfKind(SpriteKind.Player)
    sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
    music.play(music.melodyPlayable(music.powerUp), music.PlaybackMode.InBackground)
    scene.setBackgroundImage(assets.image`kellyScreen`)
    game.showLongText("Yay I finally got to hubble and can explore hubble before I go Back to earth", DialogLayout.Bottom)
    game.showLongText("Mission Accomplished and I really thank you for getting me to the planet of hubble", DialogLayout.Bottom)
    game.showLongText("I  wouldnt be here if it wasnt for you would you help me take my friends on a ride", DialogLayout.Bottom)
    game.reset()
})
let hubble: Sprite = null
let discovery: Sprite = null
let projectile: Sprite = null
let asteroidList: Image[] = []
scene.setBackgroundImage(assets.image`splashScreen`)
game.showLongText("Scott Kellys mission", DialogLayout.Bottom)
scene.setBackgroundImage(assets.image`spaceBackground`)
game.showLongText("How To Play", DialogLayout.Bottom)
scene.setBackgroundImage(assets.image`kellyScreen`)
game.showLongText("hello Iam scott Kelly I have a mission to hubble", DialogLayout.Bottom)
game.showLongText("you should use the controllers joystick to steer my ship left to right and avoid the asteroids", DialogLayout.Bottom)
startGame()
