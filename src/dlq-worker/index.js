const consumer = require("./consumer");

const logger = require("../shared/logger");

const registerShutdown = require("../shared/graceful-shutdown");

const { TOPICS } = require("../shared/constants");

async function start() {
  await consumer.connect();

  registerShutdown("DLQ Worker", consumer);

  logger.info("DLQ worker connected");

  await consumer.subscribe({
    topic: TOPICS.DLQ_LOGS,

    fromBeginning: true,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const event = JSON.parse(message.value.toString());

      logger.error({
        message: "Dead letter received",

        eventId: event.eventId,

        retryCount: event.retryCount,

        serviceName: event.serviceName,
      });
    },
  });
}

start();
