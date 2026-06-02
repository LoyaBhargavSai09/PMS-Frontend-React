const RatingStars = ({ rating }) => <span>{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</span>;
export default RatingStars;