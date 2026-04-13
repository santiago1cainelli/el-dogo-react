import './App.css';

function App(){
  const nombreApp = "el Dogo - Gestion de veterinaria";

  return (
    <>
      <div>
        <h1> {nombreApp} </h1>
        <p>¡Bienvenido! Aca se gestionan los clientes y las mascotas</p>

        <section>
          <h2>Gestion de clientes</h2>
          <h2>Gestion de mascotas</h2>
        </section>
      </div>
    </>
  )
}

export default App;