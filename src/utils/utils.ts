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

export const getCardPositions = (): Record<string, string> => {
    const suits = ["♥","♦", "♣", "♠" ];
    const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

    const cardWidth = 99;  // px
    const cardHeight = 148; // px
    const gapX = 8;        // px
    const gapY = 8;        // px

    const cardPositions: Record<string, string> = {};

    suits.forEach((suit, rowIndex) => {
        values.forEach((value, colIndex) => {
            const x = -(gapX + colIndex * (cardWidth + gapX));
            const y = -(gapY + rowIndex * (cardHeight + gapY));
            cardPositions[`${suit} ${value}`] = `${x}px ${y}px`;
        });
    });
    return cardPositions;
};