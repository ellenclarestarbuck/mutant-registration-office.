import { useState } from 'react';
import MutantCard from './mutantCard.jsx';

const MutantSearch = ({ mutants, onSelectMutant }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const normalisedSearch = searchTerm.trim().toLowerCase();

  const filteredMutants =
    normalisedSearch.length >= 4
      ? mutants.filter((mutant) => {
          return (
            mutant.codename.toLowerCase().includes(normalisedSearch) ||
            mutant.name.toLowerCase().includes(normalisedSearch)
          );
        })
      : [];

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div>
      <div>
        <input value={searchTerm} onChange={handleChange} />
      </div>

      <div>
        {filteredMutants.map((mutant) => (
          <MutantCard
            key={mutant.id}
            mutant={mutant}
            onClick={() => onSelectMutant(mutant)}
          />
        ))}

        {normalisedSearch.length >= 4 && filteredMutants.length === 0 && (
          <p>No mutants found with that name</p>
        )}
      </div>
    </div>
  );
};

export default MutantSearch;
