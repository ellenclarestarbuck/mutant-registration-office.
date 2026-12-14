const mutants = [
  {
    id: 1,
    name: 'Jean Grey',
    codename: 'Marvel Girl, Phoenix',
    power: 'Astral projection, Telekinesis, Telepathy, Empathy',
  },
  {
    id: 2,
    name: 'Scott Summers',
    codename: 'Cyclops',
    power: 'Lazer eyes',
  },
];

export const getAllMutants = (req, res) => {
  res.json(mutants);
};

export const getMutantsById = (req, res) => {
  const mutantId = Number(req.params.id);
  const result = mutants.find((mutant) => {
    return mutant.id === mutantId;
  });

  if (!result) {
    return res.status(404).json({
      message: 'Mutant not found',
    });
  }

  return res.json(result);
};

export const createNewMutant = (req, res) => {
  const { name, codename, power } = req.body;

  const mutantId = mutants.length + 1;

  const newMutant = { id: mutantId, name, codename, power };

  mutants.push(newMutant);

  return res.status(201).json(newMutant);
};

export const updateMutant = (req, res) => {
  const mutantId = Number(req.params.id);
  const mutantToUpdateIndex = mutants.findIndex((mutant) => {
    return mutant.id === mutantId;
  });

  if (mutantToUpdateIndex === -1) {
    return res.status(404).json({
      message: 'Mutant not found',
    });
  }

  const newUpdatedMutant = {
    ...mutants[mutantToUpdateIndex],
    ...req.body,
    id: mutants[mutantToUpdateIndex].id,
  };

  mutants[mutantToUpdateIndex] = newUpdatedMutant;
  return res.status(200).json(newUpdatedMutant);
};

export const deleteMutant = (req, res) => {
  const mutantIndex = mutants.findIndex(
    (mutant) => mutant.id === Number(req.params.id),
  );

  if (mutantIndex === -1) {
    return res.status(404).json({
      message: 'No mutant found',
    });
  }

  mutants.splice(mutantIndex, 1);

  return res.sendStatus(204);
};
