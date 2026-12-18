import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Alert, Button, Typography } from "@mui/material";
import { Female, Male, Transgender } from "@mui/icons-material";

import { Diagnosis, EntryFormValues, Gender, Patient } from "../../types";
import patientService from "../../services/patients";
import { getErrorMessage } from "../../utils";
import EntryDetails from "./EntryDetails";
import AddEntryForm from "./AddEntryForm";

interface Props {
  diagnoses: Diagnosis[];
}

const GenderIcon = ({ gender }: { gender: Gender }) => {
  switch (gender) {
    case Gender.Male:
      return <Male />;
    case Gender.Female:
      return <Female />;
    default:
      return <Transgender />;
  }
};

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams();
  const [patient, setPatient] = useState<Patient>();
  const [formOpen, setFormOpen] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const fetchPatient = async () => {
      if (!id) {
        return;
      }

      try {
        const patient = await patientService.getById(id);
        setPatient(patient);
      } catch (e: unknown) {
        setError(getErrorMessage(e));
      }
    };
    void fetchPatient();
  }, [id]);

  if (!patient) {
    return error ? <Alert severity="error">{error}</Alert> : <div>loading...</div>;
  }

  const entries = patient.entries || [];

  const closeForm = () => {
    setFormOpen(false);
    setError(undefined);
  };

  const submitNewEntry = async (values: EntryFormValues) => {
    try {
      const entry = await patientService.createEntry(patient.id, values);
      setPatient({ ...patient, entries: entries.concat(entry) });
      closeForm();
    } catch (e: unknown) {
      setError(getErrorMessage(e));
    }
  };

  return (
    <div>
      <Typography variant="h5">
        {patient.name} <GenderIcon gender={patient.gender} />
      </Typography>
      <p>ssn: {patient.ssn}</p>
      <p>occupation: {patient.occupation}</p>

      {error && <Alert severity="error">{error}</Alert>}
      {formOpen ? (
        <AddEntryForm
          diagnoses={diagnoses}
          onSubmit={submitNewEntry}
          onCancel={closeForm}
        />
      ) : (
        <Button variant="contained" onClick={() => setFormOpen(true)}>
          Add New Entry
        </Button>
      )}

      <Typography variant="h6" sx={{ marginTop: 2 }}>entries</Typography>
      {entries.map(entry => (
        <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
      ))}
    </div>
  );
};

export default PatientPage;
