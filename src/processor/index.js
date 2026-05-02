const consumer =
    require("./consumer");

const retryProducer =
    require(
        "./retry-producer"
    );

const processEvent =
    require("./handler");

const logger =
    require(
        "../shared/logger"
    );

const {
    TOPICS
} = require(
    "../shared/constants"
);


async function start() {

    await consumer.connect();

    await retryProducer.connect();


    logger.info(
        "Processor connected"
    );


    await consumer.subscribe({

        topic:
            TOPICS
                .RAW_LOGS,

        fromBeginning:
            true
    });


    await consumer.run({

        autoCommit:
            false,


        eachMessage:

            async ({
                topic,
                partition,
                message
            }) => {

                const event =
                    JSON.parse(

                        message
                            .value
                            .toString()
                    );

                try {

                    await processEvent(
                        event
                    );


                    await consumer
                        .commitOffsets([

                            {

                                topic,

                                partition,

                                offset:

                                    (
                                        Number(
                                            message.offset
                                        ) + 1
                                    )
                                    .toString()
                            }
                        ]);

                } catch (
                    error
                ) {

                    logger.warn({

                        message:
                            "Sending to retry",

                        eventId:
                            event.eventId
                    });


                    await retryProducer
                        .send({

                            topic:
                                TOPICS
                                    .RETRY_LOGS,

                            messages: [

                                {

                                    key:
                                        event
                                            .serviceName,

                                    value:

                                        JSON
                                            .stringify(
                                                event
                                            )
                                }
                            ]
                        });


                    await consumer
                        .commitOffsets([

                            {

                                topic,

                                partition,

                                offset:

                                    (
                                        Number(
                                            message.offset
                                        ) + 1
                                    )
                                    .toString()
                            }
                        ]);
                }
            }
    });
}


start();