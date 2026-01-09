const getEvenNumbers = (numbers) => numbers.filter((n) => Number.isFinite(n) && n % 2 === 0);

const getSquares = (numbers) => numbers.map((n) => n * n);

const filterByProperty = (items, propertyName) => items.filter((obj) => obj != null && Object.prototype.hasOwnProperty.call(obj, propertyName));

const getSum = (numbers) => numbers.reduce((accumulator, n) => accumulator + n, 0);

const mapWith = (fn, array) => array.map(fn);



const sumOfSquaresOfEvens = (numbers) => getSum(getSquares(getEvenNumbers(numbers)));

// Среднее арифметическое всех значений свойства, которые больше заданного порога
const averageOfGreaterThan = (items, propertyName, minValue) => {
  const values = items
  .map((obj) => obj?.[propertyName])
  .filter((v) => typeof v === "number" && v > minValue);
  return values.length === 0 ? 0 : getSum(values) / values.length;
};


module.exports = {
  getEvenNumbers,
  getSquares,
  filterByProperty,
  getSum,
  mapWith,
  sumOfSquaresOfEvens,
  averageOfGreaterThan,
};


const numbers = [1, 2, 3, 4, 5, 6];
const objects = [
  { value: 10, id: 1},
  { value: 20, id: 2},
  { other: 30, id: 3},
  { value: 40, id: 4},
];

 console.log(getEvenNumbers(numbers));

 console.log(getSquares(numbers));

 console.log(filterByProperty(objects, "value"));

 console.log(getSum(numbers));

 console.log(mapWith((x) => x + 1, numbers));

 console.log(sumOfSquaresOfEvens(numbers));
 console.log(averageOfGreaterThan(objects, "value", 15));
