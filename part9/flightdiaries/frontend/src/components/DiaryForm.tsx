import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import { Visibility, Weather } from '../types';
import type { NewDiaryEntry } from '../types';

interface DiaryFormProps {
  onSubmit: (entry: NewDiaryEntry) => Promise<void>;
}

const DiaryForm = ({ onSubmit }: DiaryFormProps) => {
  const [date, setDate] = useState('');
  const [visibility, setVisibility] = useState<Visibility>(Visibility.Great);
  const [weather, setWeather] = useState<Weather>(Weather.Sunny);
  const [comment, setComment] = useState('');

  const handleSubmit = (event: SyntheticEvent) => {
    event.preventDefault();
    void onSubmit({ date, visibility, weather, comment });
  };

  return (
    <div>
      <h2>Add new entry</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            date{' '}
            <input type="date" value={date} onChange={({ target }) => setDate(target.value)} />
          </label>
        </div>
        <div>
          visibility:
          {Object.values(Visibility).map(value => (
            <label key={value}>
              <input
                type="radio"
                name="visibility"
                checked={visibility === value}
                onChange={() => setVisibility(value)}
              />
              {value}
            </label>
          ))}
        </div>
        <div>
          weather:
          {Object.values(Weather).map(value => (
            <label key={value}>
              <input
                type="radio"
                name="weather"
                checked={weather === value}
                onChange={() => setWeather(value)}
              />
              {value}
            </label>
          ))}
        </div>
        <div>
          <label>
            comment{' '}
            <input value={comment} onChange={({ target }) => setComment(target.value)} />
          </label>
        </div>
        <button type="submit">add</button>
      </form>
    </div>
  );
};

export default DiaryForm;
