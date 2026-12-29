interface RichTextProps {
  text: string;
  highlightClassName?: string;
}

/**
 * Safely renders **bold** segments from question stimuli and stems without raw HTML injection.
 */
export function RichText({
  text,
  highlightClassName = 'reading-highlight',
}: RichTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className={highlightClassName}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}
