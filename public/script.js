const correctPassword = "sukuna";

const messageText = `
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

function check() {
  if (input.value.toLowerCase() === correctPassword) {
    document.getElementById("login").style.display = "none";
    content.style.display = "block";

    music.volume = 0.8;
    music.play().catch(() => {});

    typeWriter();
  } else {
    alert("Senha incorreta...");
  }
}

let index = 0;

function typeWriter() {
  if (index < messageText.length) {
    message.innerHTML += messageText.charAt(index);
    index++;
    setTimeout(typeWriter, 40);
  }
}

setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "💜";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}, 400);
