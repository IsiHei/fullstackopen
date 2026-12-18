import { isNotNumber } from './utils.ts';

export const calculateBmi = (height: number, weight: number): string => {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  if (bmi < 18.5) {
    return 'Underweight';
  } else if (bmi < 25) {
    return 'Normal range';
  } else if (bmi < 30) {
    return 'Overweight';
  } else {
    return 'Obese';
  }
};

// run this only when the file is started from the command line
if (process.argv[1] === import.meta.filename) {
  try {
    if (process.argv.length !== 4) {
      throw new Error('Give height (cm) and weight (kg)');
    }
    if (isNotNumber(process.argv[2]) || isNotNumber(process.argv[3])) {
      throw new Error('Provided values were not numbers!');
    }

    console.log(calculateBmi(Number(process.argv[2]), Number(process.argv[3])));
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log('Error:', error.message);
    }
  }
}
