export default class Grid {
    /**
     * Create a grid where our robots will be able to walk
     * @param {number} limitX X coord for limit
     * @param {*} limitY Y coord for limit
     */
    constructor(limitX, limitY) {
        this.limitX = limitX,
        this.limitY = limitY,
        this.scentsPoints = [],
        this.checkGrid(limitX, limitY)
    };

    getGridInfo = () => {
        return [this.limitX, this.limitY, this.scentsPoints];
    }

    checkGrid = (x, y) => {
        if (x > 50) {
            console.log('You set the x limit over 50, and it is not possible. We will set by defaut in 50');
            this.limitX = 50;
        }
        if (y > 50) {
            console.log('You set the y limit over 50, and it is not possible. We will set by defaut in 50');
            this.limitY = 50;
        }
    };

    addScent = (x,y) => {
        this.scentsPoints.push([x, y]);
    };

};
