require("dotenv").config();

const { Kafka } = require("kafkajs");


module.exports = new Kafka({

    clientId: process.env.CLIENT_ID,

    brokers: [

        process.env.KAFKA_BROKER
    ]
});