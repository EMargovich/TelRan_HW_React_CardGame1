import {Component} from 'react';

type CardBarProps = {
    num : number;
    side: boolean;
}

class CardBar extends Component<CardBarProps> {
    render() {
        const cardElements = [];
        if(this.props.side) {
            for (let i = 0; i < this.props.num; i++) {
                cardElements.push(
                    <div key={i}
                         className="card-bar-card"
                         style={{
                             left: i*33,
                         }}
                    />
                );
            }
        } else {
            for (let i = 0; i < this.props.num; i++) {
                cardElements.push(
                    <div key={i}
                         className="card-bar-card"
                         style={{
                             right: i * 33,
                         }}
                    />
                );
            }
        }


        return (
        <div className="top-section">{cardElements}</div>
        );
    }
}

export default CardBar;