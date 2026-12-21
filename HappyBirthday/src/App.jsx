
import './App.css'
//import smth from "./smth"
import React from 'react'
import FirstMoments from "./components/firstMoments.jsx"
import Hero from "./components/hero.jsx"
import { useState } from 'react';
const pages = [Hero, FirstMoments];

const App = () => {
    const [pageIndex, setPageIndex] = useState(0);
    const CurrentPage = pages[pageIndex];
    const goNext = () =>{
        if (pageIndex < pages.length -1){
            setPageIndex(pageIndex + 1);
        }
    };

    const goBack = () => {
        if (pageIndex > 0) setPageIndex(pageIndex -1);
    };

    return (
        <CurrentPage onNext = {goNext} onBack={goBack}/>
    )
};

export default App
