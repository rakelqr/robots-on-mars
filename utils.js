export const takeRobotsInstructions = (array) => {
    const results = [];
    while (array.length) {
        results.push(array.splice(0, 2));
    }
    return results;
}

export const checkX = (robotX, gridX, robotY, lostScents) => {
    if (robotX === gridX) {
        const lastCoord = `${robotX} ${robotY} LOST`;
        return lastCoord;
    }
};

export const checkY = (robotY, gridY, robotX, lostScents) => {
    if (robotY === gridY) {
        const lastCoord = `${robotX} ${robotY} LOST`;
        return lastCoord;
    }
};

