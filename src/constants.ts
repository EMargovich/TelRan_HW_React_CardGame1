export const results = ["Win", "Lose", "Nobody wins"] as const;
export type Result = (typeof results)[number] | undefined;

