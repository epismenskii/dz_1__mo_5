const Counter = () => {
        let count = 0

        const increment = () => {
            count ++;
            console.log(count)
        }
        const decrement = () => {
            count --;
            console.log(count)
        }
        return (
        <div>
            <button onClick={increment}>+1 в консоли</button>
            <button onClick={decrement}>-1 в консоли</button>
        </div>
    )
    };
    

export default Counter