const kafka = require("../shared/kafka-client");

module.exports = kafka.consumer({
  groupId: "dlq-workers",
});
