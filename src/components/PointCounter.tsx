import {Component} from 'react';

type PointCounterProps = {
    name: string,
    points: number,
}

class PointCounter extends Component<PointCounterProps> {

    render() {
        return (
        <div className="point-counter">
            <div className="name">{this.props.name}</div>
            <div className="points">{this.props.points}</div>
        </div>
        );
    }
}

export default PointCounter;