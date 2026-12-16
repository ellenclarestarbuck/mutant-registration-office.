import { useEffect, useRef, useState } from 'react';

const MutantModal = ({
  mutant,
  onClose,
  onMutantUpdated,
  onMutantCreated,
  onMutantDeleted,
}) => {
  const isCreating = !mutant;
  const [isEditing, setIsEditing] = useState(isCreating);
  const [formData, setFormData] = useState({
    name: isCreating ? '' : mutant.name,
    codename: isCreating ? '' : mutant.codename,
    power: isCreating ? '' : mutant.power,
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dialogRef = useRef(null);

  useEffect(() => {
    dialogRef.current.showModal();
  }, []);

  const handleChange = (e) => {
    const newFormData = {
      ...formData,
      [e.target.name]: e.target.value,
    };
    setFormData(newFormData);
  };

  const handleSubmit = async (e) => {
    setError('');
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.codename.trim() ||
      !formData.power.trim()
    ) {
      setError('Please complete all fields');
      return;
    }
    setIsSubmitting(true);
    try {
      const url = isCreating ? '/api/mutants' : `/api/mutants/${mutant.id}`;
      const method = isCreating ? 'POST' : 'PUT';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error);
      }
      const savedMutant = await response.json();
      isCreating ? onMutantCreated(savedMutant) : onMutantUpdated(savedMutant);
      onClose();
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (isCreating) {
      onClose();
      return;
    }

    setIsEditing(false);
    setFormData({
      name: mutant.name,
      codename: mutant.codename,
      power: mutant.power,
    });
  };

  const handleDeleteRecord = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this record?',
    );
    if (!confirmed) {
      return;
    } else {
      try {
        const response = await fetch(`/api/mutants/${mutant.id}`, {
          method: 'DELETE',
        });
        if (!response.ok) {
          throw new Error('Failed to delete mutant record');
        }
        onMutantDeleted(mutant.id);

        onClose();
      } catch (error) {
        console.error(error);
        setError('Unable to delete mutant record. Please try again');
      }
    }
  };

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      {error && <p role="alert">{error}</p>}
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <div>
            <h2>
              {isCreating ? 'Register New Mutant' : 'Edit Mutant Record'}{' '}
            </h2>
          </div>
          <label htmlFor="codename">Codename</label>
          <input
            id="codename"
            name="codename"
            type="text"
            required
            value={formData.codename}
            onChange={handleChange}
            maxLength={255}
          />
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            maxLength={255}
          />
          <label htmlFor="power">Power</label>
          <textarea
            id="power"
            name="power"
            required
            value={formData.power}
            onChange={handleChange}
          />
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting
              ? 'Saving...'
              : isCreating
                ? 'Submit new record'
                : 'Submit update'}
          </button>
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        </form>
      ) : (
        <>
          <div>
            <h2>{mutant.codename}</h2>
            <p>{mutant.name}</p>
            <p>{mutant.power}</p>
            <button type="button" onClick={() => setIsEditing(true)}>
              Edit Record
            </button>
            <button type="button" onClick={handleDeleteRecord}>
              Delete Record
            </button>
          </div>
          <div>
            <button onClick={onClose}>Close</button>
          </div>
        </>
      )}
    </dialog>
  );
};

export default MutantModal;
