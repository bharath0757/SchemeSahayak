import { useMessages } from "../i18n/language";
export function Choices({ value, change, documents = false }: {
  value: boolean | null | undefined;
  change: (value: boolean | null) => void;
  documents?: boolean;
}) {
  const t = useMessages();
  return <div className="choices">
    {([true, false, null] as const).map((choice, i) =>
      <button key={i} type="button" aria-pressed={value === choice} onClick={() => change(choice)}>
        {(documents ? [t.ready, t.missing, t.unsure] : [t.yes, t.no, t.unsure])[i]}
      </button>
    )}
  </div>;
}
