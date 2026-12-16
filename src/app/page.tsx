"use client";

import campeoes from "../data/campeoes";
import { useState } from "react";
import Timer from "../components/timer";

export default function Home() {
  const [campeao, setCampeao] = useState<string | null>(null); // criando um estado para armazenar o campeão selecionado começando com nulo, porque não tem campeão selecioando :P
  const [rotaSelecionada, setRotaSelecionada] = useState("TODAS");// criando um estado para armazenar a rota selecionada, começando com "TODAS"
  const [summonerAtual, setSummonerAtual] = useState(0);// criando um estado para armazenar o summoner atual, começando com 0
  const [campeoesEscolhidos, setCampeoesEscolhidos] = useState<string[]>([]);// criando um estado para armazenar os campeões escolhidos, começando com um array vazio
  const [campeoesBanidos, setCampeoesBanidos] = useState<string[]>([]);// criando um estado para armazenar os campeões banidos, começando com um array vazio
  const [fase, setFase] = useState<"BANIMENTO" | "SELECAO">("BANIMENTO");// criando um estado para armazenar a fase do jogo, que pode ser "BANIMENTO" ou "SELECAO", começando com "BANIMENTO"

{campeoes.map((nome) => {

  const campeaoBanido = campeoesBanidos.includes(nome);
  if 

  return (
    <div className="campeao" key={nome}>
      {nome}
    </div>
  );

})}

function confirmarCampeao() { 
  if (!campeao) {
    return;
  }

  if (fase === "BANIMENTO") { // primeira fase, banimento
      if (campeoesBanidos.includes(campeao)) {// Impede de banir o mesmo campeão duas vezes
    alert("Esse campeão já foi banido!");
    return;
 }   

const novosBanidos = [...campeoesBanidos, campeao];
setCampeoesBanidos(novosBanidos);
setCampeao(null);

  }


    const novosBanidos = [...campeoesBanidos, campeao];// Adiciona o campeão ao array de banidos

    setCampeoesBanidos(novosBanidos);
    setCampeao(null);

   
    if (novosBanidos.length === 10) { // Quando chegar a 10 banimentos, começa a seleção
      setFase("SELECAO");
    }

  if (campeoesEscolhidos.includes(campeao)) { // se um campeão já foi selecionado, exibe um alerta e retorna sem fazer nada
  alert("Esse campeão já foi selecionado!");
  return;
}

  if (summonerAtual >= 10) {
    return;
  }

  setCampeoesEscolhidos((anteriores) => [ // set a lista de campeões escolhidos, adicionando o campeão selecionado à lista
    ...anteriores,
    campeao
  ]);
  setCampeao(null);
  setSummonerAtual((atual) => atual + 1);
  return;
}


function pegarImagem(nome: string) {
  const nomesEspeciais: { [key: string]: string } = {
    "Kha'Zix": "Khazix",
    "LeBlanc": "Leblanc",
    "Aurelion Sol": "AurelionSol",
    "Bel'Veth": "Belveth",
    "Cho'Gath": "Chogath",
    "Dr. Mundo": "DrMundo",
    "Jarvan IV": "JarvanIV",
    "Master Yi": "MasterYi",
    "Miss Fortune": "MissFortune",
    "Nunu & Willump": "Nunu",
    "Kai'Sa": "Kaisa",
    "Kog'Maw": "KogMaw",
    "K'Sante": "KSante",
    "Lee Sin": "LeeSin",
    "Rek'Sai": "RekSai",
    "Renata Glasc": "Renata",
    "Tahm Kench": "TahmKench",
    "Twisted Fate": "TwistedFate",
    "Vel'Koz": "Velkoz",
    "Wukong": "MonkeyKing",
    "Xin Zhao": "XinZhao",
  };

  const nomeArquivo = nomesEspeciais[nome] || nome;

  return `https://ddragon.leagueoflegends.com/cdn/16.23.1/img/champion/${nomeArquivo}.png`;
}



  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "right",  background: "gray"}}>
      
      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 220px", gap: "20px", alignItems: "center", width: "100%", padding: "20px", boxSizing: "border-box"}}>
        




<div style={{ gridColumn: "1 / 4",display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", marginBottom: "20px"
}}>

 
  <div style={{ display: "flex", gap: "10px" }}>
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
  </div>

 
  <div style={{ display: "flex", gap: "10px" }}>
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
    <div style={{ width: "60px", height: "60px", background: "#1f2937", border: "1px solid red" }} />
  </div>

</div>




        <div> 
    {[0, 1, 2, 3, 4].map((index) => (
    <div key={index} style={{width: "220px", height: "75px", border: "1px solid #3b82f6", background: "#1f2937", color: "white" }}>
      {campeoesEscolhidos[index] || `Summoner ${index + 1}`} 

    </div>
  ))}
</div>





 <div style={{ color: "white", textAlign: "center", position: "absolute", top: "40px", left: "50%", transform: "translateX(-50%)", fontSize: "30px" }}>
  <Timer />
</div>

<div className="areaSelecao">

<div className="rotas">

  <button onClick={() => setRotaSelecionada("TODAS")}>TODAS</button>
  <button onClick={() => setRotaSelecionada("TOP")}>TOP</button>
  <button onClick={() => setRotaSelecionada("JUNGLE")}>JUNGLE</button>
  <button onClick={() => setRotaSelecionada("MID")}>MID</button>
  <button onClick={() => setRotaSelecionada("ADC")}>ADC</button>
  <button onClick={() => setRotaSelecionada("SUPORTE")}>SUP</button>

</div>


<div className="painelCampeoes">

  <div className="gradeCampeoes">

    {campeoes
      .filter((campeao) =>
        rotaSelecionada === "TODAS" || campeao.rotas.includes(rotaSelecionada)
      )
      .map((campeao) => (
        <div
          className="campeao"
          key={campeao.nome}
          onClick={() => setCampeao(campeao.nome)}
        >
          <img
            src={pegarImagem(campeao.nome)}
            alt={campeao.nome}
          />

          <span>{campeao.nome}</span>
        </div>
      ))}

  </div>
</div>
    </div>



<div>
  {[5, 6, 7, 8, 9].map((index) => (
    <div key={index} style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d", color: "white"}}>
      {campeoesEscolhidos[index] || `Summoner ${index + 1}`}
    </div>
  ))}
</div>
        




<button
  onClick={confirmarCampeao} disabled={!campeao || summonerAtual >= 10} style={{ transform: "translateX(550px)", color: "yellow", background: "gray", border: "1px solid yellow", fontWeight: "bold", cursor: "pointer", letterSpacing: "2px",fontSize: "20px", }}>
  <h1>
    {summonerAtual >= 10 ? "Finalizado" : "PRONTO"}
  </h1>
</button>






      </div>
    </div>

    
  );
}



//fazer com que os campeões aparecam no invocador 1 quando eu clico neles. CONCLUIDO
//Aparecer mais campeões e conseguir colocar eles no invocador 1. CONCLUIDO
//Caixa de banimento.CONCLUIDO
//Adicionar a foto dos campeoes.CONCLUIDO
//Deixar o site mais bonito. ANDAMENTO
//acrecentar o tempo de banimento e de escolha.CONCLUIDO
//Quando eu clicar no personagem e depois no botão pronto, ele vai para o invocador 1 e assim por diante.CONCLUIDO
//Sessão de Banimentos.Andamento 

