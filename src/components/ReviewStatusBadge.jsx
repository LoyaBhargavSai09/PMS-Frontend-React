const ReviewStatusBadge = ({ status }) => {
  const color = status === 'completed' ? 'success' : 'warning';
  return <span className={`badge bg-${color}`}>{status}</span>;
};
export default ReviewStatusBadge;