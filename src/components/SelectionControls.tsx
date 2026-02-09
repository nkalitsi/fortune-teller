
type Props = {
    availableOptions: string[] | number[];
    onSelect: (value: string | number)=> void;
}

// console.log("Selection controlss");

export default function SelectionControls( {availableOptions, onSelect} : Props ){
// console.log("Selection controls rendered");
    
    function handleOnClick(o: any){}
    return(
        // <div>Hello selection</div>
        <>
            
        
            <div>
                {availableOptions.map((opt)=>(
                    <button key={opt} onClick={()=>onSelect(opt)}>{opt}</button>
                ))}
            </div>
        </>
    )
}