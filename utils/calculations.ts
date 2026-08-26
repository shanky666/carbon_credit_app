export const calculateCarbonScore = (
  value: number
) => {

  if (value >= 90) return 'A';

  if (value >= 75) return 'B';

  if (value >= 60) return 'C';

  return 'D';
};

export const calculateCredits = (
  acres: number,
  score: number
) => {

  return acres * score * 0.8;
};