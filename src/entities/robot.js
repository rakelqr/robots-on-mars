export default class Robot {
    /**
     * Class create Robots with a position and a direction
     * @param {number} x X coord for robot position
     * @param {number} y Y coord for robot position
     * @param {string} direction orientation of the robot. It could be N, E, S, W.
     */
    constructor(x, y, direction) {
        this.x = x,
        this.y = y,
        this.direction = direction,
        this.isFallen = false,
        this.checkRobotPosition(x, y)
    };

    checkRobotPosition = (x, y) => {
        if (x > 50) {
            console.log('You set the x of the robot over 50, and it is not possible. We will set by defaut in 50');
            this.x = 50;
        }
        if (y > 50) {
            console.log('You set the y of the robot over 50, and it is not possible. We will set by defaut in 50');
            this.y = 50;
        }
    };

    getX = () => {
        return this.x;
    }

    getY = () => {
        return this.y;
    }

    getDirection = () => {
        return this.direction;
    }

    getRobotInfo = () => {
        return [this.x, this.y, this.direction];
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
