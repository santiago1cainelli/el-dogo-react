import React, { useState } from 'react';
import FormularioCliente from './components/FormularioCliente';
import ClienteItem from './components/ClienteItem';

import './App.css';
function VeterinariaApp() {
    const [clientes, setClientes] = useState([
        { id: 1, nombre: 'Juan Pérez', telefono: '1123456789' },
        { id: 2, nombre: 'Ana Gómez', telefono: '1198765432' },
    ]);

    const agregarNuevoCliente = (nuevoCliente) => {
        setClientes([
            clientes,
            nuevoCliente
        ]);
    };

    return (
        <div className="app-container">
            <h1>El Dogo - Gestión de Pacientes </h1>
            <p>Total de clientes registrados: {clientes.length}</p>
            <section className="dashboard">
                <FormularioCliente onClienteAgregado={agregarNuevoCliente} />
                <h2>Clientes Actuales</h2>
                <ul className="lista-clientes">
                    {clientes.map((cliente) => (
                        <ClienteItem key={cliente.id} cliente={cliente} />
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default VeterinariaApp;