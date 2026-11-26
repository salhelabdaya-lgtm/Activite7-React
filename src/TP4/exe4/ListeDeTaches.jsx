import React, { useState } from 'react'

export default function ListeDeTaches() {
    const [newtask,setNewtask] = useState('')
    const [tasks,setTasks] = useState([])
    function Ajouter(){
        //verification
        if(newtask.trim() ==='')
        {
            alert('le champ est obligatoire')
            return;
        }

        /*const myTask = tasks.find((task)=> task === newtask)
        if (myTask !== undefined) {
            alert("veuillez changez le nom la tache")
            return;          
        }*/

       if(tasks.includes(newtask) == true){
            alert("veuillez changez le nom la tache")
            return;
            
       }
       setTasks([...tasks,newtask])
       setNewtask('')
       
       }
       function Supprimer(taskSupprimer){
            let newtasks = tasks.filter((task)=> task !== taskSupprimer)
            setTasks(newtasks)
       }
  return (
    <div>
        Saisir votre tache <input type="text" value={newtask} onChange={(e)=> setNewtask(e.target.value)} /> 
        <button onClick={Ajouter}>Ajouter</button>
        <h2>Liste des taches :</h2>
        <ul>
            {tasks.map((task,index) => <li key={index}>
                    {task} - <button onClick={()=> Supprimer(task)}>Supprimer</button>
                </li>)}
        </ul>
        <p>
            le Nombre de taches trouvé est : {tasks.length}
        </p>


    </div>
  )
}
