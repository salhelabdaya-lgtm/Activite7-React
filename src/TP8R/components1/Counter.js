import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {increment,decrement,reset} from "../redux1/actions1/counterActions";

function Counter() {

    const count = useSelector(state => state.count);

    const dispatch = useDispatch();

    const [step, setStep] = useState(1);

    return (
        <div>
            <h1>Compteur : {count}</h1>

            <label>Pas :</label>

            <input
                type="number"
                min="1"
                value={step}
                onChange={(e) => setStep(Number(e.target.value))}
            />

            <br /><br />

            <button onClick={() => dispatch(increment(step))}>
                +
            </button>

            <button onClick={() => dispatch(decrement(step))}>
                -
            </button>

            <button onClick={() => dispatch(reset())}>
                Reset
            </button>

        </div>
    );
}

export default Counter;