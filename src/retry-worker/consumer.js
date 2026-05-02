const kafka =
    require(
        "../shared/kafka-client"
    );

const {
    CONSUMER_GROUPS
} = require(
    "../shared/constants"
);


module.exports =
    kafka.consumer({

        groupId:

            CONSUMER_GROUPS
                .RETRY
    });