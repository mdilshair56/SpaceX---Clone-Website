import React from "react";
import Button from 'react-bootstrap/Button';
import "./styles.css";

function Section2() {
    return(
        <div className="sec2 col-md-12 container">
            <img className="img2" src={require('./sec2-img.jpg')} />
            <div className="inner-left-bottom fixed col-md-6">
                <p className="text-1">Recent Launch</p>
                <h2 className="text-1 goes-mission">Starlink Mission</h2>
                <Button variant="outline-light" className="watch-btn text-1"><span className="watch-text">REWATCH</span></Button>{' '}

            </div>
</div>
    )
}

export default Section2; 