import  {Component} from 'react';
import type {Result} from "../constants.ts";

type ResultRageProps = {
    result : Result,
    clearResult: () => void,
    player1points: number,
    player2points: number,
};

class ResultsPage extends Component<ResultRageProps> {

    constructor(props: ResultRageProps) {
        super(props);
    }

    render() {
        return (
            <div className="result-page">
                <div className="result-content">
                    <h1>{this.props.result}!</h1>
                    <h2>{this.props.player1points} : {this.props.player2points}</h2>
                    <button
                        onClick={() => this.props.clearResult()}
                        className="result-button">
                        New Game
                    </button>
                </div>
            </div>
        );
    }
}

export default ResultsPage;