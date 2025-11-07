import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "fraud-producer",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

export const sendTransaction = async (transaction) => {
  await producer.connect();
  await producer.send({
    topic: "transactions",
    messages: [{ value: JSON.stringify(transaction) }],
  });
  console.log("✅ Transaction sent to Kafka:", transaction.transactionId);
  await producer.disconnect();
};
