import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "fraud-consumer",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({ groupId: "fraud-group" });

export const startConsumer = async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: "transactions", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log("📩 Consumed from Kafka:", message.value.toString());
    },
  });

  console.log("✅ Kafka consumer running...");
};
