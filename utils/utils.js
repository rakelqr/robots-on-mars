/**
 * Function to separate insstructions by each robot
 * @param {Array} arrayInputUser as the name says, is an array contains the whole input instructions
 * @returns {Array} new array with nested arrays, each with position and instructions, respectively
 */ 
export const takeInstructionsByRobot = (arrayInputUser) => {
    const results = [];
    while (arrayInputUser.length) {
        results.push(arrayInputUser.splice(0, 2));
    }
    return results;
}
/**
 * Function to check if our next movement will make our robot will be lost by X axis
 * @param {number} robotX x coord of robot current position
 * @param {number} gridX x coord of our grid limit
 * @param {string} direction current direction of our robot. It could be N, E, W, S
 * @param {number} robotY y coord of robot current position
 * @returns {String || undefined} a string if our robot will fall by X axis, or undefined if not
 */
export const checkX = (robotX, gridX, direction, robotY) => {
    const isWest = direction === 'W' ? true : false;
    const isEast = direction === 'E' ? true : false;
    if (robotX >= gridX && isEast) {
        const lastCoord = `${robotX} ${robotY} ${direction} LOST`;
        return lastCoord;
    }
    if (robotX === 0 && isWest) {
        const lastCoord = `${robotX} ${robotY} ${direction} LOST`;
        return lastCoord;
    }
};
/**
 * Function to check if our next movement will make our robot will be lost by Y axis
 * @param {number} robotY Y coord of robot current position
 * @param {number} gridY Y coord of our grid limit
 * @param {string} direction current direction of our robot. It could be N, E, W, S
 * @param {number} robotX X coord of robot current position
 * @returns {String || undefined} a string if our robot will fall by Y axis, or undefined if not
 */
export const checkY = (robotY, gridY, direction, robotX) => {
    const isNorth = direction === 'N' ? true : false;
    const isSouth = direction === 'S' ? true : false;
    if (robotY >= gridY && isNorth) {
        const lastCoord = `${robotX} ${robotY} ${direction} LOST`;
        return lastCoord;
    }
    if (robotY === 0 && isSouth) {
        const lastCoord = `${robotX} ${robotY} ${direction} LOST`;
        return lastCoord;
    }
};
/**
 * Returs if our robot is in same point where other robot fell
 * @param {number} robotX X coord of robot current position
 * @param {number} robotY Y coord of robot current position
 * @param {array} lostScent all points where a robot fell
 * @returns {array} with x and y coordinates of point where other robot fell
 */
const checkScent = (robotX, robotY, lostScent) => {
    const isScent = lostScent.find(coord => coord[0] === robotX && coord[1] === robotY);
    return isScent;
};
/**
 * Function combines last three (checkX, checkY, checkScent)
 * @param {number} robotX X coord of robot current position
 * @param {number} robotY Y coord of robot current position
 * @param {number} gridX X coord of our grid limit
 * @param {number} gridY Y coord of our grid limit
 * @param {*} direction current direction of our robot. It could be N, E, W, S
 * @param {*} lostScent all points where a robot fell
 */
export const checkBeforeGoForward = (robotX, robotY, gridX, gridY, direction, lostScent) => {
    const outOfX = checkX(robotX, gridX, direction, robotY);
    const outOfY = checkY(robotY, gridY, direction, robotX);
    const isScent = checkScent(robotX, robotY, lostScent);
    return {
        outOfX,
        outOfY,
        isScent,
    }
};


