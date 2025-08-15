import React from "react";
import { useState } from "react";


function Semaforo (){

    const [selected, setSelected] = useState("");
    const HandleClick = (color)=>{
        console.log(color)
        setSelected(color)
    }
    
    return(
        <main>
            <div className="palito"></div>
            <div className="contenedordeluces">
                <div className={`rojo ${selected == "rojo" ? "light-on" : ""}`}
                onClick={()=>HandleClick("rojo")} ></div>
                <div className={`amarillo ${selected == "amarillo" ? "light-on" : ""}`}
                onClick={()=>HandleClick("amarillo")}></div>
                <div className={`verde ${selected == "verde" ? "light-on" : ""}`}
                onClick={()=>HandleClick("verde")}></div>
            </div>
        </main>
    )
}

export default Semaforo;