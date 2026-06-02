const CompetencyBar = ({ name, value }) => (
  <div className="mb-2">
    <label>{name}: {value}/5</label>
    <div className="progress"><div className="progress-bar" style={{ width: `${value * 20}%` }}></div></div>
  </div>
);
export default CompetencyBar;