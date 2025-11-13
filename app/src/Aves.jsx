import { useState, useEffect } from "react";

//http//localhost:3000/api/aves
function Aves() {
  const [aves, setAves] = useState([]);

    const [especie, setEspecie] = useState("");
    const [nombre, setNombre] = useState("");
    const [estado, setEstado] = useState("");

    useEffect(() => {
        getAves();
    }, []);

    async function getAves() {
        await fetch("http://localhost:3000/api/aves", {
            method: "GET",
            headers: {
            "Content-Type": "application/json",
        },
    }).then((response) => response.json())
    .then(data => setAves(data));
    
    }

    async function guardarAve(event) {
        event.preventDefault();
        await fetch("http://localhost:3000/api/aves", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ especie, nombre, estado }),
        });
    }

    return (
        <div>
            <h1>Crear Aves</h1>
            <form onSubmit={guardarAve}>
                <input type="text" placeholder="Especie" onChange={(event)=> setEspecie(event.target.value)}/>
                <input type="text" placeholder="Nombre" onChange={(event)=> setNombre(event.target.value)} />
                <input type="text" placeholder="Estado" onChange={(event)=> setEstado(event.target.value)} />
                <button type="submit">Crear</button>
            </form>
            <h1>Listar Aves</h1>
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Especie</th>
                        <th>Estado</th>
                    </tr>
                </thead>
                <tbody>
                    {aves.map((ave) => (
                        <tr key={ave.id}>
                            <td>{ave.nombre}</td>
                            <td>{ave.especie}</td>
                            <td>{ave.estado}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default Aves;