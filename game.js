var randompattern=[];
var buttoncolors=["red","blue","green","yellow"];
var userclickedpattern=[];
var started=false;
var level=0;

$(document).keypress(function() {
    if(!started){
    $("#level-title").text("Level "+level);
    nextSequence();
    started=true;
}
});

$(".btn").click(function(){
var userchosenbutton=$(this).attr("id");
userclickedpattern.push(userchosenbutton);
playsound(userchosenbutton);
animatepress(userchosenbutton);
checkanswer(userclickedpattern.length-1);

});

function nextSequence(){
      userclickedpattern=[]
    $("#level-title").text("Level "+level++);
    var randomnumber=Math.floor(Math.random()*10/3);
    var randomChosenColour=buttoncolors[randomnumber];
    randompattern.push(randomChosenColour);

    $('#'+randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);

playsound(randomChosenColour);
    
}


function playsound(name){
    
    var colour=new Audio(name+".mp3");
    colour.play();
}

function animatepress(currentcolor){
    $("#"+currentcolor).addClass("pressed");
    setTimeout(function(){
    $("#"+currentcolor).removeClass("pressed")
}, 100);
}

function checkanswer(currentlevel){
  if(userclickedpattern[currentlevel]===randompattern[currentlevel]){
    console.log("success");
    if(userclickedpattern.length===randompattern.length){
        setTimeout(() => {
           nextSequence(); 
        }, 1000);
    }
  }
  else{
    console.log("wrong");
    playsound("wrong.mp3");
    $("body").addClass("game-over");
    setTimeout(() => {
        $("body").removeClass("game-over");
    }, 200);
    $("#level-title").text("Game Over, Press Any Key to Restart");
    startover();
  }
}

function startover() {
 started = false;
 level = 0;
 randompattern = [];
}