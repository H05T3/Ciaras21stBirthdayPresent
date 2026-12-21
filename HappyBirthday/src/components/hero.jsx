import React from "react";
import './styleHero.css';
import './style.css'
import { useState } from "react";
import number1 from '../assets/number1.png';
import number2 from '../assets/number2.png';

const Hero = ({onNext}) => {
    return(
        <>
        <div className = "page">
            <div className="birthday">
                <img src ={number2}/>
                <img src ={number1}/>
            </div>
            <div className="Welcome">
                <h1>
                    Happy Birthday Ciara!!!
                </h1>
            </div>
            <div className="Start-Recap">
                <h2>
                    I hope you are having a beautiful, and fun day so far!
                </h2>
                <p> 
                    I love you and I wanted to establish a website to commemerate you, and honour your life! 
                </p>
                <p>
                    This website isn't fully complete really, and is very rushed, so i'm sorry if it isn't the best of my work that you've seen,
                    but I wanted to give you a small recap of your life up to this point! Atleast I will try my best!!
                </p>
                <p>
                    I've asked your parents to send me some photos of you, and some key moments in your life that I wanted to show here,
                    through this website! When you are ready, click the button below to see the next page!
                </p>
                <p>
                    I also used your favorite colors to decorate what the website should look like, I hope it's not too bad!
                </p>
            </div>
            <div>
                <button className="button" onClick={onNext}>Start</button>
            </div>
        </div>
        </>
    );
};
export default Hero;