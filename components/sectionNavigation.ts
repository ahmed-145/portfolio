export function revealSection(id: string) {
  const section = document.getElementById(id);
  const disclosure = section?.closest("details");
  if (disclosure && !disclosure.open) disclosure.open = true;
  return section;
}
