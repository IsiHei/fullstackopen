import { useState, SyntheticEvent } from "react";
import { Button, MenuItem, TextField } from "@mui/material";

import { Diagnosis, Entry, EntryFormValues, HealthCheckRating } from "../../types";

interface Props {
  diagnoses: Diagnosis[];
  onSubmit: (values: EntryFormValues) => Promise<void>;
  onCancel: () => void;
}

const dateProps = { inputLabel: { shrink: true } };

const AddEntryForm = ({ diagnoses, onSubmit, onCancel }: Props) => {
  const [type, setType] = useState<Entry["type"]>("HealthCheck");
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [specialist, setSpecialist] = useState('');
  const [diagnosisCodes, setDiagnosisCodes] = useState<string[]>([]);

  const [healthCheckRating, setHealthCheckRating] = useState<HealthCheckRating>(HealthCheckRating.Healthy);

  const [dischargeDate, setDischargeDate] = useState('');
  const [dischargeCriteria, setDischargeCriteria] = useState('');

  const [employerName, setEmployerName] = useState('');
  const [sickLeaveStart, setSickLeaveStart] = useState('');
  const [sickLeaveEnd, setSickLeaveEnd] = useState('');

  const addEntry = (event: SyntheticEvent) => {
    event.preventDefault();

    const baseEntry = { description, date, specialist, diagnosisCodes };

    switch (type) {
      case "HealthCheck":
        void onSubmit({ ...baseEntry, type, healthCheckRating });
        break;
      case "Hospital":
        void onSubmit({
          ...baseEntry,
          type,
          discharge: { date: dischargeDate, criteria: dischargeCriteria }
        });
        break;
      case "OccupationalHealthcare":
        void onSubmit({
          ...baseEntry,
          type,
          employerName,
          // sick leave is optional
          sickLeave: sickLeaveStart || sickLeaveEnd
            ? { startDate: sickLeaveStart, endDate: sickLeaveEnd }
            : undefined
        });
        break;
    }
  };

  return (
    <form onSubmit={addEntry}>
      <TextField
        select
        label="Type"
        fullWidth
        margin="dense"
        value={type}
        onChange={({ target }) => setType(target.value as Entry["type"])}
      >
        <MenuItem value="HealthCheck">Health check</MenuItem>
        <MenuItem value="Hospital">Hospital</MenuItem>
        <MenuItem value="OccupationalHealthcare">Occupational healthcare</MenuItem>
      </TextField>
      <TextField
        label="Description"
        fullWidth
        margin="dense"
        value={description}
        onChange={({ target }) => setDescription(target.value)}
      />
      <TextField
        label="Date"
        type="date"
        fullWidth
        margin="dense"
        slotProps={dateProps}
        value={date}
        onChange={({ target }) => setDate(target.value)}
      />
      <TextField
        label="Specialist"
        fullWidth
        margin="dense"
        value={specialist}
        onChange={({ target }) => setSpecialist(target.value)}
      />
      <TextField
        select
        label="Diagnosis codes"
        fullWidth
        margin="dense"
        slotProps={{ select: { multiple: true } }}
        value={diagnosisCodes}
        onChange={({ target }) => setDiagnosisCodes(target.value as unknown as string[])}
      >
        {diagnoses.map(diagnosis => (
          <MenuItem key={diagnosis.code} value={diagnosis.code}>
            {diagnosis.code} {diagnosis.name}
          </MenuItem>
        ))}
      </TextField>

      {type === "HealthCheck" && (
        <TextField
          select
          label="Health rating"
          fullWidth
          margin="dense"
          value={healthCheckRating}
          onChange={({ target }) => setHealthCheckRating(Number(target.value) as HealthCheckRating)}
        >
          {Object.entries(HealthCheckRating).map(([name, value]) => (
            <MenuItem key={name} value={value}>{name}</MenuItem>
          ))}
        </TextField>
      )}

      {type === "Hospital" && (
        <>
          <TextField
            label="Discharge date"
            type="date"
            fullWidth
            margin="dense"
            slotProps={dateProps}
            value={dischargeDate}
            onChange={({ target }) => setDischargeDate(target.value)}
          />
          <TextField
            label="Discharge criteria"
            fullWidth
            margin="dense"
            value={dischargeCriteria}
            onChange={({ target }) => setDischargeCriteria(target.value)}
          />
        </>
      )}

      {type === "OccupationalHealthcare" && (
        <>
          <TextField
            label="Employer"
            fullWidth
            margin="dense"
            value={employerName}
            onChange={({ target }) => setEmployerName(target.value)}
          />
          <TextField
            label="Sick leave start"
            type="date"
            fullWidth
            margin="dense"
            slotProps={dateProps}
            value={sickLeaveStart}
            onChange={({ target }) => setSickLeaveStart(target.value)}
          />
          <TextField
            label="Sick leave end"
            type="date"
            fullWidth
            margin="dense"
            slotProps={dateProps}
            value={sickLeaveEnd}
            onChange={({ target }) => setSickLeaveEnd(target.value)}
          />
        </>
      )}

      <div>
        <Button type="submit" variant="contained">Add</Button>
        <Button color="secondary" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
};

export default AddEntryForm;
