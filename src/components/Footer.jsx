import React from 'react'

const Footer = () => {
  return (
    <div>
             {/* <!-- footer section --> */}
         {/* <!-- child 1 --> */}
            <h2 class="text-center">About us</h2>
            <p>Tumain shop best of the best online shops
               delivaries are fast.you can get us on our
               customer line 0000000000
            </p>
         
         {/* <!-- child 2 --> */}
         
            <h2 class="text-center text-white">Contact us </h2>
        
               <input type="email" placeholder="Enter your Email" class="form-control"/><br/><br/>
               <textarea name="" id="" class="form-control" placeholder="leave a comment"></textarea><br/>
               <input type="submit" value="send message" class="btn btn-outline-danger"/>
            
        
         {/* <!-- child 3 --> */}
         
            <h2 class="text-center text-white">Stay connected</h2>
            <a href="">
               <img src="images/fb.png" alt="fb"/>

            </a>
            <a href="">
               <img src="images/in.png" alt="instagram"/>
            </a>
            <a href="">
               <img src="images/x.png" alt="twitter"/>
            </a>
            <p>follow us on our page.its good to stay connected.</p>

      {/* <!-- end of footer section --></br> */}
    </div>
  )
}
export default Footer