import React , {useState} from 'react'
import axios from 'axios'
const Addproduct = () => {
    // declaring ourstates here
    const[product_name ,setProductName] = useState("")
    const[product_Description , setProductDescription] =useState("")
    const [product_cost , setProductCost] = useState("")
    const [ product_photo ,setProductPhoto] = useState("")

    // three state for posting data
    const [ loading , setLoading] = useState("")
    const [ success , setSuccess] = useState("")
    const [ error , setError] = useState("")
    // function to handle submit
    const handlesubmit = async (e) =>{
        e.preventDefault()
        setLoading("please wait...")
        // creating an envelope
        const formdata = new FormData()
        formdata.append("product_name" , product_name)
        formdata.append("product_description" , product_Description)
        formdata.append("product_cost" , product_cost )
        formdata.append("product_photo" , product_photo )
        try{
            const response = await axios.post("http://ryankifaru.alwaysdata.net/api/add_product" , formdata)
            setSuccess(response.data.message)
            setLoading("")
        }catch(error){
        }
    } 

  return (
    <div className="row  justify-content-center  mt-2">
        <div className="col-md-8 card shadow p-4" > 
            <h1 className='text-dark'> Add product 🏪  </h1>
            {/* bind the states */}
            <h2 className='text-warning'> {loading} </h2>
            <h2 className='text-success'> {success} </h2>
            <h2 className='text-danger'> {error} </h2>
            <form action="" onSubmit={handlesubmit} >
                <input type="text" placeholder='Enter product name' 
                className='form-control' 
                onChange={(e) => setProductName 
                (e.target.value)} /><br />
                <textarea name="" id="" className='form-control' 
                placeholder='Enter product Description' 
                onChange={(e) => setProductDescription 
                (e.target.value)}></textarea><br />
                <input type="number" placeholder='Enter product Cost' 
                className='form-control' onChange={(e) => setProductCost
                 (e.target.value)}/><br/>
                <input type="file" accept='image/*' onChange={(e) => 
                setProductPhoto(e.target.files[0])} 
                className='form-control' /><br />

                <button type='submit'
                 className='btn btn-dark my-button '>Add product</button>
            </form>
        </div>
    </div>
  )
}

export default Addproduct