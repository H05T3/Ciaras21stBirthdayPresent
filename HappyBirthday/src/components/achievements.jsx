import React from "react";
import  "./style.css";
import { useEffect, useState } from "react";
//Taekwando
import start from '../assets/KungFu/startOfAJourney.jpg';
import training from '../assets/KungFu/prodigyInTraining.jpg';
import beforeBlackBelt from '../assets/KungFu/beforeTheGreatestAchievement.jpg';
import blackBelt from '../assets/KungFu/blackBelt.jpg';
import whiteBelt from '../assets/KungFu/whiteBelt.jpg';
//fashion
import culturalDress from '../assets/Fashionista/Cultural.jpg';
import chinita from '../assets/Fashionista/Chinita.jpg';
import culture from '../assets/Fashionista/Culture.jpg';
import iconic from '../assets/Fashionista/FashionIcon.jpg';
import bieberFever from '../assets/Fashionista/BieberFever.jpg';
import bieberFan1000 from '../assets/Fashionista/OkJustin.jpg';
import iconic2 from '../assets/Fashionista/RecreatingTheLook.jpg';
import schoolDay from '../assets/Fashionista/SchoolDay.jpg';
//Traveler
import aura1 from '../assets/Fashionista/Aura.jpg';
import aura2 from '../assets/Fashionista/Trip.jpg';
//Skater
import icecold from '../assets/Skater/bornToTheCold.jpg';
import NotOnlyIce from '../assets/Skater/NotOnlyIce.jpg';
import Best from '../assets/Skater/best.jpg';
const Achievements = ({onNext,onBack}) =>{
    return(
    <>
        <div className="page">
            <h1>Lets talk about some achievements you've made!</h1>   
            <div className="General-Box">
                <h2>Road to black belt</h2>
                <p>You started taking taekwondo lessons at a very young age. Because of your
                     hard work, and your unprofound strength at a young age, you became a young
                     prodigy and became a black belt in 2014 at the age of 8! AMAZING!!!
                </p>
                <h3>Here we honour some moments in photos</h3>
                <div className="Image-Box">
                    <img src={whiteBelt}/>
                </div>
                <p>Here is where you're journey starts. With a perfect form, and bloodthirsty soul, you 
                    become fearless master, but hindered by a yellow tag belt...
                </p>
                <div className="Image-Box">
                    <img src={start}/>
                </div>
                <p>Eventually, because of your amazing strength, you work your way up to a full yellow belt, but you
                     strive for more
                </p>
                <div className="Image-Box">
                    <img src={beforeBlackBelt}/>
                </div>
                <p>
                    After a few years, you worked your way up into the big leagues, earning a black and red belt. However, 
                    that's not enough for you. You wanted more... You wanted the black belt. 
                </p>
                <div className="Image-Box">
                    <img src={training}/>
                </div>
                <p>
                    So you start training harder, working hard, training to be more flexible, training to be stronger,
                     breaking boards left right and center. All this hard work will pay off, and you know it, so you 
                     keep pushing, until you're able to break 3 boards all at once!
                </p>
                <div className="Image-Box">
                    <img src={blackBelt}/>
                    <p>
                        Ciara earns her black belt at 8 years old!
                    </p>
                </div>
                <p>
                    One day in 2014, after all your hard work and training, you finally make it, you finally earn the 
                    black belt.
                </p>
                <h3>
                This isn't your only achievement though, and we're all here to honour everything you've done in your
                 past 21 years.
                </h3>
            </div>
            <div className="General-Box">
                <h2>Fashion Icon</h2>
                <p>From a young age, you've been into fashion, drawing inspirations from your culture, friends, and 
                    even celebrities
                </p>
                <div className="Image-Box">
                    <img src={iconic}/>
                </div>
                <p>Starting with the most iconic photos of the time, you became a fashion icon at a young age with this photo debut
                     and even recreating it again in the future.
                </p>
                <div className="Image-Box">
                    <img src={iconic2}/>
                </div>
                <p>Now lets go into some cultural clothing you were in your time, showing you versatile style</p>
                <div className="Image-Box">
                    <img src={culturalDress}/>
                </div>
                <div className="Image-Box">
                    <img src={culture}/>
                </div>
                <div className="Image-Box">
                    <img src = {chinita}/>
                </div>
                <p>And here we'll see some inspiration from a big celebrity!</p>
                <div className="Image-Box">
                    <img src = {bieberFever}/>
                    <p>Big case of the bieber fever</p>
                </div>
                <div className="Image-Box">
                    <img src = {bieberFan1000}/>
                </div>
                <p> And to finish it all, lets see what you brought to school one day!</p>\
                <div className="Image-Box">
                    <img src = {schoolDay}/>
                </div>
            </div>
            <div className="General-Box">
                <h2>World's Greatest Skater!</h2>
                <div className="Image-Box">
                    <img src={icecold}/>
                </div>    
                <p>You were born into the snow, and you chose to skate in it too!</p>
                <div className="Image-Box">
                    <img src={Best}/>
                </div>
                <p>But when it wasn't cold out, you would take to the warm streets to skate!</p>
                <div className="Image-Box">
                    <img src = {NotOnlyIce}/>
                </div>
                <h3>Now if you want to look into some modern things you are known for, go to the next page!</h3>
            </div>    
            <div className="General-Box">
                <div className="Change-Page-Buttons">

                        <button className="button" onClick={onBack}>Previous Page</button>
                        <button className="button" onClick={onNext}>Next Page</button>
                </div>
            </div>
        </div>
        
    </>
    )
}
export default Achievements;