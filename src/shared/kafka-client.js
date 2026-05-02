const { Kafka, logLevel } = require("kafkajs");

require("dotenv").config();


module.exports = new Kafka({

    clientId: process.env.CLIENT_ID,

    brokers: [

        process.env.KAFKA_BROKER
    ],

    logLevel: logLevel.NOTHING
});