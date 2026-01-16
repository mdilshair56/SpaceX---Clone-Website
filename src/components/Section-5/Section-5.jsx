import React from "react";
import Button from 'react-bootstrap/Button';
// import Lottie from "lottie-react";
import "./styles.css";
// import loading from "./loading.json"

function Section5() {
    return(
        <div className="sec5 col-md-12 container">
        <div className="inner-left-bottom fixed col-md">
                <h2 className="text-1 goes-mission"> To Make Life <br/> Multiplanetary </h2>
                <Button variant="outline-light" className="watch-btn text-1 last-btn"><span className="watch-text">LEARN MORE</span></Button>{' '}
            </div> 
            <div className="col-md-12 img-4">
            <img className="img5" src={require('./img-5.jpg')} />
            {/* <Lottie animationData={loading} loop /> */}
            </div>
        </div>
    )
} 

export default Section5; 