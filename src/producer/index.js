const producer = require(
    "./producer"
);

const logger = require(
    "../shared/logger"
);

const generateLog = require(
    "./log-generator"
);

const {
    TOPICS
} = require(
    "../shared/constants"
);


async function start() {

    try {

        await producer.connect();

        logger.info(
            "Producer connected"
        );


        setInterval(

            async () => {

                const event =
                    generateLog();


                await producer.send({

                    topic:
                        TOPICS.RAW_LOGS,


                    messages: [

                        {

                            key:
                                event.serviceName,

                            value:
                                JSON.stringify(
                                    event
                                )
                        }
                    ]
                });


                logger.info({

                    message:
                        "Event published",

                    event
                });

            },

            1000
        );

    } catch (error) {

        logger.error({

            message:
                "Producer failed",

            error:
                error.message
        });
    }
}


start();