import { useState, useEffect } from "react"
import type { Phase } from "../types/Phase";
import type { OpenState } from "../types/OpenState";
import SelectionControls from "./SelectionControls";

export default function FortuneTellerApp(){

    const [fortuneShell, setFortuneShell] = useState<OpenState>("closed");
    const [phase, setPhase] = useState<Phase>("start");
    const [question, setQuestion] = useState("");
    const [selected, setSelected] = useState<number|string>(0);
    const [isOpen, setIsOpen] = useState(false);
    const [remainingMoves, setRemainingMoves] = useState(0);
    const [orientation, setOrientation ] = useState<"vertical" | "horizontal">("vertical");
    const phaseList = ["start", "pickColor", "pickNumber", "revealFortune", "end"];
    const [visibleNumbers, setVisibleNumbers] = useState<number[]>([]);
    const [fortune, setFortune] = useState("");

    const colors = ["red", "yellow", "blue", "green"];
    const numbersVert = [1, 4, 5, 6];
    const numbersHorz = [2, 3, 6, 7];
    const fortuneSelect : Record<number, string> = {
        1: "You will be 1",
        2: "You will be 2",
        3:"You will 3",
        4: "You will 4",
        5: "You will 5",
        6: "You will 6",
        7: "You will 7",
        8: "You will 8",
    };


    function handleSelect(currSelect: string | number){
        console.log("Handle select", currSelect);
        if(typeof currSelect === 'string'){
            const len = currSelect.length;
            setRemainingMoves(len);
        } else {
            setRemainingMoves(currSelect);
        }
        
        
        /** open/close based on len of selection,  */

    }

    useEffect(() => {
        console.log("remainingMoves updated:", remainingMoves);
        performMoves();
      }, [remainingMoves]);

      useEffect(()=>{}, []);
      
    function handleSelectFortune(select: number | string){
        const s = typeof select === 'string' ? parseInt(select) : select;
        setFortune(fortuneSelect[s]);
    }

    function performMoves(){
        console.log("Perform moves; orientation: ", orientation);
        // console.log("Orientation: ", orientation);

        setIsOpen(true);

        if(remainingMoves === 0){
            if(phase === 'pickNumber'){
                setOrientation(prev =>
                    prev === "vertical" ? "horizontal" : "vertical"
                );
            }
            setVisibleNumbers(orientation === "horizontal" ? numbersHorz : numbersVert);
            return;
            console.log("return from perform");
        }

        if(remainingMoves === 1){
            setRemainingMoves(0);
            updatePhase();
            return;
        }

        
        setRemainingMoves(prev => prev - 1);
        setOrientation(prev =>
            prev === "vertical" ? "horizontal" : "vertical"
        );
        // performMoves();
    }

    function updatePhase(){
        if(phase === "start"){
            setPhase("pickColor");
        } 
        else if(phase==="pickColor"){
            setPhase("pickNumber");
        }else if(phase==="pickNumber"){
            setPhase("revealFortune");
        }else if(phase==="end"){
            setPhase("start");
        }
    }

    return(
        <div>
            <div>Fortune Teller App works</div>
            {phase === "start" && (
                <>
                    <p>Are you ready to play?</p>
                    <form onSubmit={(e)=>{
                        e.preventDefault();
                        updatePhase();
                    }}>
                        <label>Enter your question</label>
                        <input type="text"
                            value={question}
                            onChange={(e)=> {
                                setQuestion(e.target.value)}} />
                        <button type="submit">Start Game</button>
                    </form>
                </>
            )}

            {phase === "pickColor" && (
                <>
                    <p>Pick colors:</p>
                    <SelectionControls availableOptions={colors}
                    onSelect={handleSelect} />
                    
                </>
                /** 
                    after select color, send it back to 
                    fortunetellerapp; open close based on len of colors
                    returnedz
                    then its pick color
                     */
            )}
            {phase === "pickNumber" && (
                <>
                    <p>Pick Numbers:</p>
                    <SelectionControls availableOptions={visibleNumbers}
                    onSelect={handleSelect} />
                </>
            )}
            {phase === "revealFortune" && (
                <>
                    <p>Pick Fortune:</p>
                    <SelectionControls availableOptions={visibleNumbers}
                    onSelect={handleSelectFortune} />
                    <p>Fortune: {fortune}</p>
                </>
            )}
            {phase === "end" && (
                <>
                
                </>
            )}            
        </div>
    )   
}