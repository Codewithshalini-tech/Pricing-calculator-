export const calculateTotal = ({ price, quantity, shipping, discount }) => {
  return (price * quantity + shipping - discount).toFixed(2);
};
