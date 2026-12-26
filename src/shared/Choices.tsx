export function Choices({ value, change, documents = false }: {
  value: boolean | null | undefined;
  change: (value: boolean | null) => void;
  documents?: boolean;
}) {
  return <div className="choices">
    {([true, false, null] as const).map((choice, i) =>
      <button key={i} type="button" aria-pressed={value === choice} onClick={() => change(choice)}>
        {(documents ? ["Ready", "Missing", "Not sure"] : ["Yes", "No", "Not sure"])[i]}
      </button>
    )}
  </div>;
}
