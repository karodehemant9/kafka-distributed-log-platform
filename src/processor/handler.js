const processedEvents =
    require(
        "../shared/idempotency-store"
    );

const logger =
    require(
        "../shared/logger"
    );


async function processEvent(
    event
) {

    if (
        processedEvents.has(
            event.eventId
        )
    ) {

        logger.warn({

            message:
                "Duplicate skipped",

            eventId:
                event.eventId
        });

        return;
    }


    processedEvents.add(
        event.eventId
    );


    if (
        Math.random() < 0.3
    ) {

        throw new Error(
            "Temporary failure"
        );
    }
    
    logger.info({

        message:
            "Business logic succeeded",

        eventId:
            event.eventId,

        serviceName:
            event.serviceName
    });
}


module.exports =
    processEvent;