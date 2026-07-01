import { useState } from "react"

function App() {
  const [datiForm, setDatiForm] = useState({
    nome: "",
    username: "",
    specializzazione: "",
    anni: "",
    descrizione: "",
  })

  
  const cambioInput = (e) => {
    const { name, value } = e.target
    
    setDatiForm({
      ...datiForm,
      [name]: value 
    })
  }

  const invioForm = (e) => {
  e.preventDefault()
  console.log(datiForm);
}

  const Specializzazioni = ["Full Stack", "Frontend", "Backend"]

  return (
    <>
      <h1>Campo registrazione</h1>
      <form onSubmit={invioForm}>
        <h4>Nome</h4>
        <input 
          type="text" 
          placeholder="inserisci nome" 
          value={datiForm.nome} 
          onChange={cambioInput} 
          name="nome" 
        />

        <h4>Username</h4>
        <input 
          type="text" 
          placeholder="inserisci username" 
          value={datiForm.username} 
          onChange={cambioInput} 
          name="username" 
        />

        <h4>Specializzazione</h4>
     
        <select 
          name="specializzazione" 
          value={datiForm.specializzazione} 
          onChange={cambioInput}
        >
          <option value="">Scegli</option>
          {
            Specializzazioni.map((spec, i) => (
             
              <option value={spec} key={i}>{spec}</option>
            ))
          }
        </select>

        <h4>Anni di esperienza</h4>
        <input 
          type="number" 
          value={datiForm.anni} 
          onChange={cambioInput} 
          name="anni" 
        />

        <h4>Breve Descrizione</h4>
        <textarea 
          placeholder="fai una breve descrizione" 
          value={datiForm.descrizione} 
          onChange={cambioInput} 
          name="descrizione" 
        />
        
        <br /><br />
        <button type="submit">Invio</button>
      </form>
    </>
  )
}

export default App