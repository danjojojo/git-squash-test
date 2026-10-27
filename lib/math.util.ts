export function getReferenceValue(valueVar: number, refVar: number) {
  return (valueVar / refVar) * 100;
}

export function hasOrphanedCard(length: number) {
  return length >= 5 && length % 4 === 1;
}
