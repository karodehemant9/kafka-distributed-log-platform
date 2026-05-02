const { Partitioners } = require("kafkajs");

const kafka = require("../shared/kafka-client");

module.exports = kafka.producer({
  createPartitioner: Partitioners.LegacyPartitioner,
});
