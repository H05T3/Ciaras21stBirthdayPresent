import React from "react";
import './styleHero.css';
import { useState } from "react";
//import Page1 from "./firstMoments";


const Hero = ({onNext}) => {
    return(
        <>
        <div className = "page">
            <div className="Welcome">
                <h1>
                    Happy Birthday Ciara!!!
                </h1>
            </div>
            <div className="Start-Recap">
                <h2>
                    I hope you are having a beautiful, and fun day so far baby!
                </h2>
                <p> 
                    I love you baby and I wanted to establish a website to commemerate you, and honour your life! 
                </p>
                <p>
                    This website isn't fully complete really, and is very rushed, so i'm sorry if it isn't the best of my work that you've seen,
                    but I wanted to give you a small recap of your life up to this point! Atleast I will try my best!!
                </p>
                <p>
                    I've asked your parents to send me some photos of you, and some key moments in your life that I wanted to show here,
                    through this website! When you are ready, click the button below to see the next page!
                </p>
            </div>
            <div className="ClickME-card">
                <button type = "button" onClick={onNext}>CLICK ME!!!</button>
            </div>
        </div>
        </>
    );
};
export default Hero;