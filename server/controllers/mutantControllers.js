import db from '../db.js';

const isValid = (value, maxLength = Infinity) => {
  return (
    typeof value === 'string' &&
    value.trim() !== '' &&
    value.length <= maxLength
  );
};

export const getAllMutants = async (req, res) => {
  try {
    const allMutants = await db('mutants').select('*').orderBy('id', 'asc');
    return res.status(200).json(allMutants);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const getMutantsById = async (req, res) => {
  const mutantId = Number(req.params.id);
  try {
    const mutant = await db('mutants').where({ id: mutantId }).first();

    if (!mutant) {
      return res.status(404).json({
        message: 'Mutant not found',
      });
    }
    return res.status(200).json(mutant);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const createNewMutant = async (req, res) => {
  const { name, codename, power } = req.body;

  if (!isValid(name, 255) || !isValid(codename, 255) || !isValid(power)) {
    return res.status(400).json({
      error:
        'All fields must be non-empty strings. Name and codename must not exceed 255 characters.',
    });
  }

  try {
    const [newMutant] = await db('mutants')
      .insert({ name, codename, power })
      .returning('*');

    return res.status(201).json(newMutant);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const updateMutant = async (req, res) => {
  const mutantId = Number(req.params.id);
  const { name, codename, power } = req.body;

  if (!isValid(name, 255) || !isValid(codename, 255) || !isValid(power)) {
    return res.status(400).json({
      error:
        'All fields must be non-empty strings. Name and codename must not exceed 255 characters.',
    });
  }

  try {
    const [updatedMutant] = await db('mutants')
      .where({ id: mutantId })
      .update({ name, codename, power })
      .returning('*');

    if (!updatedMutant) {
      return res.status(404).json({
        message: 'Mutant not found',
      });
    }

    return res.status(200).json(updatedMutant);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};

export const deleteMutant = async (req, res) => {
  const mutantId = Number(req.params.id);

  try {
    const deletedCount = await db('mutants').where({ id: mutantId }).del();

    if (deletedCount === 0) {
      return res.status(404).json({
        message: 'Mutant not found',
      });
    }

    return res.sendStatus(204);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Internal server error',
    });
  }
};
