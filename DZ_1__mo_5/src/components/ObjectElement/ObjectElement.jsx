const ObjectElement = () => {
    
    const objectEl = {name: "Eduard",
        hobby: "hiking"
    };

    const showObj = () => {
        console.log(objectEl);
        
    }
    
    return (
        <div>
            <button onClick={showObj}>Кнопка с текстом в консоли</button>
        </div>
        
    )
}

export default ObjectElement