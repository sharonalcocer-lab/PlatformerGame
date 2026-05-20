class TitleScene extends Phaser.Scene {
    constructor() {
        super("titleScene");
    }

    create(){
        this.cameras.main.setBackgroundColor(0xDEE6DD);


    this.add.text(
                this.scale.width / 2,
                this.scale.height / 2 - 80,
                "Steel Run",
                {
                    fontSize: "70px",
                    color: "#000"
                }
            ).setOrigin(0.5);



    
        this.add.text(
                    this.scale.width / 2,
                    this.scale.height / 2,
                    "Collect all gems and reach the end!\n       Use arrow keys to move!",
                    {
                        fontSize: "25px",
                        color: "#000"
                    }
                ).setOrigin(0.5);


        
        this.add.text(
                    this.scale.width / 2,
                    this.scale.height / 2 + 70,
                    "Press SPACE to start",
                    {
                        fontSize: "30px",
                        color: "#000"
                    }
                ).setOrigin(0.5);


        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    }

    update() {

        if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
            this.scene.start("platformerScene");
        }

    }



}