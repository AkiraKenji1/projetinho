"use client";

import campeoes from "../data/campeoes";
import { useState } from "react";
import Timer from "../components/timer";

export default function Home() {
  const [campeao, setCampeao] = useState<string | null>(null); // criando um estado para armazenar o campeão selecionado começando com nulo, porque não tem campeão selecioando :P
  const [rotaSelecionada, setRotaSelecionada] = useState("TODAS");
  const [summonerAtual, setSummonerAtual] = useState(0);
  const [campeoesEscolhidos, setCampeoesEscolhidos] = useState<string[]>([]);
  
{campeoes.map((nome) => ( // mapeia os campeões e cria uma div para cada um deles, com a classe campeao e a key sendo o nome do campeão
  <div className="campeao" key={nome}>
    {nome}
  </div>
))}


function pegarImagem(nome: string) {

    
      if (!campeao) {
        return;
      }

      if (summonerAtual >= 10) {
       return;
      }
        setCampeoesEscolhidos([...campeoesEscolhidos, campeao]);
        setCampeao(null);
        setSummonerAtual(summonerAtual + 1);


  
  const nomesEspeciais: { [key: string]: string } = { // Corrige nomes que possuem identificadores diferentes na Riot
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
    "Xayah": "Xayah",
    "Xin Zhao": "XinZhao",
    "Zoe": "Zoe",

  };

  
  const nomeArquivo = nomesEspeciais[nome] || nome;// Se o nome estiver na lista, utiliza o nome corrigido

  
  return `https://ddragon.leagueoflegends.com/cdn/16.23.1/img/champion/${nomeArquivo}.png`;// url das imagens 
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
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", marginBottom: "10px",background: "#1f2937", color: "white"}}> {campeao || "Summoner 1"}</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", marginBottom: "10px", background: "#1f2937", color: "white" }}>Summoner 2</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", marginBottom: "10px", background: "#1f2937", color: "white" }}>Summoner 3</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", marginBottom: "10px", background: "#1f2937", color: "white" }}>Summoner 4</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", background: "#1f2937", color: "white" }}>Summoner 5</div>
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
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d", color: "white" }}>Summoner 6</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d", color: "white" }}>Summoner 7</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d", color: "white" }}>Summoner 8</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d", color: "white" }}>Summoner 9</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", background: "#3f1d1d", color: "white" }}>Summoner 10</div>
        </div>

        




<button style={{transform: "translateX(550px)", color: "yellow", background: "gray", border: "1px solid yellow", fontWeight: "bold", cursor: "pointer", letterSpacing: "2px", fontSize: "20px",}}>
  <h1>
    PRONTO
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
//acrecentar o tempo de banimento e de escolha.
//Quando eu clicar no personagem e depois no botão pronto, ele vai para o invocador 1 e não vai mais aparecer na lista de campeões. ANDAMENTO

