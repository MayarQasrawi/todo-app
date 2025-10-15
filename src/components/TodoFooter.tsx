interface TodoFooterProps {
  remainingCount: number;
  completedCount: number;
}

export default function TodoFooter({ remainingCount, completedCount }: TodoFooterProps) {
  return (
    <footer className="stats">
      <span className="stats-number">{remainingCount}</span> remaining •{" "}
      <span className="stats-number">{completedCount}</span> completed
    </footer>
  );
}
