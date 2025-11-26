document.addEventListener('DOMContentLoaded',function(){
    var form=document.getElementById('appointment-form');
    if(form){
        form.addEventListener('submit',function(e){
            e.preventDefault();
            var nome=document.getElementById('nome').value;
            var carro=document.getElementById('carro').value;
            var servico=document.getElementById('servico').value;
            var datahora=document.getElementById('datahora').value;
            var telefone=document.getElementById('telefone').value;
            if(nome&&carro&&servico&&datahora&&telefone){
                window.location.href='confirmado.html';
            }
        });
    }
});
