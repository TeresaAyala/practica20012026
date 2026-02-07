import { useState } from 'react'

function FormularioSuma() {
  const [num1,setNum1] = useState(0)  
  const [num2,setNum2] = useState(0)  
  const resultado=Number(num1)+Number(num2);

  return(
    <>
      <h1>Formulario Suma dos</h1>
      <label>Numero1</label>
      <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)} /><br/>
       <label>Numero2</label>
      <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} /><br/>
       <label>Resultado</label>
      <input type="number" value={resultado} disabled />
    </>

  )
}
export default FormularioSuma;