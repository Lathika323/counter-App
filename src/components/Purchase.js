import React,{useState} from 'react'
import img from '../images/bk.png'
function Purchase() {
    const [count, setCount] = useState(0);
  return (
    <>
    <div className="container my-5">
            <h3><strong><em><u>Happy Shopy</u></em></strong></h3>
    </div>
    <br/>
    <div className='container-fluid row'>
            <div className="container row bg-light" style={{ borderStyle:'double',borderRadius:"15px"}}>
            <div className="col-md-4">
                    <div className="card bg-light">
                        <img src={img} className="card-img-top" alt="..."></img>
                        <div className="card-body">
                                <div style={{display:'flex'}}>
                                    <button className='btn btn-dark' style={{borderRadius: '35px',width:'35px',height:'35px', border:"10px",marginRight:'15px'}} onClick={() => {setCount(count+1)}}>+</button>
                                  <form>
                                    <input style={{marginTop:'3px',marginRight:'15px'}} type='number' value={count}>
                                    </input>
                                  </form>
                                  
                                  <button className='btn btn-dark' style={{borderRadius: '35px',width:'35px',height:'35px', border:"10px",textAlign:'center'}} onClick={ () => {setCount(count-1);if(count===0){setCount(0);}}}>-</button>
                                </div>
                        </div>
                    </div>
                </div>
                <div className='col-md-8 card  container-fluid'>
                    <p style={{fontSize:"25px",marginTop:"10px"}}><b>Mercedes-Benz-S-Class Metalic Black</b></p>
                    <p style={{textAlign:"justify"}}> The Mercedes-Benz S-Class is the flagship luxury sedan known for its exceptional comfort, advanced technology, and refined performance. Combining elegant design with cutting-edge innovation, the S-Class offers features like ambient lighting, massage seats, and the MBUX infotainment system. It delivers a smooth and powerful ride, making it a symbol of prestige and sophistication in the world of luxury automobiles.
                        <br/>
                        <br/>
                    <b>$350d (Diesel): Starts at around ₹2.11 crore</b></p>
                    <br/>
                    <br/>
                    <center><button style={{width:'500px'}} className='btn btn-success'>Place Order</button></center>
                    
                </div>
        </div>
        </div>
        
    
    </>
  )
}

export default Purchase
