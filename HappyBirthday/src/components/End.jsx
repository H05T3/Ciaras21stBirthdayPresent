import React from "react";
import  "./style.css";
import './styleHero.css'
import { useEffect, useState } from "react";
import thumbsup from '../assets/thumbs-up.png';

const End = ({onBack}) =>{
    return(
        <>
        <div className="page">
            <h1>Happy Birthday Ciara</h1>
            <p>Sadly, this is all I could have come up with in my short time. I tried sneaking around and coding without you knowing
                 what exactly I was coding, but that was hard, and I ran out of time even though I tried spending days on this while you worked.
                 I hope you enjoyed and I hope you have a happy birthday!
            </p>
            <div className="Image-Box"><img src = {thumbsup}/></div>


            <div className="General-Box">
                <div className="Change-Page-Buttons">
                    <button className="button" onClick={onBack}>Previous Page</button>
                </div>
            </div>
        </div>
        </>
    )
}

export default End