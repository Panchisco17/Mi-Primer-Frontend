import React from "react";
import { useState } from "react";

const Sidebar = () => {
    const [contador, setContador] = useState(0)

    function aumentarContador(){
        setContador((numeroActual) => numeroActual + 1)
    }

function reinicioContador(){
    setContador(0)
}

function disminuirContador() {
        setContador((numeroActual) => {
            if (numeroActual <= 0) {
                return 0;
            }
            return numeroActual - 1;
        });
    }

// crear nueva funcion del contador si es 0 y no puede ser numero negativo, se puede descontar numero al contador, pero al llegar a 0 no puede ser negativo

    return(
        <aside className="bg-white p-6 shadow-sm border-gray-200">
            <h2>Sidebar</h2>
            <p>Este Sidebar registra la cantidad de click</p>

            <div>
                <p>Cantidad de click</p>
                <p>{contador}</p>

                <div>
                    <button onClick={aumentarContador} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-black transition">
                        Aumentar
                    </button>

                    <button onClick={disminuirContador} className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-purple-500 transition">
                        Disminuir
                    </button>

                    <button onClick={reinicioContador} className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-red-600 transition">
                        Reiniciar
                    </button>
                </div>
            </div>
        </aside>

    );
};

export default Sidebar