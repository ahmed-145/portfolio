const otherProjects = [
  "Nazir",
  "Essi",
  "Kim",
  "ferrum",
  "CineGraph",
  "MinuteMark",
  "DecodedSound",
  "Kasane",
  "QariAI",
  "BusHub",
  "OFAC Sanctions Screening",
  "Credit Risk Prediction",
  "Secure PDF Portal",
  "Outlook → SFTP",
  "Redis from Scratch",
  "Custom Shell",
  "Sudoku Cracker",
  "Bottle Inspection",
];

export default function Projects() {
  return (
    <div className="other-projects" id="more-work">
      <p>Other projects · {otherProjects.join(", ")}</p>
      <p><a href="https://github.com/ahmed-145?tab=repositories">All 21 repositories on GitHub</a></p>
    </div>
  );
}
