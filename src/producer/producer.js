const kafka = require(
    "../shared/kafka-client"
);


const producer = kafka.producer();


module.exports = producer;