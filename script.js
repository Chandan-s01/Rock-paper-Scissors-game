const choices = ["rock", "paper", "scissor"]

function getComputerChoice() {
  return choices[Math.floor(Math.random() * choices.length)]
}

function getResult(userChoice) {
  const computerChoice =getComputerChoice()
  const image = document.getElementById('celebration')
  document.getElementById("com").innerHTML=computerChoice
  setTimeout( ()=>
  {

    if (userChoice === computerChoice){
      alert (`Computer chose: ${computerChoice} So Draw!`)
    }
    else if (
      (userChoice === "rock" && computerChoice === "scissor") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissors" && computerChoice === "paper")
    ) {
      image.src="../image/victory.gif"
      image.style.display='block'
      setTimeout(()=>
        {
          image.style.display='none'
      },3500)
      alert (`Computer chose: ${computerChoice} So You Win!🤩`)
      
      
    } 
    else {
      alert (`Computer chose: ${computerChoice} So You Lose!🥺`)
      
      }
  },10)

}

document.getElementById("btn-1").addEventListener("click", () => getResult("rock"))
document.getElementById("btn-2").addEventListener("click", () => getResult("paper"))
document.getElementById("btn-3").addEventListener("click", () => getResult("scissor"))