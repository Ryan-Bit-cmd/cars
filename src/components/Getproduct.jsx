import axios from 'axios'
import React , {useState , useEffect}  from 'react'
import { useNavigate } from 'react-router-dom'
import Carousel from './Carousel'

const Getproduct = () => {
    let navigate = useNavigate()
    // declare our state here 
    const [loading , setLoading] =useState("")
    const [products , setProducts] = useState([])
    const [error ,setError] = useState("")

    // function to get products
    const getproducts  = async () => {
        setLoading("please wait..")
        try{
            const response = await axios.get("http://ryankifaru.alwaysdata.net/api/getproducts")
            setProducts(response.data)
            setLoading("")
        }catch(error){
            setError(error.message)
            setLoading("")
        }
    }
    // call the function
    useEffect(()=>{
        getproducts()
    }, [])

    console.log(products);
    const imagepath = "http://ryankifaru.alwaysdata.net/static/images/"
    
  return (
    <div className="container-fluid">
        <div className="row">
            {/* carousel goes here */}
            <Carousel/>
            <h1 className='text-light'>Available cars 🏎️</h1>
            {/* binding the state */}
            <h2 >{loading} </h2>
            <h2 className='text-danger text-center'> {error} </h2>

            {products.map(singleproduct =>(
                <div className="col-md-3  p-4  mb-3">
                    <div className='card  shadow h-100 card:hover  body   card 
                    card img'>

                    
                    {/* image goes here */}
                    <img src={imagepath + singleproduct.product_photo}  alt="" style={{height : "250px"}} />
                    {/* card body goes here */}
                    <div className="card-body ">
                        {/* product name goes here */}
                        <h1> {singleproduct.product_name} </h1>
                        {/* product description goes here */}
                            <p> {singleproduct.product_description} </p>
                        {/* product cost goes here */}
                            <b className='text-success  price'> {singleproduct.product_cost} </b><br />
                        {/* purchase  now button */}
                        <button className='btn btn-dark card-btn:hover' onClick={()=> navigate("/makepayment" , {state: {singleproduct}}) } > Purchase now </button>
                        <button className="fav heart  hart:hover">❤️</button>
                    </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Getproduct