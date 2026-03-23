export const calculatePrice = (seats) => {
  let total = 0;

  seats.forEach(s => {
    if (s <= 10) total += 150;
    else if (s <= 20) total += 180;
    else total += 200;
  });

  return total;
};