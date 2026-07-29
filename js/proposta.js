const form = document.querySelector('#form-proposta')

form.addEventListener('submit', (evento) =>{
    evento.preventDefault()

    const nome = document.querySelector('#nome').value 
    const caixa = document.querySelector('#mensagem').value 

        alert(`Obrigado pelo envio da proposta, ${nome}! Em breve entraremos em contato!`)
        
})