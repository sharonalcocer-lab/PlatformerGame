
class EndScene extends Phaser.Scene {
    constructor() {
        super("endScene");
    }

    init(data){
        this.finalScore = data.score || 0;
    }

    create() {
        this.cameras.main.setBackgroundColor(0x000000);

        this.add.text(this.scale.width / 2,
                this.scale.height / 2 - 80, "You Did It!", {
            fontSize: "60px",
            color: "#ffffff"
        }).setOrigin(0.5);

        this.add.text(this.scale.width / 2,
                    this.scale.height / 2 + 80, "Gems Collected: " + this.finalScore, {
            fontSize: "24px",
            color: "#ffffff"
        }) .setOrigin(0.5);

        this.add.text(this.scale.width / 2,
                    this.scale.height / 2, "Press R to restart", {
            fontSize: "40px",
            color: "#ffffff"
        }).setOrigin(0.5);

        this.rKey = this.input.keyboard.addKey('R');
    }

    update() {
        if (Phaser.Input.Keyboard.JustDown(this.rKey)) {
            this.scene.start("platformerScene");
        }
    }
}
