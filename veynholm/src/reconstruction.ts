export const views = [
  {
    place: "market",
    x: 1.4,
    z: -7.2,
    observerZ: -3.2,
    targetZ: -9.2,
    barrierZ: -7.2,
    bottom: 1.09,
    top: 2.72,
    eye: 1.63,
  },
  {
    place: "weaver",
    x: 46,
    z: -28,
    observerZ: -25,
    targetZ: -35,
    barrierZ: -28,
    bottom: 0.91,
    top: 1.79,
    eye: 1.12,
  },
];
export function rayHeight(index: number, height: number) {
  const v = views[index];
  return (
    v.eye +
    ((height - v.eye) * (v.barrierZ - v.observerZ)) / (v.targetZ - v.observerZ)
  );
}
export function visible(index: number, target: number, raised = false) {
  const heights = index === 0 ? [1.67, 0.62, 1.95] : [0.27, 1.43, 3.8],
    h = rayHeight(index, heights[target]),
    v = views[index];
  return index === 0
    ? raised || h < v.bottom || h > v.top
    : h >= v.bottom && h <= v.top;
}
export const caseBalances: Record<number, number[]> = {
  2: [1, 2, 3],
  8: [1, 3, 1],
};
export const caseTotals: Record<number, number> = { 2: 3, 8: 2 };
export function normalizedAnswer(id: number, selections: number[]) {
  return [2, 8].includes(id)
    ? [...selections].sort((a, b) => a - b)
    : selections;
}
export function wordAnswer(id: number, input: string) {
  const s = input.toLowerCase().trim().normalize("NFC");
  const words =
    id === 5
      ? [
          "former",
          "previous",
          "before",
          "прежний",
          "предыдущий",
          "прошлый",
          "eelmine",
          "endine",
          "enne mind",
        ]
      : [
          "unseasoned",
          "undried",
          "fresh timber",
          "wet",
          "сырой",
          "непросушенный",
          "влажный",
          "kuivatamata",
          "märg",
          "toores",
        ];
  return words.includes(s) ? 1 : -1;
}
