import {Component} from 'react';
import {getCardPositions} from "../utils/utils.ts";

type CardProps = {
    name: string;
}

class CardPic extends Component<CardProps> {

    cardPositions: Record<string, string> = getCardPositions();

    render() {

        const position = this.cardPositions[this.props.name];

        if (!position) {
            return(
                <div
                    className="playing-card-back-side"
                />

            ) ;
        }

        return (
        <div
            className="playing-card-pic"
            style={{ backgroundPosition: position }}
        />
        );
    }
}

export default CardPic;