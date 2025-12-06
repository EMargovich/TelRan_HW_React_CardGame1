import {Component} from 'react';

type CardProps = {
    name: string;
}

class Card extends Component<CardProps> {
    render() {
        return (
            <div className="playing-card">
                {this.props.name}
            </div>
        );
    }
}

export default Card;