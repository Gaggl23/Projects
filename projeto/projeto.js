let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

let carro = {
    x: 200,
    y: 500,
    largura: 80,
    altura: 90,
    img: new Image(),
    desenha: function(){
        ctx.drawImage( this.img, this.x, this.y, this.largura, this.altura);
    }
}
carro.img.src = 'car.png';

let y_rua= 0;

let obstaculo = {
    x: 150,
    y: -300,
    largura: 100,
    altura: 90,
    img: new Image(),
    desenha: function(){
        ctx.drawImage( this.img, this.x, this.y, this.largura, this.altura);
    }
}
obstaculo.img.src = 'parede.png';


let metros = 0;
let vel = 3;
let invi = false;
let tempo = 0;
let teclas = {};
let jogar = false;
let perder = false;
let highScore = 0;

let boost = {
    x: 200,
    y: -50,
    largura: 30,
    altura: 30,
    desenha: function(){
        ctx.beginPath();
        ctx.fillStyle = 'yellow';
        ctx.arc(this.x, this.y, 15, 0, 2*Math.PI);
        ctx.fill();
        ctx.closePath();
    }
}

function animar(){
    ctx.clearRect(0, 0, 400, 600);

    if(!jogar){
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.fillRect(0, 0, 400, 600);
        ctx.fillStyle = 'white';
        ctx.font = '40px Arial';
        if(perder){
            ctx.fillText('Colidiu!', 135, 250);
            ctx.font = '20px Arial';
            ctx.fillText('Metros percorridos: ' + Math.floor(metros), 110, 300);
            ctx.fillText('High Score: ' + highScore, 140, 350);
            ctx.fillStyle = 'yellow';
            ctx.fillText(' Pressione Enter to Restart', 85, 400);
        } else {
            ctx.fillText('Jogar', 150, 300);
            ctx.font = '25px Arial';
            ctx.fillStyle = 'yellow';
            ctx.fillText('Pressione Enter', 120, 350);
            
        }
        requestAnimationFrame(animar);
        return;
    }
    

    metros = metros + 0.1;
    vel = vel + 0.003;
    
    ctx.fillStyle = 'gray';
    ctx.fillRect(60, 0, 280, 600);
    
    ctx.fillStyle = 'white';

    if(metros % 50 < 0.1){ vel = vel + 0.3; }

    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.fillText('Metros: ' + Math.floor(metros), 10, 30);

    for(let i = 0; i < 600; i += 40){
        ctx.fillRect(153, i + y_rua, 4, 20);
        ctx.fillRect(246, i + y_rua, 4, 20);
    }

    y_rua = y_rua + vel;
    if(y_rua > 40) { y_rua = 0 }

    obstaculo.y = obstaculo.y + vel;
    obstaculo.desenha();

    boost.y = boost.y + vel;
    boost.desenha();
    
  if(boost.y > 600){
    boost.y = -60;
    boost.x = 60 + Math.random() * 230;
    if(Math.abs(boost.x - obstaculo.x) < 80){
        boost.x = boost.x + 100;
    }
    }
    
    if( carro.x < boost.x + 15 &&
        carro.x + carro.largura > boost.x - 15 &&
        carro.y < boost.y + 15 &&
        carro.y + carro.altura > boost.y - 15 ){
        invi = true;
        tempo = 60;
        boost.y = -60;
    }

    if(invi){
        tempo = tempo - 1;
        if(tempo <= 0){ invi = false; }
    }

    if(obstaculo.y > 600){ 
    obstaculo.y = -65;
    obstaculo.x = 70 + Math.random() * 180;
}

    if( carro.x +15 < obstaculo.x + obstaculo.largura &&
        carro.x + carro.largura - 15 > obstaculo.x &&
        carro.y + 15< obstaculo.y + obstaculo.altura &&
        carro.y + carro.altura -15 > obstaculo.y && !invi){
        jogar = false;
        if(Math.floor(metros) > highScore){
        highScore = Math.floor(metros);
        }
        perder = true;
    }

    if(teclas['ArrowLeft'])  { carro.x = carro.x - 5 }
    if(teclas['ArrowRight']) { carro.x = carro.x + 5 }
    if(teclas['ArrowUp'])    { carro.y = carro.y - 5 }
    if(teclas['ArrowDown'])  { carro.y = carro.y + 5 }


    if(carro.x < 45)   { carro.x = 45 }
    if(carro.x > 280)  { carro.x = 280 }
    if(carro.y < 0)    { carro.y = 0 }
    if(carro.y > 510)  { carro.y = 510 }

    carro.desenha();

    if(invi){
        ctx.fillStyle = 'rgba(255, 255, 0, 0.6)';
        ctx.fillRect(carro.x, carro.y, carro.largura, carro.altura);
    }

    requestAnimationFrame(animar);
}
animar();

document.addEventListener('keydown', function(evento){
    evento.preventDefault();
    teclas[evento.key] = true;
    if(teclas['Enter'] && !jogar){
    jogar = true;
    perdeu = false;
    metros = 0;
    vel = 3;
    carro.x = 200;
    carro.y = 500;
    obstaculo.y = -300;
}
});

document.addEventListener('keyup', function(evento){
    teclas[evento.key] = false;
});

