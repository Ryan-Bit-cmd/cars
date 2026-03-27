import axios from 'axios'
import React ,{useState} from 'react'
import { Link } from 'react-router-dom'
const Signin = () => {
    // declaring the states
    const [ email , setEmail] = useState ("")
    const [password , setPassword] = useState("")
    // defining the three states of posting data
    const [loading , setLoading] = useState("")
    const [success , setSuccess] = useState("")
    const [error , setError] = useState("")

    // function to handle submit
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("please wait....")
        // creating an empty envelop
        const formdata = new FormData()
        formdata.append("email" , email)
        formdata.append("password" , password)
        try{
            const response = await axios.post("http://ryankifaru.alwaysdata.net/api/signin"  , formdata)
            setSuccess(response.data.message)
            setLoading("")
        }catch(error){
            setError(error.message)
            setLoading("")
        }
    }
  return (
    <div className='row mt-2 justify-content-center'>
        <div className="col-md-6 card shadow">
            <h1>Sign in 👤 </h1>
            {/* binding the states */}
            <h2 className='text-warning'> {loading} </h2>
            <h2 className='text-success'> {success} </h2>
            <h2 className='text-danger'> {error} </h2>

            <form action="" onSubmit={handlesubmit} > 
            <input type="email" placeholder='📧 Enter email'
             className='form-control' onChange={(e)=> setEmail(e.target.value)}/><br />
            <input type='password' placeholder='🔑 Enter password' 
            className='form-control' onChange={(e) => setPassword(e.target.value)} /><br />
            <button type='submit' className='btn btn-dark w-100 '  >Sign in</button><br /><br />

            <p>Don't have an account? <Link to ="/Signup">Signup</Link> </p>
            </form>
        </div>
    </div>
    
  )
}

export default Signin