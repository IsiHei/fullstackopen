import { Card, CardContent } from "@mui/material";
import { LocalHospital, MedicalServices, Work } from "@mui/icons-material";

import { Diagnosis, Entry, HealthCheckEntry, HospitalEntry, OccupationalHealthcareEntry } from "../../types";
import HealthRatingBar from "../HealthRatingBar";

const assertNever = (value: never): never => {
  throw new Error(`Unhandled entry type: ${JSON.stringify(value)}`);
};

const HealthCheckDetails = ({ entry }: { entry: HealthCheckEntry }) => {
  return (
    <div>
      <MedicalServices />
      <HealthRatingBar rating={entry.healthCheckRating} showText={true} />
    </div>
  );
};

const HospitalDetails = ({ entry }: { entry: HospitalEntry }) => {
  return (
    <div>
      <LocalHospital />
      <p>discharged {entry.discharge.date}: {entry.discharge.criteria}</p>
    </div>
  );
};

const OccupationalHealthcareDetails = ({ entry }: { entry: OccupationalHealthcareEntry }) => {
  return (
    <div>
      <Work /> {entry.employerName}
      {entry.sickLeave && (
        <p>sick leave from {entry.sickLeave.startDate} to {entry.sickLeave.endDate}</p>
      )}
    </div>
  );
};

const TypeDetails = ({ entry }: { entry: Entry }) => {
  switch (entry.type) {
    case "HealthCheck":
      return <HealthCheckDetails entry={entry} />;
    case "Hospital":
      return <HospitalDetails entry={entry} />;
    case "OccupationalHealthcare":
      return <OccupationalHealthcareDetails entry={entry} />;
    default:
      return assertNever(entry);
  }
};

interface Props {
  entry: Entry;
  diagnoses: Diagnosis[];
}

const EntryDetails = ({ entry, diagnoses }: Props) => {
  return (
    <Card variant="outlined" sx={{ marginTop: 1 }}>
      <CardContent>
        <div>{entry.date}</div>
        <em>{entry.description}</em>
        {entry.diagnosisCodes && (
          <ul>
            {entry.diagnosisCodes.map(code => (
              <li key={code}>
                {code} {diagnoses.find(d => d.code === code)?.name}
              </li>
            ))}
          </ul>
        )}
        <TypeDetails entry={entry} />
        <div>diagnose by {entry.specialist}</div>
      </CardContent>
    </Card>
  );
};

export default EntryDetails;
