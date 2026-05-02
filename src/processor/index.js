const consumer =
    require("./consumer");

const logger =
    require(
        "../shared/logger"
    );

const processEvent =
    require("./handler");

const {
    TOPICS
} = require(
    "../shared/constants"
);


async function start() {

    await consumer.connect();

    logger.info(
        "Consumer connected"
    );


    await consumer.subscribe({

        topic:
            TOPICS.RAW_LOGS,

        fromBeginning: true
    });


    await consumer.run({

        autoCommit: false,


        eachMessage:
            async ({
                topic,
                partition,
                message
            }) => {

                try {

                    const event =
                        JSON.parse(

                            message
                                .value
                                .toString()
                        );


                    await processEvent(
                        event
                    );


                    await consumer.commitOffsets([

                        {

                            topic,

                            partition,

                            offset:

                                (
                                    Number(
                                        message.offset
                                    ) + 1
                                ).toString()
                        }
                    ]);


                    logger.info({

                        message:
                            "Offset committed",

                        offset:
                            message.offset
                    });

                } catch (
                    error
                ) {

                    logger.error({

                        message:
                            "Processing failed",

                        error:
                            error.message
                    });
                }
            }
    });
}


start();