import { useState, useEffect } from 'react';
import './App.css';
import MutantSearch from './mutantSearch.jsx';
import MutantModal from './mutantModal.jsx';
const App = () => {
  const [mutants, setMutants] = useState([]);
  const [selectedMutant, setSelectedMutant] = useState(null);

  useEffect(() => {
    const fetchMutants = async () => {
      const url = '/api/mutants';
      const response = await fetch(url);
      const data = await response.json();
      setMutants(data);
    };

    fetchMutants();
  }, []);

  return (
    <>
      <section id="center">
        <div>
          <h1>Mutant Registration Office</h1>
          <h2>Registered Mutants</h2>
        </div>

        <MutantSearch mutants={mutants} onSelectMutant={setSelectedMutant} />
        {selectedMutant && (
          <MutantModal
            mutant={selectedMutant}
            onClose={() => setSelectedMutant(null)}
          />
        )}
      </section>
    </>
  );
};

export default App;
