const kafka =
    require(
        "../shared/kafka-client"
    );

module.exports =
    kafka.producer();