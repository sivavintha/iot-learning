Step 1: Start Mosquitto using Docker

iot-learning/
    docker-compose.yml

Add:


services:
  mosquitto:
    image: eclipse-mosquitto:2
    container_name: iot-mosquitto
    ports:
      - "1883:1883"
    command: mosquitto -c /mosquitto-no-auth.conf

Step 2: Create an MQTT publisher

mkdir mqtt-device
cd mqtt-device

npm init -y
npm install mqtt

Create device.js:


const mqtt = require("mqtt");

const client = mqtt.connect("mqtt://localhost:1883", {
  clientId: "DISP-1001",
  clean: true
});

client.on("connect", () => {
  console.log("Device connected!");

  setInterval(() => {
    const telemetry = {
      deviceId: "DISP-1001",
      temperature: 4 + Math.random(),
      beverageLevel: Math.floor(Math.random() * 100),
      timestamp: new Date().toISOString()
    };

    client.publish(
      "devices/DISP-1001/telemetry",
      JSON.stringify(telemetry),
      { qos: 1 },
      (err) => {
        if (err) {
          console.error("Publish failed:", err);
        } else {
          console.log("Published:", telemetry);
        }
      }
    );
  }, 5000);
});

client.on("error", (error) => {
  console.error("MQTT error:", error);
});

Run: node device.js

Step 3: Create a subscriber

Open another terminal.

docker exec -it iot-mosquitto \
mosquitto_sub -h localhost \
-t "devices/DISP-1001/telemetry" \
-v