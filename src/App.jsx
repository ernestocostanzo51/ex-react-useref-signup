import { useState } from "react"

function App() {
 
  const [nome, setNome] = useState("")
  const [username, setUsername] = useState("")
  const [password , setPassword] = useState("")
  const [specializzazione, setSpecializzazione] = useState("")
  const [anni, setAnni] = useState("")
  const [descrizione, setDescrizione] = useState("")

 const letters = "abcdefghijklmnopqrstuvwxyz";
 const numbers = "0123456789";
 const symbols = "!@#$%^&*()-_=+[]{}|;:'\\,.<>?/`~";

  const invioForm = (e) => {
    e.preventDefault()
    
    const datiForm = {
      nome,
      username,
      password,
      specializzazione,
      anni,
      descrizione
    }

    if(anni < 0){
    console.log("età non riconosciuta form non inviato");
    return
    }1
    if(!nome.trim() || !username.trim() || !anni.trim() || !descrizione.trim()  ){
      console.log("alcuni campi sono vuoti form non inviato")
      return
    }
    if(specializzazione === ""){
      console.log("specilizzazione non selezionanta form non inviato")
      return
    }
   if(!passwordValida){
    console.log("password non valitda")
    return
   }
   if(!isDescrizioneValida){
     console.log("descrizione non valida")
     return
   }


    
    console.log("Dati inviati:", datiForm)
  }

  const Specializzazioni = ["Full Stack", "Frontend", "Backend"]

  function validitàPassword(pass){
    if (pass.length < 8) return false;
   const password = pass
   let lettera = false
   let numero = false
   let sinbolo = false
 
   for(let i = 0 ; i<pass.length; i++){
    const carattere = pass[i]

    if(pass.includes(carattere)){
      lettera = true
    }
    if(pass.includes(numbers)){
      numero = true
    }
    if(pass.includes(symbols)){
      sinbolo = true
    }
   }

   return lettera && numero && sinbolo
  }

 const descrizionePulita = descrizione.trim();
 const isDescrizioneValida = descrizionePulita.length >= 100 && descrizionePulita.length <= 1000;

  const passwordValida = validitàPassword(password)

  return (
    <>
      <h1>Campo registrazione</h1>
      <form onSubmit={invioForm}>
        
        <h4>Nome</h4>
        <input 
          type="text" 
          placeholder="inserisci nome" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
        />

        <h4>Username</h4>
        <input 
          type="text" 
          placeholder="inserisci username" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
        />
        <p><strong style={{color : username.length < 6 ? "red" : "green"}}>
          { username.length < 6 ? "almeno 6 caratteri" : "username giusto"}
        </strong></p>

        <h4>Password</h4>
        <input
          type="password"
          placeholder="inserisci password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p><strong style={{color : password.length < 8 ? "red" : "green"}}>
          {passwordValida ? "password valida" : "la password deve essere lunnga almeno 8 caratteri e contenere 1 lettera 1 numero e 1 simbolo"}
        </strong></p>
       
        <h4>Specializzazione</h4>
        <select 
          value={specializzazione} 
          onChange={(e) => setSpecializzazione(e.target.value)}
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
          value={anni} 
          onChange={(e) => setAnni(e.target.value)} 
        />

        <h4>Breve Descrizione</h4>
        <textarea 
          placeholder="fai una breve descrizione" 
          value={descrizione} 
          onChange={(e) => setDescrizione(e.target.value)} 
        />
       <p>
          <strong style={{ color: isDescrizioneValida ? "green" : "red" }}>
            Caratteri: {descrizionePulita.length} (Deve essere compreso tra 100 e 1000)
          </strong>
        </p>
        
        <button type="submit">Invio</button>
      </form>
    </>
  )
}

export default App