
import './App.css'
//import smth from "./smth"
import React from 'react'
import './components/styleHero.css'
import './components/style.css'
import FirstMoments from "./components/firstMoments.jsx"
import Hero from "./components/hero.jsx"
import Achievements from './components/achievements.jsx'
import Now from './components/now.jsx';
import EndingOne from './components/End.jsx';
import { useState } from 'react';
const pages = [Hero, FirstMoments, Achievements, Now, EndingOne];

const App = () => {
    const [pageIndex, setPageIndex] = useState(0);
    const CurrentPage = pages[pageIndex];
    const goNext = () =>{
        if (pageIndex < pages.length -1){
            setPageIndex(pageIndex + 1);
        }
        window.scrollTo(0,0)
    };

    const goBack = () => {
        if (pageIndex > 0) setPageIndex(pageIndex -1);
        window.scrollTo(0,0)
    };

    return (
        <CurrentPage onNext = {goNext} onBack={goBack}/>
    )
};

export default App
