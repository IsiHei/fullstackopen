// for example 8439 -> 8.4k
const formatCount = (count) => {
  if (count < 1000) {
    return String(count);
  }
  return `${(count / 1000).toFixed(1)}k`;
};

export default formatCount;
