export default class Grid {

    constructor(limitX, limitY) {
        this.limitX = limitX,
        this.limitY = limitY,
        this.scentsPoints = []
        // arrays of arrays with pair of x and y => [x, y]
    };

    checkGrid = (x, y) => {
        if (x > 50) {
            this.limitX = 50;
        }
        if (y > 50) {
            this.limitY = 50;
        }
    };

    addScent = (x,y) => {
        this.scentsPoints.push([x, y]);
        console.log('show me my scents -> ', this.scentsPoints);
    };

};
