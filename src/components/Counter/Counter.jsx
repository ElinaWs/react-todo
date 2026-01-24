import { useState } from 'react';

export const Counter = (props) => {

    const [count, setCount] = useState(props.initValue);

    const handleIncrease = () => {
        setCount(count + 1);
        props.sayHello()
    }

    const handleDecrease = () => {
        setCount(count - 1);
        props.sayHello()
    }

return (
    <div>
        <div>
        My counter now is: {count}
        <div style={{display: 'flex', gap: '10px', marginTop: '10px'}}>
            <button onClick={handleIncrease}>
                Increase
            </button>
            <button onClick={handleDecrease}>
                Decrease
            </button>
        </div>
        </div>
    </div>
)
}