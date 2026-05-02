const { v4: uuid } = require("uuid");

const constants = require(
    "../shared/constants"
);


const SERVICES =
    constants.SERVICES;

const LOG_LEVELS =
    constants.LOG_LEVELS;


function randomFrom(array) {

    const index = Math.floor(

        Math.random() * array.length
    );

    return array[index];
}


function generateLog() {

    return {

        eventId: uuid(),

        timestamp:
            new Date()
                .toISOString(),

        serviceName:
            randomFrom(
                SERVICES
            ),

        level:
            randomFrom(
                LOG_LEVELS
            ),

        message:
            "Application log generated",

        retryCount: 0
    };
}


module.exports =
    generateLog;