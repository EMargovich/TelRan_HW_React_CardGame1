import {Component} from 'react';
import * as React from "react";

type StartPageProps = {
    changeUserName: (name: string) => void;
}
type StartPageState = {
    value: string;
}

class StartPage extends Component<StartPageProps, StartPageState> {
    constructor(props: StartPageProps) {
        super(props);
        this.state = {
            value: ""
        };
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ value: e.target.value });
    };

    handleSubmit = () => {
        if (!this.state.value.trim()) {
            alert("Please, enter your name.");
        }
        this.props.changeUserName(this.state.value);
    };

    render() {
        return (
            <div className="wrapper">
                <div className="card">
                    <h2>Enter your name</h2>
                    <input
                        type="text"
                        placeholder="Your name..."
                        value={this.state.value}
                        onChange={this.handleChange}
                        className="input"
                    />
                    <button className="button" onClick={this.handleSubmit}>
                        Start game
                    </button>
                </div>
            </div>
        );
    }
}


export default StartPage;