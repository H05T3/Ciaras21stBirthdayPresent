import React from "react";
import  "./style.css";
import { useEffect, useState } from "react";
import ultrasound from '../assets/Youth/ultrasound.jpg';

const Birth_Date = new Date("2005-12-21T00:00:00");
function getElapsedSince(startDate){
    const now = new Date();
    const difference = Math.max(0, now.getTime() - startDate.getTime());
    const totalSeconds = Math.floor(difference / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) /3600);
    const minutes = Math.floor((totalSeconds % 3600)/60);
    const seconds = totalSeconds % 60;

    return {days, hours, minutes, seconds};
}
const FirstMoments = () =>{
    const [elasped, setElapsed] = useState(() => getElapsedSince(Birth_Date));
    useEffect(() => {
        const timerID = setInterval(() =>{
            setElapsed(getElapsedSince(Birth_Date));
        }, 1000);
        return () => clearInterval(timerID);
    }, []);
    return(
    <>
        <div className = "page">
            <div className="General-Box">
                <h2>
                    I asked your parents to send me some photos of you while you were growing up : )...
                </h2>
                <p>
                    Lets take a look at some of them!
                </p>
            </div>
            <div className="General-Box">
                <div className="Image-Box">
                    <img src={ultrasound} alt = "UltraSound Image"/>
                    <h2>
                        An image from your ultrasound!
                    </h2>
                    <p>
                        From the day you were born Ciara, you were someone special
                    </p>
                </div>
                <div className="Timer">
                    <h2>
                        From the day you were born, you have lived...
                    </h2>
                    <p>
                        {elasped.days} days, {elasped.hours} hours, {elasped.minutes} minutes, {elasped.seconds} seconds
                    </p>
                </div>
            </div>
        </div>
    </>
)};
export default FirstMoments;
