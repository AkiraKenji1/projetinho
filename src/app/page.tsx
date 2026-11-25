"use client";

import { useState } from "react";

export default function Home() {
  const [campeao, setCampeao] = useState(null);

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center",  background: "gray"}}>
      
      <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 220px", gap: "20px", alignItems: "center", width: "100%", padding: "20px",  boxSizing: "border-box"}}>
        




<div style={{
  gridColumn: "1 / 4", // 1 ao 4
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  width: "100%",  
  gap: "10px",
  marginBottom: "20px"
}}>

  <div style={{display: "flex", justifyContent: "center", gap: "10px" }}>
  

    <div style={{ width: "70px", height: "70px", background: "#1f2937", border: "1px solid #ef4444" }} />
    <div style={{ width: "70px", height: "70px", background: "#1f2937", border: "1px solid #ef4444" }} />
    <div style={{ width: "70px", height: "70px", background: "#1f2937", border: "1px solid #ef4444" }} />
    <div style={{ width: "70px", height: "70px", background: "#1f2937", border: "1px solid #ef4444" }} />
    <div style={{ width: "70px", height: "70px", background: "#1f2937", border: "1px solid #ef4444" }} />

    
  </div>
</div>





  
        <div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", marginBottom: "10px",background: "#1f2937"}}> {campeao || "Summoner 1"}</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", marginBottom: "10px", background: "#1f2937" }}>Summoner 2</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", marginBottom: "10px", background: "#1f2937" }}>Summoner 3</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", marginBottom: "10px", background: "#1f2937" }}>Summoner 4</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #3b82f6", background: "#1f2937" }}>Summoner 5</div>
        </div>

 <div style={{ color: "white", textAlign: "center", position: "absolute", top: "30px", left: "50%",  transform: "translateX(-50%)", fontSize: "30px"}}>30s</div>
  
  

  <div style={{ display: "grid",gridTemplateColumns: "repeat(5, 70px)", gap: "8px",justifyContent: "center",alignContent: "center", transform: "translateY(-110px)"}}>

  <div onClick={() => setCampeao("Aatrox")}style={{ width: "70px",height: "70px",background: "#374151", border: "1px solid #6b7280"}}>Aatrox</div>
  <div onClick={() => setCampeao("Akali")}style={{ width: "70px", height: "70px", background: "#374151", border: "1px solid #6b7280" }}>Akali</div>
  <div onClick={() => setCampeao("Yone")}style={{ width: "70px", height: "70px", background: "#374151", border: "1px solid #6b7280" }}>Yone</div>
  <div onClick={() => setCampeao("Yasuo")}style={{ width: "70px", height: "70px", background: "#374151", border: "1px solid #6b7280" }}>Yasuo</div>
  <div onClick={() => setCampeao("Zed")}style={{ width: "70px", height: "70px", background: "#374151", border: "1px solid #6b7280" }}>Zed</div>
</div>

        <div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d" }}>Summoner 6</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d" }}>Summoner 7</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d" }}>Summoner 8</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", marginBottom: "10px", background: "#3f1d1d" }}>Summoner 9</div>
          <div style={{ width: "220px", height: "75px", border: "1px solid #ef4444", background: "#3f1d1d" }}>Summoner 10</div>
        </div>





<div className="flex flex-row justify-between gap-1 w-64 mt-2" >
<div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" /> sadasds
<div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" /> adasd
<div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" /> adasdasd
<div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" /> asdasd
<div className="w-10 h-10 border border-gray-400 bg-gray-900 rounded-sm" /> asdasd
</div>






      </div>
    </div>
  );
}


//fazer com que os campeões aparecam no invocador 1 quando eu clico neles. CONCLUIDO
//Aparecer mais campeões e conseguir colocar eles no invocador 1. CONCLUIDO
//Caixa de banimento.ANDAMENTO
