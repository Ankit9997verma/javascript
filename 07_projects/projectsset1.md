# solution code 
# project link 
[Click here] (https://stackblitz.com/edit/dom-project-chaiaurcode?file=index.html)


## project 1 
```javascript
const buttons = document.querySelectorAll('.button');
const body= document.querySelector('body');

buttons.forEach(function (button){
  console.log(buttons);
  button.addEventListener('click', function(e){
    console.log(e);
    console.log(e.target);
    if(e.target.id==='grey'){
      body.style.backgroundColor=e.target.id;
    }
    if(e.target.id==='white'){
      body.style.backgroundColor=e.target.id;
    }
    if(e.target.id==='blue'){
      body.style.backgroundColor=e.target.id;
    }
    if(e.target.id==='yellow'){
      body.style.backgroundColor=e.target.id;
    }
  });
});

```
## project 2
``` javascript
const form =document.querySelector('form')
form.addEventListener('submit', function(e){
  e.preventDefault()
  const height=parseInt(document.querySelector('#height').value)
  const weight=parseInt(document.querySelector('#weight').value)
  const results=document.querySelector('#results')

  if(height === '' || height<0 || isNaN(height)){
    results.innerHTML="please a valid height";

  }
  else if(weight === '' ||weight<0 || isNaN(weight)){
    results.innerHTML="please a valid height";

  }else{
   const bmi = (weight/((height*height)/10000)).toFixed(2)
   results.innerHTML=` <span>${bmi} </span>`;
  }

})
```

## project 3
```javascript

const clock =document.getElementById('clock')

setInterval(function(){
  let date= new Date();
//console.log(date.toLocaleTimeString());
clock.innerHTML=date.toLocaleTimeString();
},1000);
```



## project 4 :- guess a number 
```javascript
let randomNumber= parseInt((Math.random()*100+1));

const submit = document.querySelector('#subt')
const userInput = document.querySelector('#guessField')
const guessSlot = document.querySelector('.guesses')
const  remaining= document.querySelector('.lastResult')
const lowOrHi=document.querySelector('.lowOrHi')
const startOver = document.querySelector('.resultParas')

// create a paragraph 
const p = document.createElement('p')

let prevGuess = [] // hold the past result or guessvalues
let numGuess=1;

let playGame= true;

if(playGame){
  submit.addEventListener('click',function(e){
    e.preventDefault();
    // hota kuch ye hai ki whenever we are using the prevent default method then this keyword stops the data to be cached/ deleted .
    const guess=parseInt(userInput.value)
    console.log(guess)
    validateGuess(guess)
  })
}

function validateGuess(guess){
  // This is for the valid number system ...
  if(isNaN(guess)){
    alert('Please enter a valid number ')
  }else if(guess<1){
    alert('Please enter a valid number')
  }else if(guess>100){
    alert('please enter a valid number less than 100')
  }else{
    prevGuess.push(guess)
    // check is it a last time he can play this game 
    if(numGuess===11){
      displayGuess(guess)
      displayMessage(`Game over...Random number was ${randomNumber}`)
      endGame();
    }else{
      displayGuess(guess)
      checkGuess(guess)
    }
  }
}

function checkGuess(guess){
  if(guess===randomNumber){
    displayMessage(`you tested is right`)
    endGame()

  }else if(guess<randomNumber){
    displayMessage(`you tested is less than we thought`)
  }else if(guess>randomNumber){
    displayMessage(`you tested is grater than we thought`)
  }
}
function displayGuess(guess){
// Clean up function 
     userInput.value=' ';
     guessSlot.innerHTML += `${guess}   `
     numGuess++;
     remaining.innerHTML=`${11-numGuess}`

}

function displayMessage(message){
   lowOrHi.innerHTML=`<h2>${message}</h2>`
}
function endGame(){
  userInput.value=''
  userInput.setAttribute('disabled','')
  p.classList.add('button')
  p.innerHTML=`<h2 id="newGame">Start new Game </h2> `;
  startOver.appendChild(p)
  playGame=false;
  newGame();
}

function newGame(){
  const newGameButton=document.querySelector(`#newGame`)
  newGameButton.addEventListener('click',function(e){
    prevGuess=[]
    numGuess=1;
    guessSlot.innerHTML=''
    remaining.innerHTML=`${11-numGuess}`;
    userInput.removeAttribute('disabled')
    startOver.removeChild(p);
    playGame=true;
  })
}
```

## html for project 4:-
``` html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>Number Guessing Game</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="../styles.css">
</head>
<body style="background-color:#212121; color:#fff;">
  <nav>
    <a href="/" aria-current="page">Home</a>
    <a target="_blank" href="https://www.youtube.com/@chaiaurcode"
      >Youtube channel</a
    >
  </nav>
    
    <div id="wrapper">
      <h1>Number guessing game</h1>
    <p>Try and guess a random number between 1 and 100.</p>
    <p>You have 10 attempts to guess the right number.</p>
    </br>
        <form class="form">
            <label2 for="guessField" id="guess">Guess a number</label>
            <input type="text" id="guessField" class="guessField">
            <input type="submit" id="subt" value="Submit guess" class="guessSubmit">
        </form>

        <div class="resultParas">
            <p >Previous Guesses: <span class="guesses"></span></p>
            <p >Guesses Remaining: <span class="lastResult">10</span></p>
            <p class="lowOrHi"></p>
        </div>
    </div>
    <script src="chaiaurcode.js"></script>
</body>
</html>
```