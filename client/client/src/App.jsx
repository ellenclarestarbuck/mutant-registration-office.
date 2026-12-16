import { useState, useEffect } from 'react';
import MutantSearch from './mutantSearch.jsx';
import MutantModal from './mutantModal.jsx';
import Header from './Header.jsx';

const App = () => {
  const [mutants, setMutants] = useState([]);
  const [selectedMutant, setSelectedMutant] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMutants = async () => {
      setError('');
      try {
        const url = '/api/mutants';
        const response = await fetch(url);
        const data = await response.json();
        if (!response.ok) {
          const dataError = response.json();
          setError(dataError.message);
        }
        setMutants(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMutants();
  }, []);

  const handleMutantUpdated = (updatedMutant) => {
    setMutants((prevMutants) =>
      prevMutants.map((mutant) => {
        if (updatedMutant.id === mutant.id) {
          return updatedMutant;
        }
        return mutant;
      }),
    );
  };

  const handleMutantCreated = (createdMutant) => {
    setMutants((prevMutants) => [...prevMutants, createdMutant]);
  };

  const handleMutantDeleted = (mutantId) => {
    setMutants((prevMutants) =>
      prevMutants.filter((mutant) => mutant.id !== mutantId),
    );
  };

  return (
    <>
      <Header />
      <main className="width-container main-content">
        <h1>Search the mutant register</h1>
        <p>
          Use this service to find, update or register individuals with
          confirmed genetic mutations.
        </p>

        {isLoading ? (
          <p role="status">Loading mutant records</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : (
          <MutantSearch mutants={mutants} onSelectMutant={setSelectedMutant} />
        )}
        <button
          className="mutant-registration-button"
          onClick={() => setIsRegistering(true)}
        >
          Register a new mutant
        </button>
        {(selectedMutant || isRegistering) && (
          <MutantModal
            mutant={selectedMutant}
            onClose={() => {
              setSelectedMutant(null);
              setIsRegistering(false);
            }}
            onMutantUpdated={handleMutantUpdated}
            onMutantCreated={handleMutantCreated}
            onMutantDeleted={handleMutantDeleted}
          />
        )}
      </main>
    </>
  );
};

export default App;
