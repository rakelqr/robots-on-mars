export default class Robot {

    constructor(x, y, direction) {
        this.x = x,
        this.y = y,
        this.direction = direction,
        this.isFallen = false
    };

    // setX = () => {
    //     this.x = this.x + 1;
    // }
    // setY = () => {
    //     this.y = this.y + 1;
    // }

    getX = () => {
        return this.x;
    }

    getY = () => {
        return this.y;
    }

    getPosition = () => {
        return [this.x, this.y];
    }

    changeDirection = (movement) => {
        const cardinalPoints = ['N', 'E', 'S', 'W'];
        const myCurrentIndex = cardinalPoints.indexOf(this.direction);
        let newIndex;
        switch (movement) {
            case 'R':
                newIndex = myCurrentIndex + 1 > 3 ? 0 : myCurrentIndex + 1;
                break;
            case 'L':
                newIndex = myCurrentIndex - 1 < 0 ? 3 : myCurrentIndex - 1;
                break;
        }
        this.direction = cardinalPoints[newIndex];
    };

    moveForward = () => {
        switch (this.direction) {
            case 'N' :
                this.y = this.y + 1;
                break;
            case 'E' :
                this.x = this.x + 1;
                break;
            case 'S' :
                this.y = this.y - 1;
                break;
            case 'W' :
                this.x = this.x - 1;
                break;
        }
    };

    setLost = () => {
        this.isFallen = true;
    }

};
