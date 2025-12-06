import {Component} from 'react';
import type {Card as CardType} from "../types";
import {type Result as ResultType, results} from '../constants.ts';
import Card from "./Card.tsx";
import PointCounter from "./PointCounter.tsx";
import getDeck72, {splitDeckRandomly} from "../utils/utils";
import ResultsPage from "./ResultsPage.tsx";

type GamePageProps = {
    playerName: string;
};
type GamePageState = {
    activeCardPlayer1: CardType;
    activeCardPlayer2: CardType;
    player1Points: number;
    player2Points: number;
    result: ResultType | undefined;
}

class GamePage extends Component<GamePageProps, GamePageState> {

    playersCards: [CardType[], CardType[]];
    turnCounter: number;
    player2Name = "Machine";

    constructor(props: GamePageProps) {
        super(props);
        this.playersCards = splitDeckRandomly(getDeck72());
        this.turnCounter = 0;
        this.state = {
            activeCardPlayer1 : {level: 0, name: ""},
            activeCardPlayer2 : {level: 0, name: ""},
            player1Points: 0,
            player2Points: 0,
            result: undefined,
        };
    }

    clearResult = () => {
        this.setState({
            result: undefined,
            player1Points: 0,
            player2Points: 0,
        });
        this.turnCounter = 0;
        this.playersCards = splitDeckRandomly(getDeck72());
    }

    nextTurn = () => {
        if(this.turnCounter === this.playersCards[0].length) {
            //Clear the cards
            this.setState({
                activeCardPlayer1: {level: 0, name: ""},
                activeCardPlayer2: {level: 0, name: ""},
            });

            if(this.state.player1Points == this.state.player2Points) {
                this.setState({result:results[2]});
                return;
            } else if(this.state.player1Points > this.state.player2Points) {
                this.setState({result: results[0]});
            } else {
                this.setState({result: results[1]})
            }

            return;
        }

        if(this.playersCards[0][this.turnCounter].level > this.playersCards[1][this.turnCounter].level) {
            this.setState({player1Points: this.state.player1Points+2})
        }

        if(this.playersCards[0][this.turnCounter].level < this.playersCards[1][this.turnCounter].level) {
            this.setState({player2Points: this.state.player2Points+2})
        }

        if (this.playersCards[0].length > 0 && this.playersCards[1].length > 0) {
            this.setState({
                activeCardPlayer1: this.playersCards[0][this.turnCounter],
                activeCardPlayer2: this.playersCards[1][this.turnCounter],
            });
            this.turnCounter++;
        }
    }

    renderGamePage() {
        return (
            <div className="fullscreen-container">
                <div className="game-area">
                    <PointCounter
                        name ={this.props.playerName}
                        points = {this.state.player1Points}/>
                    <div className="card-area">
                        <div className="cards-row">
                            <Card name={this.state.activeCardPlayer1.name} />
                            <Card name={this.state.activeCardPlayer2.name} />
                        </div>
                        <button className="action-button" onClick={this.nextTurn}>
                            Next turn
                        </button>
                    </div>
                    <PointCounter
                        name = {this.player2Name}
                        points = {this.state.player2Points}/>
                </div>

            </div>
        );
    }

    renderResultPage() {
        return (
                <div className="fullscreen-container">
                    <ResultsPage
                        result={this.state.result}
                        clearResult = {this.clearResult}
                        player1points = {this.state.player1Points}
                        player2points = {this.state.player2Points}
                    />
                </div>
            )
    }

    render() {
        if(this.state.result === undefined) {
            return this.renderGamePage();
        } else {
            return this.renderResultPage();
        }

    }
}

export default GamePage;

// getDeck72(): CardType[] {
//     const suits = ["♠", "♥", "♦", "♣"];
//     const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
//
//     const deck: CardType[] = [];
//
//     for (const suit of suits) {
//         let level = 0;
//         for (const value of values) {
//             deck.push({
//                 level: level,
//                 name: `${suit} ${value}`,
//             });
//             level++;
//         }
//     }
//     return deck;
// }
//
// splitDeckRandomly(desk: CardType[]): [CardType[], CardType[]] {
//     const shuffled = [...desk]; // копируем массив
//     for (let i = shuffled.length - 1; i > 0; i--) {
//         const j = Math.floor(Math.random() * (i + 1));
//         [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
//     }
//     const mid = Math.ceil(shuffled.length / 2);
//     const firstHalf = shuffled.slice(0, mid);
//     const secondHalf = shuffled.slice(mid);
//
//     return [firstHalf, secondHalf];
// }