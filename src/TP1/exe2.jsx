const fruits = ["Pomme", "Banane", "Orange", "Mangue"];

function ListeFruits() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li className="fruit" key={fruit}>
          {fruit}
        </li>
      ))}
    </ul>
  );
}

export default ListeFruits;