# Kafka Distributed Log Platform

A production-grade event streaming platform built to demonstrate how modern systems use **Apache Kafka as a distributed append-only log** for:

- event ingestion
- partitioned storage
- consumer groups
- replayability
- retries
- dead-letter handling
- analytics pipelines
- audit pipelines

This project simulates how companies like LinkedIn, Uber, Stripe, and Netflix process millions of immutable business events while allowing independent consumers to process the same event stream at their own pace.

---

# Business Problem

In distributed systems, business events must be:

- durable
- ordered
- replayable
- independently consumable
- horizontally scalable

Examples:

- order creation
- payment completion
- user activity
- audit trails
- analytics events

Traditional request/response APIs create tight coupling.

Traditional queues delete messages after consumption.

Modern systems need:

- immutable event history
- replayable pipelines
- parallel consumers
- fault isolation

This platform solves that using **Apache Kafka’s distributed log architecture.**

---

# Architecture

```text
                            CLIENT

                              │
                              │ Publish Event
                              ▼

                      Producer API (Node.js)

                              │
                              ▼


                         Apache Kafka


                    Topic: media.events


 ┌────────────────────────────────────────────────────────────┐
 │                                                            │
 │                    Partitioned Log                         │
 │                                                            │
 │   Partition 0     Partition 1     Partition 2              │
 │                                                            │
 └────────────────────────────────────────────────────────────┘


        │                 │                 │

        ▼                 ▼                 ▼


 ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
 │ Analytics    │  │ Audit        │  │ Retry        │
 │ Consumer     │  │ Consumer     │  │ Consumer     │
 └──────────────┘  └──────────────┘  └──────────────┘


                              │

                              ▼


                         DLQ Topic


                              │

                              ▼


                        DLQ Consumer
```

---

# Tech Stack

## Runtime

- Node.js
- Express

## Event Streaming

- Apache Kafka
- KafkaJS

## Logging

- Winston

## Containers

- Docker
- Docker Compose

---

# Folder Structure

```text
kafka-distributed-log-platform/

├── producer/
│   └── index.js
│
├── consumers/
│   ├── analytics/
│   ├── audit/
│   ├── retry/
│   └── dlq/
│
├── shared/
│   ├── kafka/
│   │   ├── producer.js
│   │   ├── consumer.js
│   │   ├── constants.js
│   │   └── setup-topics.js
│   │
│   └── logger/
│
├── docker-compose.yml
├── package.json
└── .env
```

---

# End-to-End Request Flow

# Step 1 — Event Creation

Client sends:

```http
POST /events
```

Example:

```json
{
  "eventId": "evt_123",
  "type": "video.validated"
}
```

---

# Step 2 — Producer

Producer publishes event to Kafka.

Topic:

```text
media.events
```

Kafka assigns:

- partition
- offset

Example:

```text
Partition: 1
Offset: 245
```

---

# Step 3 — Append-Only Storage

Kafka appends event to the topic log.

Messages remain durable and replayable.

Guarantees:

- ordering within partition
- offset-based consumption

---

# Step 4 — Consumer Groups

Independent consumer groups subscribe.

## Analytics Consumer

Processes:

- throughput metrics
- event aggregation

## Audit Consumer

Processes:

- immutable event history
- compliance logs

## Retry Consumer

Processes:

- transient failures

---

# Step 5 — Failure Handling

If processing fails:

## Retry Topic

Temporary failures are retried.

---

## DLQ Topic

Poison events are routed to dead-letter topics.

---

## DLQ Consumer

Stores failed events for investigation.

---

# Reliability Patterns

# Manual Offset Commit

Consumers commit offsets only after successful processing.

Prevents data loss.

---

# At-Least-Once Delivery

Events may be re-delivered.

Consumers are built to be idempotent.

---

# Retry Topics

Transient failures are retried.

---

# Dead Letter Topics

Poison events are isolated.

---

# Replayability

Consumers can restart from:

```text
offset 0
```

for:

- recovery
- analytics rebuilds
- audits

---

# Idempotent Consumers

Duplicate events do not corrupt state.

---

# Tradeoffs

# Why Kafka?

Kafka is ideal for:

- immutable logs
- replayability
- consumer independence
- high throughput

Tradeoff:

- operational complexity

---

# Why Partitioning?

Enables:

- horizontal scaling
- parallel processing

Tradeoff:

- ordering is guaranteed only **within a partition**

---

# Why Consumer Groups?

Allows:

- independent downstream systems

Tradeoff:

- offset management complexity

---

# Scaling Considerations

Current deployment:

Single broker.

Can scale by:

## Brokers

Add multiple Kafka brokers.

---

## Topics

Increase partitions.

---

## Consumers

Scale consumer groups horizontally.

---

## Storage

Use tiered storage.

---

## Schema

Introduce Schema Registry.

---

# Interview Talking Points

This project demonstrates:

## Kafka Internals

- brokers
- topics
- partitions
- offsets
- leaders
- replicas

## Reliability

- retries
- DLQ
- offset commits
- idempotency

## Performance

- partition keys
- batching
- parallel consumers

## Distributed Systems

- event sourcing
- replayability
- consumer isolation

Interview one-liner:

> I built a distributed event streaming platform where Kafka stores immutable business events across partitions, consumer groups process them independently, failed events are retried or dead-lettered, and consumers can replay event history from any offset.

---

# API Examples

# Publish Event

```http
POST /events
```

Example:

```json
{
  "eventId": "evt_123",
  "type": "video.validated"
}
```

Response:

```json
{
  "status": "published"
}
```

---

# Read Topic

```bash
docker exec -it kafka1 bash
```

```bash
/opt/kafka/bin/kafka-console-consumer.sh \
--topic media.events \
--bootstrap-server localhost:9092 \
--from-beginning
```

---

# Local Setup

# Clone

```bash
git clone https://github.com/karodehemant9/kafka-distributed-log-platform.git
```

---

# Install

```bash
npm install
```

---

# Start Infrastructure

```bash
docker compose up -d
```

Starts:

- Kafka

---

# Create Topics

```bash
npm run kafka-setup
```

---

# Start Producer

```bash
npm run producer
```

---

# Start Consumers

```bash
npm run analytics
npm run audit
npm run retry
npm run dlq
```

---

# Test

Publish event:

```bash
curl.exe -X POST http://localhost:3000/events
```

---

# Monitoring

## Topic Inspection

Use Kafka CLI.

---

# Screenshots

## Kafka Topic Events

(Add screenshot)

---

## Partition Assignment

(Add screenshot)

---

## Consumer Group Offsets

(Add screenshot)

---

## Retry + DLQ Events

(Add screenshot)

---

# Future Improvements

## Multi-Broker Cluster

Replication.

## Schema Registry

Avro / Protobuf.

## Stream Processing

Kafka Streams.

## Monitoring

Prometheus + Grafana.

## Security

TLS + SASL.

## Tracing

OpenTelemetry.

## Deployment

Kubernetes.

---

# Author

Built for backend engineering interviews, event-driven architecture, and distributed log system design practice.
