import {Component} from 'react';

type CardProps = {
    name: string;
}

class Card extends Component<CardProps> {
    constructor(props: CardProps) {
        super(props);
    }

    render() {
        console.log(this.props.name);
        return (
            <div className="playing-card">
                {this.props.name}
            </div>
        );
    }
}

export default Card;