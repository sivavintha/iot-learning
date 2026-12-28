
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
