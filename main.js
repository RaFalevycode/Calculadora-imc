const calcular = document.getElementById('calcula');

function imc() {
     const nome = document.querySelector('input#nome').value
     const altura = (document.querySelector('input#altura').value.replace(',', '.'))
     const peso = (document.querySelector('input#peso').value.replace(',', '.'))
     const resultado = document.querySelector('div#res')
     if (nome == '' || altura == '' || peso == '') {
        resultado.textContent = 'Preencha todos os Campos!!!'
     } else {
        const valorimc = (peso / (altura * altura)).toFixed(1)

        let classificao = ''
        if (valorimc < 18.5) {
            classificao = 'abaixo do peso. Procure um nutricionista para uma dieta hipercalórica saudável.'
            document.querySelector('div#res').style.background = '#3498db'
            document.querySelector('div#res').style.color = 'black'
            document.querySelector('div#res').style.transition = '.5s'
        } else if (valorimc < 25) {
            classificao = 'no peso ideal, muito bem!'
            document.querySelector('div#res').style.background = '#2ecc71'
            document.querySelector('div#res').style.color = 'black'
            document.querySelector('div#res').style.transition = '.5s'
        } else if (valorimc < 30) {
            classificao = 'com Sobrepeso. Pequenas mudanças na dieta e caminhadas diárias já ajudam bastante.'
            document.querySelector('div#res').style.background = '#f1c40f'
            document.querySelector('div#res').style.color = 'black'
            document.querySelector('div#res').style.transition = '.5s'
        } else if (valorimc < 35) {
            classificao = 'com Obesidade. Considere praticar atividades físicas e reduzir alimentos processados.'
            document.querySelector('div#res').style.background = '#e67e22'
            document.querySelector('div#res').style.color = 'black'
            document.querySelector('div#res').style.transition = '.5s'
        } else if (valorimc < 40) {
            classificao = 'com Obesidade Severa. É recomendável o acompanhamento de um profissional de saúde.'
            document.querySelector('div#res').style.background = '#e74c3c'
            document.querySelector('div#res').style.color = 'white'
            document.querySelector('div#res').style.transition = '.5s'
        } else {
            classificao = 'com Obesidade Mórbida. Atenção redobrada com a saúde, busque orientação médica especializada.'
            document.querySelector('div#res').style.background = '#c03'
            document.querySelector('div#res').style.color = 'white'
            document.querySelector('div#res').style.transition = '.5s'
        }

        resultado.textContent = `${nome}, seu IMC é ${valorimc} e você está ${classificao}`
     }
}

calcular.addEventListener('click', imc);