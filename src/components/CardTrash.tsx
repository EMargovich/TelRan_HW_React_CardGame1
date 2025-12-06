import {Component} from 'react';
import type {Card} from "../types";
import CardPic from "./CardPic.tsx";

type CardTrashProps = {
    cards: Card[];
}

class CardTrash extends Component<CardTrashProps> {

    render() {

        const cardElements = [];

        if (this.props.cards.length == 0) {
            return <div className="top-section"></div>
        }

        for (let i = 0; i < this.props.cards.length; i++) {
            cardElements.push(

                <div key={i}
                     className="playing-card-pic"
                     style={{
                         position: "absolute",
                         transform: "rotate(" + i*15 + "deg)"
                     }}
                >
                    <CardPic key={i}
                             name={this.props.cards[i].name}
                    />
                </div>

            );
        }

        return (
            <div className="top-section">{cardElements}</div>
        );

    }
}

export default CardTrash;