import type {Card as CardType} from "../types";

const getDeck72 = (): CardType[] => {
    const suits = ["♠", "♥", "♦", "♣"];
    const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];

    const deck: CardType[] = [];

    for (const suit of suits) {
        let level = 0;
        for (const value of values) {
            deck.push({
                level: level,
                name: `${suit} ${value}`,
            });
            level++;
        }
    }
    return deck;
}
export default getDeck72

export const splitDeckRandomly = (desk: CardType[]): [CardType[], CardType[]] => {
    const shuffled = [...desk]; // копируем массив
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const mid = Math.ceil(shuffled.length / 2);
    const firstHalf = shuffled.slice(0, mid);
    const secondHalf = shuffled.slice(mid);

    return [firstHalf, secondHalf];
}