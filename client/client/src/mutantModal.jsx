import { useEffect, useRef, useState } from 'react';

const MutantModal = ({ mutant, onClose }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: mutant.name,
    codename: mutant.codename,
    power: mutant.power,
  });
  const [error, setError] = useState('');

  const dialogRef = useRef(null);

  useEffect(() => {
    dialogRef.current.showModal();
  }, []);

  const handleChange = (e) => {
    console.log(e.target.value);
    const newFormData = {
      ...formData,
      [e.target.name]: e.target.value,
    };

    setFormData(newFormData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/mutants/${mutant.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        throw new Error('Failed to update mutant record');
      }
    } catch (error) {
      console.error(error);
      setError('Unable to save mutant record. Please try again');
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({
      name: mutant.name,
      codename: mutant.codename,
      power: mutant.power,
    });
  };

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      {isEditing ? (
        <form on onSubmit={handleSubmit}>
          {error && <p role="alert">{error}</p>}
          <label htmlFor="codename">Codename</label>
          <input
            id="codename"
            name="codename"
            type="text"
            value={formData.codename}
            onChange={handleChange}
          />
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
          />
          <label htmlFor="power">Power</label>
          <textarea
            id="power"
            name="power"
            value={formData.power}
            onChange={handleChange}
          />
          <button type="submit">Submit update</button>
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        </form>
      ) : (
        <div>
          <h2>{mutant.codename}</h2>
          <p>{mutant.name}</p>
          <p>{mutant.power}</p>
          <button type="button" onClick={() => setIsEditing(true)}>
            Edit Record
          </button>
        </div>
      )}

      <button onClick={onClose}>Close</button>
    </dialog>
  );
};

export default MutantModal;
