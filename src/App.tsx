
import './App.css'
import StartPage from "./components/StartPage.tsx";
import {Component} from 'react';
import GamePage from "./components/GamePage.tsx";

type AppProps = object;
type AppState = {
    userName: string,
}

class App extends Component<AppProps, AppState> {
    constructor(props: AppProps) {
        super(props);
        this.state = {
            userName: "",
        };
    }


    changeUserName = (name: string) => {
        this.setState({ userName: name });
    };

    renderStartPage = () => {
        return (
            <div>
                <div className="fullscreen-container">
                    <StartPage changeUserName = {this.changeUserName} />
                </div>
            </div>
        );
    }

    renderGamePage = () => {
        return (
            <div>
                <div className="fullscreen-container">
                    <GamePage playerName={this.state.userName} />
                </div>
            </div>
        );
    }

    render() {
        if (!this.state.userName) return this.renderStartPage();
        else return this.renderGamePage();
    }


}

export default App;
