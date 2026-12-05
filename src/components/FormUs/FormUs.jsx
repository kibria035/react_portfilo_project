import React, {useState} from 'react'
import './Form.css'
const FormUs = () => {

    const [ enteredName, setEnteredName] = useState('')
    const [ enteredEmail, setEnteredEmail] = useState('')
    const [ enteredMessage, setEnteredMessage] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        console.log('submitted')
    }
  return (
    

        <form className='form' onSubmit={submitHandler}>
        <div className='form_input'>
            <input type='text' placeholder='Your Name'
            value={enteredName} onChange={e=> setEnteredName(e.target.value)} />
        </div>
        <div className='form_input'>
            <input type='email' placeholder='Your Email'value={enteredEmail} onChange={e=> setEnteredEmail(e.target.value)}  />
        </div>
        <div className='form_input'>
            <textarea rows='10' placeholder='Massege' value={enteredMessage} onChange={e=> setEnteredMessage(e.target.value)} ></textarea>
        </div>
        <button className='submit_btn' type='submite'>Submit</button>
        </form>
  )
}

export default FormUs