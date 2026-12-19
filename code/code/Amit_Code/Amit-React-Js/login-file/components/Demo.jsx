

function Child( {thing, drink, onfinish} ) {
    return(
        <>
        <div>I am child, I a have got {thing}, I have {drink}</div>
        <button onDoubleClick={()=> onfinish("toffe")}className ="btn btn-primary">
            Finish thing
        </button>
        <button onDoubleClick={()=> onfinish("juice")} className="btn btn-primary ms-1">
            Finish drink
        </button>
        </>
    )
}

function Demo() {
    const handleFinish = (what) => {
        alert(`I have finished ${what}`)
    }
    return(
        <>
         <Child thing="toffe" drink="juice" onfinish={handleFinish}/>
        </>
    )
}

export default Demo 