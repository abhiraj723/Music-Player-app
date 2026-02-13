let play = document.getElementById('play');
let pause = document.getElementById('pause');
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let card1 = document.getElementById('card1');
let audio = document.getElementById('audio')
let text = document.getElementById('text');
const array = [
     {
          "name" : "Zarroro Tha",
          "song" : "music/rahatFatehAliKhan.mp3",
          "img" : "img/zaroori.webp"
     },
     {
          "name" : "Khamosiyaaan",
          "song" : "music/khamosiyan.mp3",
          "img" : "img/khamos.jpg"
     },
     {
          "name" : "Saiyaan ( Sanson Ki Mala )",
          "song" : "music/saiyaan.mp3",
          "img" : "img/sanso.jpeg"
     }
]
let sc = 0;
play.addEventListener('click',()=>{
     audio.play();
     pause.style.display="inline";
     play.style.display="none";
})
pause.addEventListener('click',()=>{
     audio.pause();
     pause.style.display="none";
     play.style.display="inline";
})
next.addEventListener('click',()=>{
     sc++;
     if(sc>array.length-1){
          sc = 0;
     }
     card1.src=`${array[sc].img}`;
     text.innerHTML=`${array[sc].name}`
     audio.src=`${array[sc].song}`;
     audio.play();
     pause.style.display="inline";
     play.style.display="none";
    
})
prev.addEventListener('click',()=>{
     sc--;
     if(sc<0){
          sc = array.length-1;
     }
     console.log(sc);
     card1.src=`${array[sc].img}`;
     text.innerHTML=`${array[sc].name}`
     audio.src=`${array[sc].song}`;
     audio.play();
     pause.style.display="inline";
     play.style.display="none";
    
})

