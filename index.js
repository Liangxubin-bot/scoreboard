let score1 = 0
let score2 = 0
let score1EL=document.getElementById("score1")
let score2EL=document.getElementById("score2")
let score1boardEL = document.getElementById("score1board")
let score2boardEL = document.getElementById("score2board")
function oneAdd(num){
  score1+=num;
  if(score1<=9){
    score1EL.textContent='0'+score1;
  }else{
    score1EL.textContent=''+score1;
  }
  if(score1>=score2){
    score1boardEL.style.borderColor="red"
    score2boardEL.style.borderColor="#080100"
  }
}

function twoAdd(num){
  score2+=num;
  if(score2<=9){
    score2EL.textContent='0'+score2;
  }else{
    score2EL.textContent=''+score2;
  }
  if(score1<=score2){
    score2boardEL.style.borderColor="red"
    score1boardEL.style.borderColor="#080100"
  }
}



function clearScore(){
  let score1 = 0
  let score2 = 0
  score1EL.textContent='0'+score1;
  score2EL.textContent='0'+score2;
  console.log("clear clicked")
  score1boardEL.style.borderColor="#080100"
  score2boardEL.style.borderColor="#080100"
}

