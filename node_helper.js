/* Magic Mirror
 * Node Helper: MMM-GestureControl
 * Handles UDP socket server to receive gesture commands
 */

const NodeHelper = require("node_helper");
const dgram = require("dgram");

module.exports = NodeHelper.create({
    start: function() {
        console.log("Starting node helper for: " + this.name);
        this.server = null;
    },

    socketNotificationReceived: function(notification, payload) {
        if (notification === "START_SERVER") {
            this.startUDPServer(payload);
        }
    },

    startUDPServer: function(config) {
        if (this.server) {
            console.log("UDP server already running");
            return;
        }

        this.server = dgram.createSocket("udp4");

        this.server.on("error", (err) => {
            console.error("UDP server error:", err);
            this.server.close();
        });

        this.server.on("message", (msg, rinfo) => {
            try {
                const data = JSON.parse(msg.toString());
                if (data.gesture) {
                    console.log("Received gesture:", data.gesture);
                    this.sendSocketNotification("GESTURE_DETECTED", {
                        gesture: data.gesture
                    });
                }
            } catch (e) {
                console.error("Error parsing gesture data:", e);
            }
        });

        this.server.on("listening", () => {
            const address = this.server.address();
            console.log(`UDP server listening on ${address.address}:${address.port}`);
        });

        this.server.bind(config.port);
    },

    stop: function() {
        if (this.server) {
            this.server.close();
        }
    }
});
