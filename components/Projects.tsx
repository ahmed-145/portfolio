const otherProjects = [
  { name: "Nazir", url: "https://github.com/ahmed-145/Nazir" },
  { name: "Essi", url: "https://github.com/ahmed-145/essi-mcp" },
  { name: "Kim", url: "https://github.com/AdamMagued/kim" },
  { name: "ferrum", url: "https://github.com/ahmed-145/ferrum-ai-gateway" },
  { name: "CineGraph", url: "https://github.com/ahmed-145/CineGraph" },
  { name: "MinuteMark", url: "https://github.com/ahmed-145/MinuteMark" },
  { name: "DecodedSound", url: "https://github.com/ahmed-145/DecodedSound" },
  { name: "Kasane", url: "https://github.com/ahmed-145/kasane" },
  { name: "QariAI", url: "https://github.com/AmEgy/QariAI" },
  { name: "BusHub", url: "https://github.com/ahmed-145/BusHub" },
  { name: "OFAC Sanctions Screening", url: null },
  { name: "Credit Risk Prediction", url: null },
  { name: "Secure PDF Portal", url: null },
  { name: "Outlook → SFTP", url: null },
  { name: "Redis from Scratch", url: "https://github.com/ahmed-145/REDIS_RUST" },
  { name: "Custom Shell", url: "https://github.com/ahmed-145/Custom_Shell" },
  { name: "Sudoku Cracker", url: "https://github.com/ahmed-145/SodukuCracker" },
  { name: "Bottle Inspection", url: "https://github.com/ahmed-145/SoftDrinkBottleQualityInspection" },
];

export default function Projects() {
  return <p className="other-projects" id="more-work">Other projects · {otherProjects.map(({ name, url }, i) => (
    <span key={name}>{i > 0 && ", "}{url ? <a href={url}>{name}</a> : name}</span>
  ))}</p>;
}
