import { useState, useEffect } from "react";
import "./Mode.scss"

export default function Toggle() {
    const [isOn, setState] = useState(false);

    const handleOn = () => {
        setState(!isOn)
    }

    useEffect(() => {
        document.body.style.backgroundColor = isOn ? "black" : "white";
        document.querySelector("h1").style.color = isOn ? "white" : "black";
    }, [isOn])

    return (
        <>
            <button onClick={handleOn} className={isOn ? "dark" : "light"}>{isOn ? "Light" : "Dark"}</button>
        </>
    )
}