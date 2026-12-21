import React from "react";
import  "./style.css";
import './styleHero.css'
import { useEffect, useState } from "react";
//raver images
import raver1 from '../assets/Now/raver1.jpg';
import raver2 from '../assets/Now/raver2.jpg';
import raver3 from '../assets/Now/raver3.png';
import raver4 from '../assets/Now/raver4.png';
//fashion
import fashion1 from '../assets/Now/fashion1.jpg';
import fashion2 from '../assets/Now/fashion2.JPG';
import fashion3 from '../assets/Now/fashion3.jpg';
import fashion4 from '../assets/Now/fashion4.JPEG';
//cute
import cute from '../assets/Now/cute.JPEG';
const Now = ({onNext,onBack}) => {
    return(
        <>
        <div className="page">
            <h1>Present Day Ciara</h1>
            <h2>Ciara, you are known for so many things, and I can't list them all off, nor do I have
                 enough photos to be able to show them all off, but here are some of my favorite moments
                 together.
            </h2>
            <div className="General-Box">
                <h2>Partying Together</h2>
                <p> One thing that I think is pretty notable, are the raves, parties, and events we go to together.
                     I bring this one to the top because it's something that me and you plan on doing together again
                      soon, and it is also something we both love to do. Our love for music brought us so close together
                     in such a wonderful way, and I hope it keeps on bringing us closer together.
                </p>
                <div className="Image-Box">
                    <img src={raver1}/>
                </div>
                                <div className="Image-Box">
                    <img src={raver2}/>
                </div>
                                <div className="Image-Box">
                    <img src={raver3}/>
                </div>
                                <div className="Image-Box">
                    <img src={raver4}/>
                </div>
            </div>
            <div className="General-Box">
                <h2>Still a fashion icon</h2>
                <p> Even though you've grown up, you stayed in fashion, and have even improved it by a lot. I love
                     your fashion Ciara, and hope you never change it, it's something that you're the best at, and 
                     you always have a vision set before you execute.
                </p>
                <p>Here are some of my favortie pieces</p>
                <div className="Image-Box">
                    <img src={fashion1}/>
                </div>
                                <div className="Image-Box">
                    <img src={fashion2}/>
                </div>
                                <div className="Image-Box">
                    <img src={fashion3}/>
                </div>
                                <div className="Image-Box">
                    <img src={fashion4}/>
                </div>
            </div>
            <div className="General-Box">
                <h2>Honorable Mention: Cutest Girl In the World Award</h2>
                <p>Awarded to Ciara Romero</p>
                <div className="Image-Box">
                    <img src={cute}/>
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
    )
};

export default Now;