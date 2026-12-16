import { useState } from 'react';
import MutantCard from './mutantCard.jsx';

const MutantSearch = ({ mutants, onSelectMutant }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const normalisedSearch = searchTerm.trim().toLowerCase();

  const filteredMutants =
    normalisedSearch.length >= 2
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
    <div className="mutant-search">
      <div className="mutant-search__field">
        <label htmlFor="mutant-search">Search by name or alias</label>
        <p id="mutant-search-hint" className="mutant-search__hint">
          Enter at least 4 characters
        </p>
        <input
          id="mutant-search"
          aria-describedby="mutant-search-hint"
          value={searchTerm}
          onChange={handleChange}
        />
      </div>

      <div>
        {filteredMutants.map((mutant) => (
          <MutantCard
            key={mutant.id}
            mutant={mutant}
            onClick={() => onSelectMutant(mutant)}
          />
        ))}

        {normalisedSearch.length >= 2 && filteredMutants.length === 0 && (
          <p>No mutants found with that name</p>
        )}
      </div>
    </div>
  );
};

export default MutantSearch;
