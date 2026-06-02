const GoalRow = ({ goal, onDelete }) => (
  <tr>
    <td>{goal.title}</td>
    <td>{goal.dueDate}</td>
    <td><span className="badge bg-info">{goal.status}</span></td>
    <td><button className="btn btn-danger btn-sm" onClick={() => onDelete(goal.id)}>Delete</button></td>
  </tr>
);
export default GoalRow;