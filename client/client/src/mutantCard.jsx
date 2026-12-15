const MutantCard = ({ mutant, onClick }) => {
  return (
    <button onClick={onClick}>
      <h3>{`${mutant.codename}`}</h3>
    </button>
  );
};

export default MutantCard;
