import type { CoursePart } from '../types';

interface PartProps {
  part: CoursePart;
}

// TypeScript gives an error here if some kind is missing from the switch
const assertNever = (value: never): never => {
  throw new Error(`Unhandled course part: ${JSON.stringify(value)}`);
};

const PartDetails = ({ part }: PartProps) => {
  switch (part.kind) {
    case "basic":
      return <div><em>{part.description}</em></div>;
    case "group":
      return <div>project exercises {part.groupProjectCount}</div>;
    case "background":
      return (
        <div>
          <div><em>{part.description}</em></div>
          <div>background material: {part.backgroundMaterial}</div>
        </div>
      );
    case "special":
      return (
        <div>
          <div><em>{part.description}</em></div>
          <div>required skills: {part.requirements.join(', ')}</div>
        </div>
      );
    default:
      return assertNever(part);
  }
};

const Part = ({ part }: PartProps) => {
  return (
    <div style={{ marginBottom: 15 }}>
      <b>{part.name} {part.exerciseCount}</b>
      <PartDetails part={part} />
    </div>
  );
};

export default Part;
