import {Component} from 'react';
import type {Card as CardType} from "../types";
import {type Result as ResultType, results} from '../constants.ts';
//import Card from "./Card.tsx";
import PointCounter from "./PointCounter.tsx";
import getDeck72, {splitDeckRandomly} from "../utils/utils";
import ResultsPage from "./ResultsPage.tsx";
import CardPic from "./CardPic.tsx";
import CardBar from "./CardBar.tsx";
import CardTrash from "./CardTrash.tsx";

type GamePageProps = {
    playerName: string;
};
type GamePageState = {
    activeCardPlayer1: CardType;
    activeCardPlayer2: CardType;
    player1Points: number;
    player2Points: number;
    result: ResultType;
}

class GamePage extends Component<GamePageProps, GamePageState> {

    playersCards: [CardType[], CardType[]];
    trashCards: [CardType[], CardType[]];
    trashCardsForShowing: [CardType[], CardType[]];
    turnCounter: number;
    player2Name = "Machine";
    accumulator: number = 0;
    accumulatorCards: CardType[];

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
        this.trashCards = [[], []];
        this.trashCardsForShowing = [[], []];
        this.accumulatorCards = [];
    }

    clearResult = () => {
        this.setState({
            result: undefined,
            player1Points: 0,
            player2Points: 0,
        });
        this.turnCounter = 0;
        this.playersCards = splitDeckRandomly(getDeck72());
        this.trashCards[0].length=0;
        this.trashCards[1].length=0;
        this.trashCardsForShowing[0].length=0;
        this.trashCardsForShowing[1].length=0;
    }

    nextTurn = () => {

        this.trashCardsForShowing[0] = [...this.trashCards[0]];
        this.trashCardsForShowing[1] = [...this.trashCards[1]];

        //If end of desk
        if(this.turnCounter === this.playersCards[0].length) {
            //Clear the cards
            this.setState({
                activeCardPlayer1: {level: 0, name: ""},
                activeCardPlayer2: {level: 0, name: ""},
            });
            //Set result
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

        if(this.playersCards[0][this.turnCounter].level === this.playersCards[1][this.turnCounter].level) {
            this.accumulator = 1;
            this.accumulatorCards.push(this.playersCards[0][this.turnCounter]);
            this.accumulatorCards.push(this.playersCards[1][this.turnCounter]);
        }

        if(this.playersCards[0][this.turnCounter].level > this.playersCards[1][this.turnCounter].level) {
            this.setState({player1Points: this.state.player1Points + 1 + this.accumulator });
            this.accumulator = 0;

            this.trashCards[0].push(this.playersCards[0][this.turnCounter]);
            this.trashCards[0].push(this.playersCards[1][this.turnCounter]);

            for(let i=0; i < this.accumulatorCards.length; i++) {
                this.trashCards[0].push(this.accumulatorCards[i]);
            }
            this.accumulatorCards.length=0;

            // if (this.trashCards[0].length > 2) {
            //     this.trashCardsForShowing[0] = this.trashCards[0].slice(0,-2);
            // }

        }

        if(this.playersCards[0][this.turnCounter].level < this.playersCards[1][this.turnCounter].level) {
            this.setState({player2Points: this.state.player2Points + 1 + this.accumulator});
            this.accumulator = 0;


            //Кладу карты массив взяток
            this.trashCards[1].push(this.playersCards[0][this.turnCounter]);
            this.trashCards[1].push(this.playersCards[1][this.turnCounter]);

            for(let i=0; i < this.accumulatorCards.length; i++) {
                this.trashCards[1].push(this.accumulatorCards[i]);
            }

            this.accumulatorCards.length=0;
            //
            // if (this.trashCards[1].length > 2) {
            //     this.trashCardsForShowing[1] = this.trashCards[1].slice(0,-2);
            // }
        }
        //Put new cards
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
             <div className="vertical-container">
                 <div className="top-section">
                     <CardBar num = {this.playersCards[0].length-this.turnCounter}
                              side = {false}
                     ></CardBar>
                 </div>
                 <div className="middle-section">
                     <div className="trash-section">
                         <CardTrash cards={this.trashCardsForShowing[0]} />
                     </div>
                     <div className="game-area">
                         <PointCounter
                             name={this.props.playerName}
                             points={this.state.player1Points}/>
                         <div className="card-area">
                             <div className="cards-row">
                                 <CardPic name={this.state.activeCardPlayer1.name}/>
                                 <CardPic name={this.state.activeCardPlayer2.name}/>
                             </div>
                             <button className="action-button" onClick={this.nextTurn}>
                                 Next turn
                             </button>
                         </div>
                         <PointCounter
                             name={this.player2Name}
                             points={this.state.player2Points}/>
                     </div>
                     <div className="trash-section">
                         <div className="trash-section">
                             <CardTrash cards={this.trashCardsForShowing[1]} />
                         </div>
                     </div>
                 </div>
                 <div className="bottom-section">
                     <CardBar num = {this.playersCards[0].length-this.turnCounter}
                              side = {true}
                     ></CardBar>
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
