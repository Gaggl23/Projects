let canvas = document.getElementById('canvas');
let ctx = canvas.getContext('2d');

let carro = {
    x: 200,
    y: 500,
    largura: 50,
    altura: 60,
    img: new Image(),
    desenha: function(){
        this.img.src =  'download.jpg';
        ctx.drawImage( this.img, this.x, this.y, this.largura, this.altura);
    }
}

let y_rua= 0;






function animar(){
    ctx.clearRect(0, 0, 400, 600);
    
    ctx.fillStyle = 'gray';
    ctx.fillRect(60, 0, 280, 600);
    
    ctx.fillStyle = 'white';
    for(let i = 0; i < 600; i += 40){
        ctx.fillRect(153, i + y_rua, 4, 20);
        ctx.fillRect(246, i + y_rua, 4, 20);
    }

    y_rua = y_rua + 3;
    if(y_rua > 40) { y_rua = 0 }
    
    carro.desenha();
    requestAnimationFrame(animar);
    
}

animar();

document.addEventListener('keydown', function(evento){
    tecla = evento.key;
    console.log(tecla);
    evento.preventDefault();
    if(tecla == 'ArrowUp')   {carro.y = carro.y-20}  
    if(tecla == 'ArrowDown') {carro.y = carro.y+20}  
    if(tecla == 'ArrowLeft') {carro.x = carro.x-20}  
    if(tecla == 'ArrowRight'){carro.x = carro.x+20} 
    
    if(carro.x < 60)   { carro.x = 60 }
    if(carro.x > 300) { carro.x = 300 }
    if(carro.y < 0)  { carro.y = 0 }
    if(carro.y > 540)  { carro.y = 540 }

})