/* ------------- Função para alternar as páginas ---------------*/
function mostrarPagina(id) {
    const alvo = document.getElementById(id);
    // Se a seção não existir, não esconde as outras (evita tela em branco)
    if (!alvo) {
        console.warn('Página não encontrada:', id);
        return;
    }

    document.querySelectorAll('.pagina')
    .forEach(p => p.classList.remove('ativa'));

    alvo.classList.add('ativa');

    // No celular a barra de baixo troca a página: volta pro topo
    window.scrollTo(0, 0);

    if(id === 'horarios') {

    setTimeout(() => {

        renderAgenda();

    }, 10);

}
}

/* -------------- Simulação de agendamento de consulta -------------*/



/* ----------- GERAR COMPROVANTE EM PDF PELA IMPRESSÃO DO NAVEGADOR ----------- */

document.addEventListener("click", function (event) {
    const botao = event.target.closest("#ComprovanteAgendaAgendado");

    if (!botao) return;

    const card = document.querySelector(
        "#resultado-consulta .card-exame-agendado"
    );

    if (!card) {
        alert("Não encontrei o cartão do agendamento.");
        return;
    }

    // Abre a janela imediatamente, durante o clique do usuário
    const janela = window.open("", "_blank");

    if (!janela) {
        alert("O navegador bloqueou a janela. Permita pop-ups para este site e tente novamente.");
        return;
    }

    // Lê os dados que aparecem no cartão
    const dados = {};

    card.querySelectorAll(".dados-consulta-agendada").forEach(linha => {
        const rotulo = linha.querySelector("strong")
            ?.textContent.replace(":", "").trim();

        const paragrafos = linha.querySelectorAll("p");
        const valor = paragrafos[1]?.textContent.trim();

        if (rotulo) {
            dados[rotulo] = valor || "Não informado";
        }
    });

    const dataSolicitacao =
        card.querySelector(".Info-header-consulta p:nth-of-type(2)")
            ?.textContent.replace("Data de Solicitação:", "").trim()
        || "Não informada";

    const logo = card.querySelector("header img")?.src || "";

    // Protege o HTML contra caracteres especiais nos dados
    function escapar(valor) {
        return String(valor ?? "Não informado").replace(/[&<>"']/g, caractere => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[caractere]);
    }

    const html = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Comprovante Conecta SCS</title>

        <style>
            @page {
                size: A4;
                margin: 16mm;
            }

            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                font-family: Arial, Helvetica, sans-serif;
                color: #1d1d1d;
                font-size: 11pt;
                line-height: 1.5;
                background: white;
            }

            .cabecalho {
                display: flex;
                align-items: center;
                gap: 16px;
                padding-bottom: 18px;
                border-bottom: 2px solid #1769D5;
            }

            .logo {
                width: 70px;
                max-height: 70px;
                object-fit: contain;
            }

            h1 {
                margin: 0;
                color: #000000;
                font-size: 22pt;
            }

            .subtitulo {
                margin: 3px 0;
                color: #1f1f1f;
                font-size: 9pt;
            }

            .titulo {
                text-align: center;
                margin: 28px 0 22px;
            }

            .titulo h2 {
                margin: 0 0 6px;
                color: #000000;
                font-size: 16pt;
            }

            .titulo p {
                margin: 0;
                color: #000000;
                font-size: 10pt;
            }

            .protocolo {
                padding: 15px;
                border: 1px solid #B9D4F8;
                background: #EFF6FF;
                margin-bottom: 25px;
            }

            .rotulo {
                color: #2e2e2e;
                font-size: 9pt;
                margin: 0 0 4px;
            }

            .codigo {
                color: #000000;
                font-size: 20pt;
                font-weight: bold;
                margin: 0;
                overflow-wrap: anywhere;
            }

            h3 {
                color: #000000;
                font-size: 12pt;
                margin: 24px 0 8px;
                padding-bottom: 6px;
                border-bottom: 1px solid #D9E2ED;
            }

            .linha {
                display: flex;
                gap: 12px;
                padding: 10px 8px;
                border-bottom: 1px solid #E9EEF4;
                break-inside: avoid;
            }

            .chave {
                width: 40%;
                flex-shrink: 0;
                color: #333333;
            }

            .valor {
                flex: 1;
                font-weight: bold;
                overflow-wrap: anywhere;
            }

            .situacao {
                margin-top: 25px;
                padding: 14px;
                border: 1px solid #000000;
                background: #ffffff;
                break-inside: avoid;
            }

            .situacao h3 {
                margin-top: 0;
                border: 0;
            }

            .orientacoes p {
                margin: 8px 0;
            }

            footer {
                margin-top: 30px;
                padding-top: 12px;
                border-top: 2px solid #1769D5;
                text-align: center;
                color: #64748b;
                font-size: 9pt;
            }

            @media print {
                body {
                    print-color-adjust: exact;
                    -webkit-print-color-adjust: exact;
                }
            }
        </style>
    </head>

    <body>
        <header class="cabecalho">
            ${logo ? `<img class="logo" src="${escapar(logo)}" alt="Logo Conecta SCS">` : ""}
            <div>
                <h1>CONECTA SCS</h1>
                <p class="subtitulo">SISTEMA DE AGENDAMENTO DE SAÚDE</p>
                <p class="subtitulo">COMPROVANTE DIGITAL DE SOLICITAÇÃO</p>
            </div>
        </header>

        <section class="titulo">
            <h2>Comprovante de solicitação de exame</h2>
            <p>Registro eletrônico dos dados apresentados no sistema</p>
        </section>

        <section class="Codigo">
            <p class="rotulo">Protocolo</p>
            <p class="codigo">${escapar(dados["Protocolo"] || dados["Codigo"])}</p>
            <p class="rotulo">Guarde este código para consultar sua solicitação.</p>
        </section>

        <h3>Identificação do paciente</h3>

        <div class="linha">
            <div class="chave">Nome completo</div>
            <div class="valor">${escapar(dados["Nome"])}</div>
        </div>

        <div class="linha">
            <div class="chave">CPF</div>
            <div class="valor">${escapar(dados["CPF"])}</div>
        </div>

        <h3>Dados do exame</h3>

        <div class="linha">
            <div class="chave">Exame solicitado</div>
            <div class="valor">${escapar(dados["Exame"])}</div>
        </div>

        <div class="linha">
            <div class="chave">Especialidade</div>
            <div class="valor">${escapar(dados["Especialidade"])}</div>
        </div>

        <div class="linha">
            <div class="chave">Codigo</div>
            <div class="valor">${escapar(dados["Codigo"])}</div>
        </div>

        <div class="linha">
            <div class="chave">Unidade responsável</div>
            <div class="valor">${escapar(dados["Repartição"])}</div>
        </div>

        <div class="linha">
            <div class="chave">Data informada para o exame</div>
            <div class="valor">${escapar(dados["Data"])}</div>
        </div>

        <div class="linha">
            <div class="chave">Data da solicitação</div>
            <div class="valor">${escapar(dataSolicitacao)}</div>
        </div>

        <section class="situacao">
            <h3>Situação da solicitação</h3>
            <p>
                Este comprovante registra os dados informados pelo interessado.
                O prazo para validação do Oficio se dá em um periodo autorizado de 7 dia úteis,
                oficio é validado e confirmado caso haja a assinatura Digital do orgão Publico
            </p>
        </section>

        <h3>Orientações ao paciente</h3>

        <div class="orientacoes">
            <p>• Confira seus dados pessoais e as informações do exame.</p>
            <p>• Entre em contato com a unidade responsável em caso de dúvidas.</p>
            <p>• Guarde o protocolo para referência futura.</p>
            <p>• Prazo de cancelamento até 24horas.</p>
            <p>• Validação apenas por assinatura do Orgão.</p>
        </div>

        <footer>
            <strong>CONECTA SCS</strong>
            <p>Documento gerado a partir dos dados apresentados no sistema.</p>
            <p>Data da solicitação: ${escapar(dataSolicitacao)}</p>
        </footer>
    </body>
    </html>`;

    janela.document.open();
    janela.document.write(html);
    janela.document.close();

    // Aguarda o carregamento das imagens antes de abrir a impressão
    janela.onload = async function () {
        const imagens = Array.from(janela.document.images);

        await Promise.all(imagens.map(img => {
            if (img.complete) return Promise.resolve();

            return new Promise(resolve => {
                img.onload = resolve;
                img.onerror = resolve;
            });
        }));

        janela.focus();
        janela.print();
    };
});


document.getElementById('form-consulta').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const especialidade = document.getElementById('especialidade').value;
    const data = document.getElementById('data').value;
    const cpfUser = document.getElementById('cpf').value;
    const protocoloUser = document.getElementById('protocolo').value
    const reparticoesPublicas = document.getElementById('Reparticoes').value
    const Exames = document.getElementById('ExamesTipos').value


    function GerarCodigoComprovante(){
        const characteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
        const array = new Uint32Array(7);

        crypto.getRandomValues(array);
        let protocolo = 'SCS';
        for (let i = 0; i < array.length; i++){
             protocolo += characteres[array[i] % characteres.length];
        }
       return protocolo;
    }

    const codigo = GerarCodigoComprovante();

    const DataAgendamento = new Date();
    const DataHr = DataAgendamento.toLocaleString('pt-br', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: '2-digit'
        
    });

    
    document.getElementById('resultado-consulta').innerHTML = 
        `<div class="card-exame-agendado">
        <header class="top-card-exame-agendado">
        
        <img src="../img/LOGO SCS.png" alt="Logo SUS" id="Logo SUS">
        <div class="bottom-logo">
            <h3>Exame Agendado!</h3>
            <p>Exame foi agendado segue dados abaixo:</p>
        </div>  
        
        <span class="Info-header-consulta">
           <p>
           <svg width="48" height="48" viewBox="0 0 48 48" class="svg-chekin"
           xmlns="http://www.w3.org/2000/svg">
           <circle
           cx="24"
           cy="24"
           r="21"
           fill="none"
           stroke="#2E9B61"
           stroke-width="3"/> <path
           d="M14 24.5L21 31L35 17"
           fill="none"
           stroke="#2E9B61"
           stroke-width="3"
           stroke-linecap="round"
           stroke-linejoin="round"/></svg>
           Atenção leia as Informações!
           </p>
           <p>Data de Solicitação: ${DataHr} </p>
        </span>   
          
            
        </header>

        <div class="detalhes-consulta">

            <h3 class="titulo-consulta-agendada">Dados Pessoais</h3>
         
        <div class="Dados_Pessoais_Conasulta_Agendada">     

           <div class="Dados_Pessoais_Dentro"> 
            <span class="dados-consulta-agendada">
            <p class="dados-consulta-agendada-p"><strong>Nome:</strong> </p>
            <p class="dados-consulta-agendada-p">${nome}</p>
            </span>


            <span class="dados-consulta-agendada">
            <p class="dados-consulta-agendada-p"><strong>CPF:</strong></p> 
            <p class="dados-consulta-agendada-p">${cpfUser}</p>
            </span>

            <span class="dados-consulta-agendada">
            <p class="dados-consulta-agendada-p"><strong>Protocolo:</strong></p>
            <p class="dados-consulta-agendada-p">${protocoloUser}</p>
            </span>


            <span class="dados-consulta-agendada">
            <p class="dados-consulta-agendada-p"><strong>Especialidade:</strong></p>
            <p class="dados-consulta-agendada-p">${especialidade}</p>
            </span>
 
            </div>

        <div class="Dados_Pessoais_Dentro">  
            <span class="dados-consulta-agendada">
            <p class="dados-consulta-agendada-p"><strong>Repartição:</strong></p>
            <p class="dados-consulta-agendada-p">${reparticoesPublicas}</p>
            </span>

            <span class="dados-consulta-agendada">
            <p class="dados-consulta-agendada-p"><strong>Exame:</strong></p>
            <p class="dados-consulta-agendada-p">${Exames}</p>
            </span>

            <span class="dados-consulta-agendada">
            <p class="dados-consulta-agendada-p"><strong>Data:</strong></p> 
            <p class="dados-consulta-agendada-p">${data}</p>
            </span>

            <span class="dados-consulta-agendada">
            <p class="dados-consulta-agendada-p"><strong>Codigo:</strong></p> 
            <p class="dados-consulta-agendada-p">${codigo}</p>
            </span>
          </div>   

        </div>  

           <div class="Observacoes_Card_agendado"> 
            <p>• O prazo para deferimento da solicitação do exame se dá em 7 dias uteis</p>
            <p>Caso passe da data limite entre em contato direto com sua repartição para auxilio</p>
            <p>• Para cancelamento da solicitação prazo de 24horas</p>
            <p>Caso deseje o cancelamento da solicitação e tendo passado o prazo de 24 horas</p>
            <p>Favor ligar para a repartição responsável</p>
           </div> 

          <div class="btn-card-agendado"> 
           <button type="button" class="Cancela-Agenda-agendado" id="CancelaAgendaAgendado">
            Cancelar solicitação
            </button>

            <button type="button" class="Comprovante-Agenda-agendado" id="ComprovanteAgendaAgendado">
            Imprimir comprovante
            </button>
           </div> 

        </div>
        <footer class="footer-card-agendado">
           
            <p><svg width="42" height="42" viewBox="0 0 42 42" fill="none"
           xmlns="http://www.w3.org/2000/svg">
           <circle cx="21" cy="21" r="18"
           stroke="#1769D5" stroke-width="2.5"/>
           <path d="M21 18V29"
           stroke="#1769D5" stroke-width="2.5"
           stroke-linecap="round"/>
           <circle cx="21" cy="12.5" r="1.5"
           fill="#1769D5"/>
           </svg>
           Por favor, chegue com 15 minutos de antecedência e leve seus documentos pessoais.</p>
            <p>Em caso de dúvidas entre em contato com a nossa central de atendimento.</p>
        </footer>
            
        </div>`;

    this.reset();
});

/* -------------------------- Simulação de cadastro ----------------------------*/
document.getElementById('form-cadastro').addEventListener('submit', function(e) {
    e.preventDefault();

    alert('Login realizado com sucesso!');
});
/* ----------------------- mostra médicos presentes ----------------------------*/
function mostrarMedicos(botao) {
    const medicos = botao.nextElementSibling;
    const visivel = medicos.style.display === "block";

    /* esconde todos os outros */
    document.querySelectorAll(".Doutores").forEach(div => div.style.display = "none");

    /* alterna o atual */
    medicos.style.display = visivel ? "none" : "block";
}


/*-------------- alteração de cores ao clicar no button --------------------*/
function alterarCor(botaoClicado) {
    // Remove a classe ativa de todos os botões
    const todosBotoes = document.querySelectorAll('.nav-btn');
    todosBotoes.forEach(botao => {
        botao.classList.remove('nav-btn-ativo');
    });
    
    // Adiciona a classe ativa apenas ao botão clicado
    botaoClicado.classList.add('nav-btn-ativo');
}

/* ----------------------- Função BtnSUS (versão única) -------------------- */
function BtnSUS(id, botao) {
    // Esconde todos os blocos de conteúdo
    const conteudos = document.querySelectorAll('.conteudoSUS');
    conteudos.forEach(c => c.style.display = 'none');

    // Remove a classe "ativo" de todos os botões
    const botoes = document.querySelectorAll('.ActionsMySus-btn');
    botoes.forEach(b => b.classList.remove('ActionsMySus-btn-ativo'));

    // Mostra o conteúdo clicado
    document.getElementById(id).style.display = 'block';

    // Destaca o botão ativo
    botao.classList.add('ActionsMySus-btn-ativo');
}


/* ----------------------- Outdoor login ----------------------------*/
const imagens = [

    "../img/sus imagem.jpg",
    "../img/MelhorasSus.PNG",
    "../img/MelhorasSus2.PNG",
    "../img/LoginsBanners01.PNG",
    "../img/LoginsBanners02.PNG"

];

let index = 0;

const slide = document.getElementById("slideCadaster");

setInterval(() => {

    index++;

    if(index >= imagens.length) {
        index = 0;
    }

    slide.src = imagens[index];

}, 10000);

/*---------------------------------------------------------------------------------*/



/*---------------------- OUTDOOR DE NOTICIAS ----------------------------------------*/
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let atual = 0;

function trocarSlide(index){

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    atual = index;
}

setInterval(() => {

    atual++;

    if(atual >= slides.length){
        atual = 0;
    }

    trocarSlide(atual);

}, 6000);


dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        trocarSlide(index);

    });

});


/*-----------------------------------------------------------------------------------*/



/* ---------------------- Calendario de médicos disponiveis ----------------------*/

const DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex"];
const HORAS = [
    "07:00",
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00"
    
];

function renderAgenda() {

    const agendaGrid = document.getElementById("agendaGrid");

    let html = '';

    html += `<div class="agenda-head">Horário</div>`;

    DIAS.forEach(d => {

        html += `
        <div class="agenda-head">
            ${d}
        </div>`;

    });

    HORAS.forEach(hora => {

        html += `
        <div class="agenda-time">
            ${hora}
        </div>`;

        for(let i = 0; i < 5; i++){

            const sorteio = Math.floor(Math.random() * 3);

            if(sorteio === 0){

                html += `
                <div class="slot slot-disponivel">
                    Livre
                    <small>Clínico Geral</small>
                </div>`;
            }

            else{

                html += `
                <div class="slot slot-fechado">
                    Aberto
                </div>`;
            }
        }
    });

    agendaGrid.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", () => {
    renderAgenda();
});
/*-------------------------- FOOTER APARECENDO EM CADA PAGINA ----------------*/


const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

});

observer.observe(document.querySelector(".infromationsSCS"));
/*-----------------------------------------------------------------------------*/

/* ---------- MOBILE: esconde a barra de navegação enquanto o teclado está aberto ---------- */
/* Sem isso, a barra fixa de baixo "flutua" por cima do campo que a pessoa está digitando. */
const CAMPOS_DE_TEXTO = "input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]), textarea, select";
document.addEventListener("focusin", (e) => {
    if (e.target.matches(CAMPOS_DE_TEXTO)) document.body.classList.add("teclado-aberto");
});
document.addEventListener("focusout", () => {
    document.body.classList.remove("teclado-aberto");
});
