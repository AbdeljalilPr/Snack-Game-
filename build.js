//use key down is for update the event not for move the snake 
let direction;
let snake;
let snake_speed=200;
let food_Crd;
let IntervalId;
let gameStarted=false;
let gameLoop;
let gameOver;
function changeDirection(event){
    const newdirection=event.key;
    const opposites={
        "ArrowUp":"ArrowDown",
        "ArrowDown":"ArrowUp",
        "ArrowLeft":"ArrowRight",
        "ArrowRight":"ArrowLeft",
    };
    if (newdirection in opposites && opposites[newdirection] !==direction){
        direction=newdirection;    
    }if(!gameStarted){
        IntervalId=setInterval(moveSnake,snake_speed);
        gameStarted=true;
    }
}

function startGame(){
    //
    snake=[[10,10]];
    food_Crd=[];
    gameOver=false;
    direction="ArrowRight"
//01:creat the snake 
initSnake()
//02:put the food
generateFood()
//03:
IntervalId=setInterval(moveSnake,snake_speed);
gameStarted=true;
}

function generateFood(){
    let Isoverlap;
    let x,y;
    do {
    x=Math.floor(Math.random() * 20);
    y=Math.floor(Math.random() * 20);
    Isoverlap=snake.some(part=>part[0]===x&&part[1]===y)
    } while (Isoverlap);  
    //هذا الكود خاطئ لان في كل مرة نتسدعي الدالة يفيف عناصر جديدة للمصفوفة  
    // food_Crd.push(x);
    // food_Crd.push(y);
    food_Crd=[x,y]
    drawFood()
    
    
}    

function moveSnake(){
    let head=snake[0];
    //head=[0,1] head=[x,y]
    let newhead;
    switch (direction) {
    case "ArrowLeft":
        //التحرك يكون افقيا 
        //the changing should be on the rows x 
        //left
        newhead=[head[0],head[1]-1]
        break;
    case "ArrowRight":
        //right
        newhead=[head[0],head[1]+1]
        break;
    case "ArrowUp":
        //up
        newhead=[head[0]-1,head[1]]
        break;
    case "ArrowDown":
        //down
        newhead=[head[0]+1,head[1]]
        break;
}
if(newhead[0]<1||newhead[0]>21 || newhead[1] <1 || newhead[1]>21){
    showGameOver()
    return true;
    //gameOver true 
}
snake.unshift(newhead);
// console.log(newhead)//اظف الرئس للمصفوفة في البدابة 
checkCollision()
checkFoodEaten()
snake.pop();//جذف الذيل بعد ان اظفنا الرئس
drawSnake()

}

function checkFoodEaten(){
let newhead;
//يجب احظار احداثيات  و نتحقق اذا تطابقت احداثيات الحنش مع الطعام نزيد في طول الحنش 
 if(snake[0][0]==food_Crd[0]&&snake[0][1]==food_Crd[1]){
  
  newhead=[...food_Crd];
  snake.unshift(newhead);
  drawSnake()
  generateFood()
}
}
function checkCollision(){
//احداثيات الرئس 
//x=0 or y=22 or or x=22 or y = 0  
let head=snake[0];
//هناك تصادم مع الجدار
if(head[0] < 1  || head[0] > 21  || head[1] < 1 || head[1] > 21){
    showGameOver()

} 

}
function drawSnake(){
    const game_div=document.getElementById('game-board');
    document.querySelectorAll('.snake_start').forEach(e=>e.remove());
    // game_div=document.getElementById('game-board')
    for(let i=0;i<snake.length;i++){
       const snake_start = document.createElement('div');
       snake_start.classList.add('snake_start')
       if(i==0){
       snake_start.style.backgroundColor="#0f0"; 
       }else{
       snake_start.style.backgroundColor="#FFF";
       }
       
       snake_start.style.border=".25vmin solid black";
    // snake_start.style.gridRowStart=snake[0][0];
    snake_start.style.gridRowStart=snake[i][0];
    snake_start.style.gridColumnStart=snake[i][1];
    game_div.appendChild(snake_start);
    }
    
}
function initSnake(){
    snake.push([10,10]);
    const game_div=document.getElementById('game-board')
    const snake_start = document.createElement('div');
    snake_start.classList.add('snake_start')
    snake_start.style.backgroundColor="#FFF";
    snake_start.style.border=".25vmin solid black";
    snake_start.style.gridRowStart=snake[0][0];
    snake_start.style.gridColumnStart=snake[0][1];
    game_div.appendChild(snake_start);
    
}

function drawFood(){
    document.querySelector('.food')?.remove();   
    const game_div=document.getElementById('game-board')
    const food = document.createElement('div');
    food.classList.add('food')
    food.style.backgroundColor="hsl(50, 100%, 50%)";
    food.style.border=".25vmin solid black";
    food.style.gridRowStart=food_Crd[0];
    food.style.gridColumnStart=food_Crd[1];
    
game_div.appendChild(food);
}


function showGameOver() {
  document.getElementById("game-over").classList.remove("hidden");
  document.getElementById("score-display").textContent="Score:"+(snake.length-1);
  clearInterval(IntervalId); // أوقف اللعبة
  gameStarted=false;
}

function restartGame() {
  // 
  snake = [[10, 10]];
  food_Crd = [];
  document.getElementById("game-over").classList.add("hidden");
  document.querySelectorAll('.snake_start,.food').forEach(e=>e.remove());
  direction="ArrowRight";
  gameStarted='true';
  generateFood();
  drawSnake();
  // 
}

document.addEventListener("keydown",changeDirection);
