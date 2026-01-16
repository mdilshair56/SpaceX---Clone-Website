import React from "react";
import Button from 'react-bootstrap/Button';
import "./styles.css";

function Section1() {
    return(
        <div className="sec1 col-md-12 container">
            <img className="img1" src={require('./Sec1-img.jpg')} />
            <div className="inner-left-bottom col-md-6 container">
                <p className="text-1">Upcoming Launch</p>
                <h2 className="text-1 goes-mission">GOES-U Mission</h2>
                <Button variant="outline-light" className="watch-btn"><span className="watch-text">WATCH</span></Button>{' '}

            </div>
</div>
    )
}
 
export default Section1;