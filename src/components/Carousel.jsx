import React from 'react'

const Carousel = () => {
  return (
    <section class="row">
    <div class="col-md-12">
       {/* <!-- a division with carousel content  --> */}
       <div class="carousel slide" data-bs-ride="carousel" id="mycarousel">
          {/* <!-- inner  division --> */}
          <div class="carousel-inner">
             {/* <!-- divsion with image 1 --> */}
              <div class="carousel-item active">
                <img src="cars/escalane.webp" alt="" width={500}/>
              </div>
              {/* <!-- division with image 2 --> */}
               <div class="carousel-item">
                <img src="cars/amg e63.webp" alt="" width={500}/>
               </div>
               {/* <!-- division with image 3 --> */}
                <div class="carousel-item">
                   <img src="cars/c43.webp" alt="" width={500}/>
                </div>
                {/* <!-- division with image 4 --> */}
                 <div class="carousel-item">
                   <img src="cars/EQE.webp" alt="" width={500}/>
                 </div>
          </div>
          {/* <!-- pevious control --> */}
          <a href="#mycarousel" data-bs-slide="prev" class="carousel-control-prev">
             <span class="carousel-control-prev-icon bg-danger"></span>
          </a>
          {/* <!-- next control --> */}
          <a href="#mycarousel" data-bs-slide="next" class="carousel-control-next">
             <span class="carousel-control-next-icon bg-danger"></span>
          </a>
       </div>
    </div>
 </section>
  )
}

export default Carousel