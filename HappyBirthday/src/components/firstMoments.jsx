import React from "react";
import  "./style.css";
import './styleHero.css'
import { useEffect, useState } from "react";
import ultrasound from '../assets/Youth/ultrasound.JPG';
import justABaby1 from '../assets/Youth/JustABaby.JPG';
import justABaby2 from '../assets/Youth/JustABabyAgain.JPG'
import justABaby3 from '../assets/Youth/RedDress.JPG'
import justABaby4 from '../assets/Youth/OhCiara.JPG'
import justABaby5 from '../assets/Youth/AwwwSoCute!.JPG'
import justABaby6 from '../assets/Youth/Aww.JPG'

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
const FirstMoments = ({onNext,onBack}) =>{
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
            <div className="General-Box">
                <div className="Image-Box">
                    <img src={justABaby1} alt = "You as a baby"/>
                    <h2>You're here!</h2>
                    <p>
                        You finally were born December 21st, 2005 in the Hospital, and here is a picture your parents sent me!
                    </p>
                </div>
                <h2>But wait, they sent me MORE!!!</h2>
            </div>
            <div className="General-Box">
                <div className="Image-Box">
                    <img src = {justABaby2} alt = "you as a baby"/>
                    <h2> Here's another baby pic I got!</h2>
                    <p>You look so cute here! I tried to get your parents to send me how old in each photo, but they must have forgotten</p>
                    <p>So, I'll ask you when you get this present!</p>
                </div>
            </div>
            <div className="General-Box">
                <h2>Here are the rest of the baby pictures I have, look through them, admire them, 
                    and be prepared for what's to come next!</h2>
                <div className ="Image-Box">
                    <img src = {justABaby3} alt = "you as a baby again"/>
                </div>
                <div className ="Image-Box">
                    <img src = {justABaby4} alt = "you as a baby again"/>
                </div>
                <div className ="Image-Box">
                    <img src = {justABaby5} alt = "you as a baby again"/>
                </div>
                <div className ="Image-Box">
                    <p>I think this one is my favorite!</p>
                    <img src = {justABaby6} alt = "you as a baby again"/>
                </div>
            </div>
            <div className="General-Box">
                <div className="Change-Page-Buttons">
                        <button className="button" onClick={onBack}>Previous Page</button>
                        <button className="button" onClick={onNext}>Next Page</button>
                </div>
            </div>
        </div>
    </>
)};
export default FirstMoments;
