import React, { useState, useCallback } from "react";

function App() {

    const [count, setCount] = useState(0);

    const showMessage = useCallback(() => {
        console.log("Hello React");
    }, []);

    return (
        <div>
            <h1>Count: {count}</h1>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <button onClick={showMessage}>
                Show Message
            </button>
        </div>
    );
}

export default App;