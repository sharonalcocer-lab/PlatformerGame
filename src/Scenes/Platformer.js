class Platformer extends Phaser.Scene {
    constructor() {
        super("platformerScene");
    }


    preload(){
        this.load.audio("soundCoin", 'assets/powerUp7.ogg');
        
    }

    init() {
        
        
        this.ACCELERATION = 330;
        this.DRAG = 2000;   
        this.physics.world.gravity.y = 1500;
        this.JUMP_VELOCITY = -600;
        this.PARTICLE_VELOCITY = 50;
        
    }

    create() {

        this.gems = 0;
        
        
        this.wasInAir = false;

        this.input.once('pointerdown', () => {
            this.sound.unlock();
        });

        this.cameras.main.setBackgroundColor(0xDEE6DD);

        
        this.map = this.add.tilemap("platformer-level-1", 18, 18, 134, 25);

       
        this.tileset = this.map.addTilesetImage("kenny_tilemap_packed", "tilemap_tiles");
        this.tileset2 = this.map.addTilesetImage("kenny_tilemap_packed_1", "tilemap_tiles_2");

        
        this.background = this.map.createLayer("Background", [this.tileset, this.tileset2], 0, 0);
        this.clouds = this.map.createLayer("Clouds", [this.tileset, this.tileset2], -0, 0);

        this.groundLayer = this.map.createLayer("Ground-n-Platforms", [this.tileset, this.tileset2], 0, 0);
        
        
        this.foreground = this.map.createLayer("Foreground", [this.tileset, this.tileset2], 0, 0);


        this.background.setDepth(0);
        this.clouds.setDepth(1);
        this.groundLayer.setDepth(2);
        this.foreground.setDepth(3);

        this.clouds.setScrollFactor(1);
       
        this.clouds.setAlpha(0.7);


        this.tweens.add( {
            targets: this.clouds,
            x: -this.map.widthInPixels,
            duration: 400000,   
            repeat: -1,
            ease: "Linear",
            onRepeat: () => {
                this.clouds.x = 0;
            }

        });

        this.groundLayer.setCollisionByProperty({
            collides: true
        });

        
        this.groundLayer.forEachTile(tile => {
            if (tile.properties.water) {
                let tileAbove = this.groundLayer.getTileAt(tile.x, tile.y - 1);
                if (!tileAbove || !tileAbove.properties.water) {
                    this.add.particles(tile.getCenterX(), tile.getTop(), "kenny-particles", {
                    frame: ['trace_04.png'],
                    scale: { start: 0.1, end: 0.1 },
                    alpha: { start: 0.2, end: 0 },
                    lifespan: 1000,
                    speedY: { min: -50, max: -50 },
                    speedX: { min: -10, max: 10 },
                    frequency: 100
                    });
                }
                
            }
        });

        my.vfx.splash = this.add.particles(0, 0, "kenny-particles", {
            frame: ['dirt_01.png'],
            random: true,
            scale: { start: 0.1, end: 0.3 },
            lifespan: 500,
            gravityY: 200,
            alpha: { start: 1, end: 0 },
            speed: { min: 30, max: 100 }
        });

        my.vfx.splash.stop();


        this.coins = this.map.createFromObjects("Objects", {
           name: "coin",
           key: "tilemap_sheet_2",
           frame: 67
       });


        this.flag = this.map.createFromObjects("Objects", {
            name: "flag",
            key: "tilemap_sheet_2",   
            frame: 112                
        });



        this.physics.world.enable(this.coins, Phaser.Physics.Arcade.STATIC_BODY);

        this.coinGroup = this.add.group(this.coins);
        


        this.physics.world.enable(this.flag, Phaser.Physics.Arcade.STATIC_BODY);
        this.flagGroup = this.add.group(this.flag);

        my.sprite.player = this.physics.add.sprite(100, 60, "platformer_characters", "tile_0000.png");
        my.sprite.player.setCollideWorldBounds(true);
        

        this.physics.add.collider(my.sprite.player, this.groundLayer);
        

         let Coinvfx = this.add.particles(0, 0, 'kenny-particles',{
           frame: 'star_07.png',
           speed: { min: 100, max: 300 },
           lifespan: 800,
           scale: { start: 0.6, end: 0 },
           blendMode: 'ADD' ,
           quality: 4,
           emitting: false,
           duration: 3
       });

       this.shootSFX = this.sound.add("soundCoin", {
            volume: 0.5
        });


        this.physics.add.overlap(my.sprite.player, this.coinGroup, (obj1, obj2) => {
           obj2.destroy();
           this.gems++; 
           Coinvfx.setPosition(obj2.x, obj2.y);
           Coinvfx.start();
           this.shootSFX.play();
       });


        
        this.physics.add.overlap(my.sprite.player, this.flagGroup, () => {
            this.scene.start("endScene", {
                score: this.gems
            });
            
        });

        this.physics.add.collider(my.sprite.player, this.groundLayer, (player, tile) => {
            if (tile.properties.water) {
                this.scene.restart();
            }
        });


        cursors = this.input.keyboard.createCursorKeys();

        this.rKey = this.input.keyboard.addKey('R');

        this.input.keyboard.on('keydown-D', () => {
            this.physics.world.drawDebug = this.physics.world.drawDebug ? false : true
            this.physics.world.debugGraphic.clear()
        }, this);

        my.vfx.walking = this.add.particles(0, 0, "kenny-particles", {
            frame: ['circle_01.png'],
            
            random: true,
            scale: {start: 0.02, end: 0.05},
            
            maxAliveParticles: 8,
            lifespan: 350,
            
            gravityY: -400,
            alpha: {start: 1, end: 0.1}, 
        });

        my.vfx.walking.stop();

       
        this.cameras.main.setZoom(2.0);
        this.cameras.main.setBounds(0, 0, this.map.widthInPixels, this.map.heightInPixels);

          
        this.physics.world.setBounds(0, 0, this.map.widthInPixels, this.map.heightInPixels);

        this.cameras.main.setZoom(2.0);
        this.cameras.main.startFollow(my.sprite.player, true, 0.25, 0.25);
        this.cameras.main.setDeadzone(50, 50);


    }

    update() {


        if(cursors.left.isDown) {
            
            my.sprite.player.body.setAccelerationX(-this.ACCELERATION);
            my.sprite.player.resetFlip();
            my.sprite.player.anims.play('walk', true);

           
            my.vfx.walking.startFollow(my.sprite.player, my.sprite.player.displayWidth/2-10, my.sprite.player.displayHeight/2-5, false);

            my.vfx.walking.setParticleSpeed(this.PARTICLE_VELOCITY, 0);


            if (my.sprite.player.body.blocked.down) {

                my.vfx.walking.start();

            }

        } else if(cursors.right.isDown) {
        
            my.sprite.player.body.setAccelerationX(this.ACCELERATION);
            my.sprite.player.setFlip(true, false);
            my.sprite.player.anims.play('walk', true);

            my.vfx.walking.startFollow(my.sprite.player, my.sprite.player.displayWidth/2-10, my.sprite.player.displayHeight/2-5, false);

            my.vfx.walking.setParticleSpeed(this.PARTICLE_VELOCITY, 0);


            if (my.sprite.player.body.blocked.down) {

                my.vfx.walking.start();

            }

        } else {

            my.sprite.player.body.setAccelerationX(0);
            my.sprite.player.body.setDragX(this.DRAG);
            my.sprite.player.anims.play('idle');
            my.vfx.walking.stop();
        }

        if(!my.sprite.player.body.blocked.down) {
            my.sprite.player.anims.play('jump');
        }
        if(my.sprite.player.body.blocked.down && Phaser.Input.Keyboard.JustDown(cursors.up)) {

            my.sprite.player.body.setVelocityY(this.JUMP_VELOCITY);
        }

        if(Phaser.Input.Keyboard.JustDown(this.rKey)) {
            this.scene.restart();
        }


        let tile = this.groundLayer.getTileAtWorldXY(
            my.sprite.player.x,
            my.sprite.player.y
        );


        if (my.sprite.player.body.blocked.down) {
            
            
            if (this.wasInAir) {
                this.wasInAir = false;

                my.vfx.splash.emitParticleAt(
                    my.sprite.player.x,
                    my.sprite.player.y + my.sprite.player.height / 2
                );
            }

        } else {

            this.wasInAir = true;
        }


        if (tile && tile.properties.water) {
            
            this.scene.restart();
        }
        
    }

    

}



