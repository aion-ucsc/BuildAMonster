class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};  // Create an object to hold sprite bindings

        //Create constants for the monster location
        this.bodyX = 300;
        this.bodyY = 350;

        this.ARM_OFFSET = 100;
        this.LEG_OFFSET = 50;

        this.ARM_Y_OFFSET = 30;
        this.LEG_Y_OFFSET = 130;

        this.HEAD_OFFSET = 150;
        this.EYE_OFFSET = 160;
        this.NOSE_OFFSET = 125;
        this.MOUTH_OFFSET = 60;
        this.ANTENNA_OFFSET = 260;

        this.aKey = null
        this.dKey = null
    }

    // Use preload to load art and sound assets before the scene starts running.
    preload() {
        // Assets from Kenny Assets pack "Monster Builder Pack"
        // https://kenney.nl/assets/monster-builder-pack
        this.load.setPath("./assets/");

        // Load sprite atlas
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        
        // update instruction text
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>'

        this.load.setPath("./assets/Default/");
    }

    create() {
        let my = this.my;   // create an alias to this.my for readability

        // Create the main body sprite
        //
        // this.add.sprite(x,y, "{atlas key name}", "{name of sprite within atlas}")        //
        // look in spritesheet_default.xml for the individual sprite names
        // You can also download the asset pack and look in the PNG/default folder.
        my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");
        
        my.sprite.armL = this.add.sprite(this.bodyX + this.ARM_OFFSET, this.bodyY + this.ARM_Y_OFFSET, "monsterParts", "arm_greenD.png");
        my.sprite.armR = this.add.sprite(this.bodyX - this.ARM_OFFSET, this.bodyY + this.ARM_Y_OFFSET, "monsterParts", "arm_greenD.png");
        my.sprite.armR.flipX = true;

        my.sprite.legL = this.add.sprite(this.bodyX + this.LEG_OFFSET, this.bodyY + this.LEG_Y_OFFSET, "monsterParts", "leg_greenC.png");
        my.sprite.legR = this.add.sprite(this.bodyX - this.LEG_OFFSET, this.bodyY + this.LEG_Y_OFFSET, "monsterParts", "leg_greenC.png");
        my.sprite.legR.flipX = true;

        my.sprite.head = this.add.sprite(this.bodyX, this.bodyY - this.HEAD_OFFSET, "monsterParts", "body_greenB.png");

        my.sprite.eyeL = this.add.sprite(this.bodyX + this.LEG_OFFSET, this.bodyY - this.EYE_OFFSET, "monsterParts", "eye_angry_green.png");
        my.sprite.eyeR = this.add.sprite(this.bodyX - this.LEG_OFFSET, this.bodyY - this.EYE_OFFSET, "monsterParts", "eye_angry_green.png");
        my.sprite.eyeR.flipX = true;

        my.sprite.nose = this.add.sprite(this.bodyX, this.bodyY - this.NOSE_OFFSET, "monsterParts", "nose_green.png");
        my.sprite.mouth = this.add.sprite(this.bodyX, this.bodyY - this.MOUTH_OFFSET, "monsterParts", "mouthG.png");
        my.sprite.teeth = this.add.sprite(this.bodyX, this.bodyY - this.MOUTH_OFFSET, "monsterParts", "mouth_closed_fangs.png");
        my.sprite.antenna = this.add.sprite(this.bodyX, this.bodyY - this.ANTENNA_OFFSET, "monsterParts", "detail_green_antenna_large.png");

        my.sprite.teeth.visible = false

        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);

        let sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        let fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);

        fKey.on('down', (key, event) => {
            my.sprite.mouth.visible = false;
            my.sprite.teeth.visible = true;
        });

        sKey.on('down', (key, event) => {
            my.sprite.mouth.visible = true;
            my.sprite.teeth.visible = false;
        });

    }

    update() {
        let my = this.my;    // create an alias to this.my for readability

        if (this.dKey.isDown) {
            for (let element of Object.values(my.sprite)) {
                element.x += 2;
            }
        }

        if (this.aKey.isDown) {
            for (let element of Object.values(my.sprite)) {
                element.x -= 2;
            }
        }
    }

}