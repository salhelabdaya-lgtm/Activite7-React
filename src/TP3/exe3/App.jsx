import React from "react";
import Card from "./Card";

function App() {
  return (
    <div>
        <Card title="présentation">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit ab itaque odio incidunt saepe officia aspernatur et explicabo adipisci asperiores pariatur laudantium, iusto minus beatae odit. Nemo totam enim magni!</p>
        </Card>
        <Card title="Liste">
            <ul>
                <li>HTML</li>
                <li>CSS</li>
            </ul>
        </Card>
    </div>
  )
}

export default App