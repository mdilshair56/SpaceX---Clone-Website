import React from "react";
import VideoComponent from "./video";
import Button from 'react-bootstrap/Button';
import "./styles.css";

function Section3() {
    return(
        <div className="sec3 col-md-12 container">
            <div className="inner-left-bottom fixed col-md">
                <p className="text-1 sec3-text">Recent Launch</p>
                <h2 className="text-1 goes-mission">Starship's fourth <br/> flight test</h2>
                <Button variant="outline-light" className="watch-btn text-1"><span className="watch-text">LEARN MORE</span></Button>{' '}
            </div>
            <div className="col-md-12 video1 flight-video">
            <VideoComponent />
            </div>
</div>
    )
}

export default Section3;