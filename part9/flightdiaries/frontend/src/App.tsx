import { useState, useEffect } from 'react';
import axios from 'axios';
import DiaryForm from './components/DiaryForm';
import DiaryList from './components/DiaryList';
import diaryService from './diaryService';
import type { DiaryEntry, NewDiaryEntry } from './types';

interface ErrorResponse {
  error?: { path: string[]; message: string }[];
}

const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError<ErrorResponse>(error)) {
    const issues = error.response?.data?.error;

    if (Array.isArray(issues)) {
      return issues.map(issue => `${issue.path.join('.')}: ${issue.message}`).join(', ');
    }
    return error.message;
  }
  return 'something went wrong';
};

const App = () => {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    diaryService
      .getAll()
      .then(data => setDiaries(data))
      .catch((error: unknown) => setError(getErrorMessage(error)));
  }, []);

  const addDiary = async (entry: NewDiaryEntry) => {
    try {
      const addedDiary = await diaryService.create(entry);
      setDiaries(diaries.concat(addedDiary));
      setError('');
    } catch (error: unknown) {
      setError(getErrorMessage(error));
    }
  };

  return (
    <div>
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      <DiaryForm onSubmit={addDiary} />
      <DiaryList diaries={diaries} />
    </div>
  );
};

export default App;
