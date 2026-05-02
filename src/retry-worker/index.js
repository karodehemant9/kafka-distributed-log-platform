const consumer =
    require("./consumer");

const producer =
    require("./producer");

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

    await producer.connect();


    logger.info(
        "Retry worker connected"
    );


    await consumer.subscribe({

        topic:

            TOPICS
                .RETRY_LOGS,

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


                event.retryCount++;


                if (
                    event.retryCount >= 3
                ) {

                    await producer
                        .send({

                            topic:

                                TOPICS
                                    .DLQ_LOGS,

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


                    logger.warn({

                        message:
                            "Moved to DLQ",

                        eventId:
                            event.eventId,

                        retryCount:
                            event.retryCount
                    });

                } else {

                    await producer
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


                    logger.info({

                        message:
                            "Retrying",

                        eventId:
                            event.eventId,

                        retryCount:
                            event.retryCount
                    });
                }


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
    });
}


start();