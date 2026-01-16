import React from "react";
import Button from 'react-bootstrap/Button';
import "./styles.css";

function Section4() {
    return(
        <div className="sec4 col-md-12 container-fluid">
        <div className="inner-left-bottom fixed col-md">
                <h2 className="text-1 goes-mission"> Advancing Human <br/> Spaceflight </h2>
                <Button variant="outline-light" className="watch-btn text-1"><span className="watch-text">LEARN MORE</span></Button>{' '}
            </div> 
            <div className="col-md-12 img-4">
            <img className="img4" src={require('./img4.jpg')} />
            </div>
        </div>
    )
}

export default Section4;