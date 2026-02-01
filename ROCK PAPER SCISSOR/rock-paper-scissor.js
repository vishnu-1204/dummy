var score=JSON.parse(localStorage.getItem('score'))
        || {
            Wins:0,
            Loses:0,
            ties:0
        }

        updateScore();
        document.body.addEventListener('keydown',(event) =>{
            if(event.key === 'r'){
                playGame('rock')
            }
            else if(event.key === 'p'){
                playGame('paper')
            }
            else if(event.key === 's'){
                playGame('scissors')
            }
        })
        document.querySelector('.rock-button').addEventListener('click',() =>{
            playGame('rock')
        })

          document.querySelector('.paper-button').addEventListener('click',() =>{
            playGame('paper')
        })

          document.querySelector('.scissor-button').addEventListener('click',() =>{
            playGame('scissors')
        })

        
        let isAutoPlaying = false
        var intervalId

        function autoPlay(){
            if(!isAutoPlaying){
                 intervalId =  setInterval(() => {
                 const playermove = pickComputerMove()
                 playGame(playermove)
            },1000)
            isAutoPlaying = true
            }
            else{
                clearInterval(intervalId)
                isAutoPlaying = false
            }
        }
        function playGame(playermove){
            const computermove = pickComputerMove();

            let result='';
            if(playermove === 'scissors'){
            if(computermove === 'rock'){
                result='You Lose'
            }
            else if(computermove === 'paper'){
                result='You win'
            }
            else if(computermove === 'scissors'){
                result='tie'
            }
            }  

            else if(playermove === 'paper'){
            if(computermove === 'rock'){
                result='You Win'
            }
            else if(computermove === 'paper'){
                result='tie'
            }
            else if(computermove === 'scissors'){
                result='You Lose'
            }
            }

            else if(playermove === 'rock'){
            if(computermove === 'rock'){
                result='tie'
            }
            else if(computermove === 'paper'){
                result='You Lose'
            }
            else if(computermove === 'scissors'){
                result='You Win'
            }
            }
            if(result === 'You Win'){
                score.Wins+=1
            }
            else if(result === 'You Lose'){
                score.Loses+=1
            }
            else if(result === 'tie'){
                score.ties+=1
            }
            //local storage only uses strings.
            localStorage.setItem('score',JSON.stringify(score));

            updateScore();

            document.querySelector('.js-result')
            .innerHTML= result
            
            document.querySelector('.js-Move')
              .innerHTML=`You
        <img src="${playermove}-emoji.png" class="move-icon">
        <img src="${computermove}-emoji.png" class="move-icon">
        computer`
        }
        
        function updateScore(){
            document.querySelector('.js-score').innerHTML=
        `Wins: ${score.Wins},Losses:${score.Loses},ties:${score.ties}`
        }
        function pickComputerMove(){
            const randomnumber=Math.random();
            let computermove=''
            if(randomnumber>=0 && randomnumber<1/3){
                computermove='rock'
            }
            else if(randomnumber>=1/3 && randomnumber<2/3){
                computermove='paper'
            }
            else if(randomnumber>=2/3 && randomnumber<1){
                computermove='scissors'
            }
            return computermove;
            }