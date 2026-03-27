import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
const Makepayment = () => {
  const {singleproduct} = useLocation ().state || {}
  const imagepath = "http://ryankifaru.alwaysdata.net/static/images/"
        // declare the state here
        const[phone , setPhone] = useState("")
        // states for posting data
        const [loading , setloading] =useState("")
        const [success , setSuccess] =useState("")
        const [error , seterror] =useState("")
      // function to handlesubmit
      const handlesubmit = async (e) =>{
        e.preventDefault()
        setloading("")
        // envelop
        const formdata = new FormData()

        formdata.append("phone" , phone)
        formdata.append("amount" , singleproduct.product_cost)
        try{
          const response = await axios.post("http://ryankifaru.alwaysdata.net/api/mpesa_payment" , formdata)
          setSuccess(response.data.message)
          setloading("")
        }catch(error){
          seterror(error.message)
          setloading("")
        }
      }

  return (
    <div className="row justify-content-center">
        <h1>Make Payment - Lipa Na Mpesa</h1>
        <div className="col-md-8 card shadow p-4">
            {/* image goes here  */}
            <img src={imagepath + singleproduct.product_photo}  alt="" 
            style={{height : "400px" , objectFit :"none" }} />

            <h5 className='text-info text-start'> {singleproduct.product_name} </h5><br />
            <p className='text-start'> {singleproduct.product_description} </p><br />
            <b className='text-start  text-warning'> Ksh {singleproduct.product_cost} </b><br />
            {/* binding the state  */}
             <h2 className='text-dark'> {loading} </h2> 
             <h2 className='text-warning'> {success} </h2> 
             <h2 className='text-danger'> {error} </h2> 
            <form action="" onSubmit={handlesubmit}>
                <input type="number" placeholder='Enter Phone 254xxxxxxxx'
                 className="form-control" onChange={(e) => setPhone(e.target.value)} /><br />

                <button type='submit' className='btn btn-success w-100'>Make Payment</button>
            </form>
        </div>
    </div>
  )
}

export default Makepayment