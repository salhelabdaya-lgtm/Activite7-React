function TodoList(){

    const tasks = [
        { id: 1, titre: "Réviser React", fait: true },
        { id: 2, titre: "Faire les exercices", fait: false },
        { id: 3, titre: "Lire la doc JSX", fait: false },
        { id: 4, titre: "Préparer l'exposé", fait: true }
    ];

    return(
        <ul>
            <h2> le nombre total de tâches : {tasks.length}</h2>
            {tasks.map((task)=>(
                <li key ={task.id}>
                    <li>{task.titre} {task.fait ? "✅" : "🕕"}</li>
                </li>
            )
            )}
            
        </ul>
    )

}
export default TodoList;