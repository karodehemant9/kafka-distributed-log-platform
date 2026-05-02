module.exports = {

    TOPICS: {

        RAW_LOGS: "logs.raw",

        PROCESSED_LOGS: "logs.processed",

        RETRY_LOGS: "logs.retry",

        DLQ_LOGS: "logs.dlq"
    },


    CONSUMER_GROUPS: {

        PROCESSOR: "log-processors"
    },


    SERVICES: [

        "auth-service",

        "payment-service",

        "order-service"
    ],


    LOG_LEVELS: [

        "INFO",

        "WARN",

        "ERROR"
    ]
};