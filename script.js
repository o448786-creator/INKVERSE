const obras = [
  {
    id:1,titulo:"Classroom of the Elite Vol. 1",tipo:"mangá",preco:10.00,checkoutUrl:"",
    info:"Ação • 2 capítulos de demonstração",capa:"assets/capas/classroom-vol1.jpeg",
    capitulos:[
      {nome:"Cap. 01 - O Despertar",bloqueado:false,paginas:["assets/paginas/classroom/cap1-01.svg","assets/paginas/classroom/cap1-02.svg","assets/paginas/classroom/cap1-03.svg"]},
      {nome:"Cap. 02 - Sombras na Vila",bloqueado:false,paginas:["assets/paginas/classroom/cap2-01.svg","assets/paginas/classroom/cap2-02.svg","assets/paginas/classroom/cap2-03.svg"]}
    ]
  },
  {
    id:2,titulo:"Heróis do Cerrado",tipo:"gibi",preco:0,checkoutUrl:"",
    info:"Aventura • Edição gratuita",capa:"assets/capas/herois-do-cerrado.jpeg",
    capitulos:[{nome:"Ed. #01 - Alerta na Chapada",bloqueado:false,paginas:["assets/paginas/herois/herois do cerrado/heróis do cerrado pag1.jpeg","assets/paginas/herois/herois do cerrado/heróis do cerrado pag2.jpeg","assets/paginas/herois/herois do cerrado/heróis do cerrado pag3.jpeg","assets/paginas/herois/herois do cerrado/heróis do cerrado pag4.jpeg"]}]
  },
  {
    id:3,titulo:"Crônicas de Neon",tipo:"ebook",preco:19.90,checkoutUrl:"",
    info:"Sci-Fi • Cap. 1 grátis + volume completo",capa:"assets/capas/cronicas-de-neon.jpeg",
    capitulos:[
      {nome:"Cap. 01 - Prévia Gratuita",bloqueado:false,paginas:["assets/paginas/neon/cap1-01.jpeg","assets/paginas/neon/cap1-02.svg","assets/paginas/neon/cap1-03.svg"]},
      {nome:"Cap. 02 - Volume Completo",bloqueado:true,paginas:["assets/paginas/neon/cap1-01.jpeg","assets/paginas/neon/cap1-02.svg","assets/paginas/neon/cap1-03.svg"]}
    ]
  },
  {
    id:4,titulo:"Samurai do Sertão - Vol. 2",tipo:"mangá",preco:14.50,checkoutUrl:"",
    info:"Faroeste • Edição digital",capa:"assets/capas/samurai-do-sertao.jpeg",
    capitulos:[
      {nome:"Cap. 01 - Degustação",bloqueado:false,paginas:["assets/paginas/samurai/cap1-01.jpeg","assets/paginas/samurai/cap1-02.svg"]},
      {nome:"Cap. 02 ao 06 - E-book Completo",bloqueado:true,paginas:[]}
    ]
  },
  {
    id:5,titulo:"one pice - Vol. 1",tipo:"mangá",preco:0.00,checkoutUrl:"",
    info:"pirataria • Edição digital",capa:"assets/capas/one pice vol.1.jpeg",
    capitulos:[
      {nome:"Cap. 01 - Degustação",bloqueado:false,paginas:["assets/paginas/one pice/one pice pag1.JPG","assets/paginas/one pice/one pice pag3.JPG","assets/paginas/one pice/one pice pag2.JPG"]},
      {nome:"Cap. 02 ao 06 - E-book Completo",bloqueado:true,paginas:[]}
    ]
  },
  {
    id:6,titulo:"demo slayer - Vol. 1",tipo:"mangá",preco:12.00,checkoutUrl:"",
    info:"gurreiros com espadas magicas • Edição digital",capa:"assets/capas/demon slayer vol.1.jpeg",
    capitulos:[
      {nome:"Cap. 01 - Degustação",bloqueado:false,paginas:["assets/paginas/demon slayer/demon slayer pag1.jpeg","assets/paginas/demon slayer/demon slayer pag2.jpeg"]},
      {nome:"Cap. 02 ao 06 - E-book Completo",bloqueado:true,paginas:[]}
    ]
  },
  {
    id:6,titulo:"naruto - Vol. 1",tipo:"mangá",preco:15.00,checkoutUrl:"",
    info:"ninjas • Edição digital",capa:"assets/capas/naruto vol.1.jpeg",
    capitulos:[
      {nome:"Cap. 01 - Degustação",bloqueado:false,paginas:["assets/paginas/demon slayer/demon slayer pag1.jpeg"]},
      {nome:"Cap. 02 ao 06 - E-book Completo",bloqueado:true,paginas:[]}
    ]
  }
];

let filtroAtual="todos", termoBusca="", obraAberta=null, capIndex=0, pagIndex=0, modoLeitura="pagina", carrinho=[];

function formatarPreco(valor){return valor===0?"Grátis":"R$ "+valor.toFixed(2).replace(".",",");}
function atualizarBusca(texto){termoBusca=texto.toLowerCase().trim();renderCatalogo();}

function renderCatalogo(){
  const grid=document.getElementById("catalogo"); grid.innerHTML="";
  const filtrados=obras.filter(o=>{
    const passaFiltro=filtroAtual==="todos"||(filtroAtual==="gratis"&&o.preco===0)||(filtroAtual==="pago"&&o.preco>0)||o.tipo===filtroAtual;
    const passaBusca=!termoBusca||o.titulo.toLowerCase().includes(termoBusca)||o.info.toLowerCase().includes(termoBusca);
    return passaFiltro&&passaBusca;
  });
  if(!filtrados.length){grid.innerHTML='<div class="vazio">Nenhuma obra encontrada.</div>';return;}
  filtrados.forEach(o=>{
    const gratis=o.preco===0,card=document.createElement("div");card.className="card";
    card.innerHTML=`
      <div class="capa-wrap"><img src="${o.capa}" alt="Capa de ${o.titulo}" loading="lazy">
      <span class="selo-preco ${gratis?"selo-gratis":"selo-pago"}">${formatarPreco(o.preco)}</span></div>
      <div class="info"><div><div class="tag">${o.tipo}</div><div class="titulo">${o.titulo}</div><div class="meta">${o.info}</div><div class="preco">${formatarPreco(o.preco)}</div></div>
      <div class="botoes-card"><button class="btn-primario ${gratis?"btn-gratis":""}" onclick="abrirLeitor(${o.id})">${gratis?"Ler Grátis":"Ver Prévia"}</button>
      ${gratis?"":`<button class="btn-secundario" onclick="adicionarCarrinho(${o.id})">Comprar</button>`}</div></div>`;
    grid.appendChild(card);
  });
}
function filtrar(tipo,btn){filtroAtual=tipo;document.querySelectorAll(".filtros button").forEach(b=>b.classList.remove("ativo"));btn.classList.add("ativo");renderCatalogo();}
function abrirLeitor(id){
  obraAberta=obras.find(o=>o.id===id);if(!obraAberta)return;capIndex=0;pagIndex=0;modoLeitura="pagina";
  document.getElementById("leitor-titulo").textContent=obraAberta.titulo;
  document.getElementById("seletor-capitulo").innerHTML=obraAberta.capitulos.map((c,i)=>`<option value="${i}">${c.nome}</option>`).join("");
  document.getElementById("modal-leitor").classList.add("aberto");renderLeitor();
}
function trocarCapitulo(n){capIndex=Number(n);pagIndex=0;renderLeitor();}
function mudarModo(m){modoLeitura=m;document.getElementById("btn-modo-pag").classList.toggle("ativo",m==="pagina");document.getElementById("btn-modo-web").classList.toggle("ativo",m==="webtoon");renderLeitor();}
function renderLeitor(){
  if(!obraAberta)return;
  const area=document.getElementById("area-paginas"),controles=document.getElementById("controles-pag"),cap=obraAberta.capitulos[capIndex];
  if(!cap)return;
  if(cap.bloqueado){
    controles.style.display="none";area.classList.remove("modo-webtoon");
    area.innerHTML=`<div class="aviso-bloqueio"><h2>🔒 Conteúdo exclusivo</h2><p>Este capítulo faz parte da edição completa de <strong>${obraAberta.titulo}</strong>.</p><p>Valor: <strong>${formatarPreco(obraAberta.preco)}</strong></p><button class="btn-primario" onclick="adicionarCarrinho(${obraAberta.id})">Adicionar ao carrinho</button></div>`;
    return;
  }
  if(modoLeitura==="webtoon"){
    area.classList.add("modo-webtoon");controles.style.display="none";
    area.innerHTML=cap.paginas.map((src,i)=>`<img src="${src}" alt="Página ${i+1}" loading="lazy">`).join("");return;
  }
  area.classList.remove("modo-webtoon");controles.style.display="flex";
  if(!cap.paginas.length){area.innerHTML='<div class="aviso-bloqueio">Nenhuma página disponível.</div>';return;}
  pagIndex=Math.max(0,Math.min(pagIndex,cap.paginas.length-1));
  area.innerHTML=`<img src="${cap.paginas[pagIndex]}" alt="Página ${pagIndex+1}">`;
  document.getElementById("contador-pag").textContent=`Página ${pagIndex+1} de ${cap.paginas.length}`;
  document.getElementById("btn-ant").disabled=pagIndex===0;document.getElementById("btn-prox").disabled=pagIndex===cap.paginas.length-1;
}
function mudarPagina(delta){pagIndex+=delta;renderLeitor();}
function adicionarCarrinho(id){
  const item=obras.find(o=>o.id===id);if(!item)return;
  if(item.preco===0){alert("Esta obra é gratuita.");return;}
  if(!carrinho.some(p=>p.id===id))carrinho.push(item);else alert("Esta obra já está no carrinho.");
  atualizarQuantidadeCarrinho();abrirCarrinho();
}
function atualizarQuantidadeCarrinho(){document.getElementById("qtd-carrinho").textContent=carrinho.length;}
function removerCarrinho(id){carrinho=carrinho.filter(i=>i.id!==id);atualizarQuantidadeCarrinho();renderCarrinho();}
function abrirCarrinho(){renderCarrinho();document.getElementById("modal-carrinho").classList.add("aberto");}
function renderCarrinho(){
  const lista=document.getElementById("lista-carrinho");
  if(!carrinho.length){lista.innerHTML='<p style="color:var(--muted);padding:20px 0;text-align:center">Seu carrinho está vazio.</p>';document.getElementById("valor-total").textContent="0,00";return;}
  lista.innerHTML=carrinho.map(i=>`<div class="item-carrinho"><div class="item-info"><strong>${i.titulo}</strong><div class="item-preco">${formatarPreco(i.preco)}</div></div><div class="item-acoes"><button class="btn-remover" onclick="removerCarrinho(${i.id})">Remover</button></div></div>`).join("");
  const total=carrinho.reduce((s,i)=>s+i.preco,0);document.getElementById("valor-total").textContent=total.toFixed(2).replace(".",",");
}
function copiarPix(){
  const chave=document.getElementById("chave-pix").textContent.trim();
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(chave).then(()=>alert("Chave Pix copiada!")).catch(()=>alert("Chave Pix: "+chave));else alert("Chave Pix: "+chave);
}
function finalizarCompra(){
  if(!carrinho.length){alert("Seu carrinho está vazio.");return;}
  if(carrinho.length===1&&carrinho[0].checkoutUrl){window.open(carrinho[0].checkoutUrl,"_blank");return;}
  alert("Configure o link do seu checkout em checkoutUrl ou use a chave Pix exibida acima.");
}
function fecharModal(id){document.getElementById(id).classList.remove("aberto");}
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.classList.remove("aberto");}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal").forEach(m=>m.classList.remove("aberto"));});
renderCatalogo();atualizarQuantidadeCarrinho();


// ==================== PUBLICIDADE ====================
function fecharAnuncio(){
  const anuncio = document.getElementById("anuncio-flutuante");
  if(anuncio) anuncio.classList.add("anuncio-fechado");
}

function reabrirAnuncio(){
  const anuncio = document.getElementById("anuncio-flutuante");
  if(anuncio) anuncio.classList.remove("anuncio-fechado");
}

function anuncioExemplo(){
  alert("Este esço está reservado para a publicidade do seu parceiro.pa");
  return false;
}
