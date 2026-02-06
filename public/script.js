const correctPassword = "sukuna";

const messageText = `
Eu te amo
05/02 ficou marcado na minha alma.

Foi o dia em que percebi
que o futuro deixou de ser medo
e virou sonho.
Quando eu vi o nosso futuro
cada vez mais perto,
eu tive certeza:

Eu sou dela.
Ela é minha.

Eu te amo mais do que sei explicar.
Mais do que palavras.
Mais do que silêncio.

Assim como:
Obanai e Mitsuri,
Denji e Reze,
Maomao e Jinshi...

Eu pertenço a você.

E estarei sempre aqui.
Em todos os dias.
Em qualquer versão do mundo.
`;

const input = document.getElementById("password");
const content = document.getElementById("content");
const message = document.getElementById("message");
const music = document.getElementById("music");

function check(){
  if(input.value.toLowerCase() === correctPassword){
    document.getElementById("login").style.display = "none";
    content.style.display = "block";
    music.play().catch(()=>{});
    typeWriter();
  } else {
    alert("Senha incorreta...");
  }
}

let i = 0;

function typeWriter(){
  if(i < messageText.length){
    message.innerHTML += messageText.charAt(i);
    i++;
    setTimeout(typeWriter,40);
  }
}
