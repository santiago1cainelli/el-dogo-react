function ClienteItem({ cliente }) {
    return (
        <li key={cliente.id} className="cliente-item">
            {}
            <strong>{cliente.nombre}</strong> - Tel: {cliente.telefono}
            {}
        </li>
    );
}
export default ClienteItem;