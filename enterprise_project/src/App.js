import './App.css';

function App() {
  const groupNumber = 2;

  const teamMembers = [
    'Ogbuakanne, Nonyelum',
    'Agcaoili, Arnold Jansen',
    'Alvarez Arango, Carlos Daniel',
    'Alves Martins, Bruno'
  ];

  return (
    <div className="App">
      <div className="container">
        <h1>Enterprise Computing Project</h1>
        <h2>Group {groupNumber}</h2>
        <h3>Team Members</h3>

        <ul className="team-list">
          {teamMembers.map((member, index) => (
            <li key={index}>{member}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;