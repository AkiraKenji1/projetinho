
"use client";

import campeoes from "../data/campeoes";
import { useState } from "react";
import Timer from "../components/timer";

export default function Home() {
  const [campeao, setCampeao] = useState<string | null>(null); // Estado para armazenar o campeão selecionado
  const [rotaSelecionada, setRotaSelecionada] = useState("TODAS"); // Estado para armazenar a rota selecionada
  const [summonerAtual, setSummonerAtual] = useState(0); // Estado para armazenar o summoner atual
  const [campeoesEscolhidos, setCampeoesEscolhidos] = useState<string[]>([]); // Estado para armazenar os campeões escolhidos
  const [campeoesBanidos, setCampeoesBanidos] = useState<string[]>([]); // Estado para armazenar os campeões banidos
  const [fase, setFase] = useState<"BANIMENTO" | "SELECAO">("BANIMENTO"); // Estado para controlar a fase do jogo

  function confirmarCampeao() {
    if (!campeao) {
      return;
    }

    if (fase === "BANIMENTO") { // PRIMEIRA FASE: BANIMENTO

      if (campeoesBanidos.includes(campeao)) { // Impede banir o mesmo campeão duas vezes
        alert("Esse campeão já foi banido!");
        return;
      }

      const novosBanidos = [...campeoesBanidos, campeao]; // Adiciona o campeão à lista de banidos

      setCampeoesBanidos(novosBanidos);
      setCampeao(null);

      if (novosBanidos.length === 10) { // Quando chegar a 10 banimentos, começa a seleção
        setFase("SELECAO");
      }

      

      return;
    }

    if (campeoesBanidos.includes(campeao)) { // Impede selecionar campeões banidos
      alert("Esse campeão foi banido!");
      return;
    }

    if (campeoesEscolhidos.includes(campeao)) { // Impede selecionar o mesmo campeão duas vezes
      alert("Esse campeão já foi selecionado!");
      return;
    }

    if (summonerAtual >= 10) {
      return;
    }

    setCampeoesEscolhidos((anteriores) => [ // Adiciona o campeão selecionado à lista
      ...anteriores,
      campeao
    ]);

    setCampeao(null);
    setSummonerAtual((atual) => atual + 1); // Avança para o próximo summoner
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

    const nomeArquivo = nomesEspeciais[nome] || nome; // Corrige os nomes especiais para encontrar as imagens

    return `https://ddragon.leagueoflegends.com/cdn/16.23.1/img/champion/${nomeArquivo}.png`;
  }

  return (

    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#030811" }}>



      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 220px", gap: "20px", alignItems: "center", width: "100%", padding: "20px", boxSizing: "border-box" }}>

       


        <div style={{ gridColumn: "1 / 4", display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", marginBottom: "20px" }}>

          



          <div style={{ display: "flex", gap: "10px" }}>

            {[0, 1, 2, 3, 4].map((index) => (
              <div key={index} style={{ width: "75px", height: "75px", background: "#1f2937", border: "1px solid red", color: "white", display: "flex", justifyContent: "center", alignItems: "center", textAlign: "center", fontSize: "11px", padding: "3px", boxSizing: "border-box" }}>
                {campeoesBanidos[index] || ""} 
              </div>
            ))}

          </div>



          



          <div style={{ display: "flex", gap: "10px" }}>

            {[5, 6, 7, 8, 9].map((index) => (
              <div key={index} style={{ width: "75px", height: "75px", background: "#1f2937", border: "1px solid red", color: "white", display: "flex", justifyContent: "center", alignItems: "center", textAlign: "center", fontSize: "11px", padding: "3px", boxSizing: "border-box" }}>
                {campeoesBanidos[index] || ""}
              </div>
            ))}

          </div>

        </div>

        





        <div>
          {[0, 1, 2, 3, 4].map((index) => (
            <div key={index} style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", background: "#071522", color: "white", marginBottom: "10px" }}>
              {campeoesEscolhidos[index] || `Summoner ${index + 1}`}
            </div>
          ))}
        </div>

        



        <div style={{ color: "white", textAlign: "center", position: "absolute", top: "40px", left: "50%", transform: "translateX(-50%)", fontSize: "30px" }}>
          <Timer key={`${fase}-${campeoesBanidos.length}-${summonerAtual}`} /> {/*o timer reinicia a cada banimento e quando troca a fase de BANIMENTO para a fase de SELECAO*/}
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
                .map((campeao) => {

                  const estaBanido = campeoesBanidos.includes(campeao.nome); // Verifica se o campeão foi banido
                  const estaEscolhido = campeoesEscolhidos.includes(campeao.nome); // Verifica se o campeão já foi escolhido

                  return (
                    <div
                      className="campeao"
                      key={campeao.nome}
                      onClick={() => {
                        if (estaBanido || estaEscolhido) { // Impede clicar em campeões indisponíveis
                          return;
                        }



                        setCampeao(campeao.nome);
                      }}
                      style={{
                        filter: estaBanido ? "grayscale(100%)" : "none", // Deixa a imagem cinza quando o campeão é banido
                        opacity: estaBanido ? 0.5 : 1, // Apenas a cor que muda mesmo
                        cursor: estaBanido || estaEscolhido ? "not-allowed" : "pointer" // não permite clicar em campeões banidos ou já escolhidos
                      }}
                    >
                      <img
                        src={pegarImagem(campeao.nome)}
                        alt={campeao.nome}
                      />

                      <span>{campeao.nome}</span>
                    </div>
                  );
                })}

            </div>
          </div>
        </div>

        

        <div>
          {[5, 6, 7, 8, 9].map((index) => (
            <div key={index} style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d", color: "white" }}>
              {campeoesEscolhidos[index] || `Summoner ${index + 1}`}
            </div>
          ))}
        </div>

        

        <button
          onClick={confirmarCampeao}
          disabled={!campeao || (fase === "SELECAO" && summonerAtual >= 10)}
          style={{ transform: "translateX(650px)", color: "#c8aa6e", background: "#050b14", border: "1px solid #c8aa6e", fontWeight: "bold", cursor: "pointer", letterSpacing: "2px", fontSize: "20px" }}
        >
          
          <h1>
            {fase === "BANIMENTO" ? "PRONTO" : summonerAtual >= 10 ? "FINALIZADO" : "PRONTO"}
          </h1>
        </button>


      </div>
    </div>
  );
}

//fazer com que os campeões apareçam no invocador 1. CONCLUIDO
//Aparecer mais campeões e conseguir colocar eles no invocador 1. CONCLUIDO
//Caixa de banimento. CONCLUIDO
//Adicionar a foto dos campeões. CONCLUIDO
//Deixar o site mais bonito. ANDAMENTO
//Acrescentar o tempo de banimento e de escolha. CONCLUIDO
//Quando clicar no personagem e depois no botão PRONTO, ele vai para o invocador 1. CONCLUIDO
//Sessão de Banimentos. ANDAMENTO
