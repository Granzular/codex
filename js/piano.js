window.addEventListener("load",init);
let MUSIC_SPEED = 1;
let SCORE = 0;
let HIGH_SCORE = 0;
let TILE_SPEED = 1.25;
let TILE_LIFE_CYCLE = 500;
let SPRITE_ARRAY = [];
let GAME_OVER = false;
let GAME_PAUSE = false;
const AUDIO = new Audio("media/fur_elise.mp3");

class Sprite{
    constructor(element){
        SPRITE_ARRAY.push(this);
        this.active = false;
        this.clicked = false;
        this.element = element; // refrence to the related DOM element. 
      // event listener 
        this.element.addEventListener("click",(e)=>{
            this.click();
        });
        // end of listener
        // Intersection Observer
        const observer = new IntersectionObserver((entries)=>{
            entries.forEach((entry)=>{
                
                if (entry.isIntersecting){
                    
                    this.active = true;
                    
                }
                else{
                    if(this.clicked !== true && this.active === true){
                        gameOver();
                    }
                    this.active = false;
                    this.clicked = false;
                    
                   this.element.classList.remove("move");
                }
            })
        },{threshold:[0.2]});
        // end of observer
        observer.observe(this.element);
    }
        click(){
            if(this.active === true && this.clicked === false){
                this.clicked = true;
                this.active = false;
                this.updateScore(1);
            }
        }
    updateScore(score){
        const scoreTab = document.querySelector(".score-tab");
        SCORE += score;
        scoreTab.textContent = SCORE;
    }
    
    toggleClassState(){
        if (this.active !== true && !this.element.classList.contains("move")){
            this.element.classList.add("move");
            this.element.style.animationDuration = `${(1/TILE_SPEED)+0.3}s`;
        }
    }
}
// end of class sprite
function mainloop(){
        if (GAME_PAUSE){
            return setTimeout(mainloop,2000)
        }
        if(GAME_OVER){
            return null;
        }
        let n = Math.floor(Math.random()*4);
        let el = SPRITE_ARRAY[n];
        el.toggleClassState();
        return setTimeout(mainloop,TILE_LIFE_CYCLE,el);
    }

function resetScore(){
    document.querySelector(".score-tab").textContent = SCORE;
}

function startSound(){
    AUDIO.addEventListener("ended",(e)=>{
        MUSIC_SPEED += 0.1;
        TILE_SPEED += 0.2;
        GAME_PAUSE = true;
        setTimeout(()=>{
        startSound();GAME_PAUSE=false},400
        );
        
    })
    AUDIO.playbackRate = MUSIC_SPEED;
    AUDIO.currentTime = 0;
    AUDIO.play();
}

function gameOver(){
    if(GAME_OVER===true){
        return false;
    }
    GAME_OVER = true;
    SPRITE_ARRAY.forEach((el)=>{
        el.active = false;
    });
    AUDIO.pause();
    if(SCORE>HIGH_SCORE){
        HIGH_SCORE = SCORE;
    }
    const endModal = new Modal(msg=`Game Over!
    Highscore: ${HIGH_SCORE}`,btnText="Try Again?",command=()=>{GAME_OVER=false;
        MUSIC_SPEED = 1;
        SCORE = 0;
        TILE_SPEED = 1.25;
        TILE_LIFE_CYCLE = 500;
        GAME_OVER = false;
        GAME_PAUSE = false;
resetScore();        
        SPRITE_ARRAY.forEach((obj)=>{
            obj.element.classList.remove("move");
        })
        mainloop();
    });
}

class Modal{
    constructor(msg=null,btnText="Click",command=()=>{console.log("no command!")}){
        this.mod = document.querySelector(".modal");
        this.msgEl = document.querySelector(".modal .message");
        this.actionBtn = document.querySelector(".modal .action");
        this.msgEl.textContent = msg;
        this.actionBtn.textContent =  btnText;
        this.mod.style.display = "grid";
        this.actionBtn.addEventListener("click",(e)=>{
            command();
            this.mod.style.display = "none";
        });
    }
}

function init(){
    
   const startModal = new Modal(msg="Are you ready Player?",btnText="Play",command=()=>{startSound();blockComp();mainloop();}); 
    
}

function blockComp(){
    
    const blockList = document.querySelectorAll(".block");
    const blockOne = new Sprite(blockList[0]);
    const blockTwo = new Sprite(blockList[1]);
    const blockThree = new Sprite(blockList[2]);
    const blockFour = new Sprite(blockList[3]);
}