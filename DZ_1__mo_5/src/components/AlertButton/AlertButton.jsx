const AlertButton = () => {

    const aleButton = () => {
        alert("Кнопка работает")
    };
    
    return (
    <div>
        <button onClick={aleButton}>Кнопка с алёртой</button>
    </div>
  )
}

export default AlertButton