/* Magic Mirror
 * Module: MMM-GestureControl
 * Receives gesture commands and controls page navigation
 */

Module.register("MMM-GestureControl", {
    defaults: {
        port: 8080,
        gestures: {
            "SWIPE_LEFT": "PAGE_INCREMENT",
            "SWIPE_RIGHT": "PAGE_DECREMENT",
            "SWIPE_DOWN": "PAGE_ZERO"   
        }
    },

    start: function() {
        console.log("I EAT PAPER");
        Log.info("Starting module: " + this.name);
        this.sendSocketNotification("START_SERVER", this.config);
    },

    socketNotificationReceived: function(notification, payload) {
        if (notification === "GESTURE_DETECTED") {
            Log.info("Gesture detected: " + payload.gesture);
            this.handleGesture(payload.gesture);
        }
    },

    handleGesture: function(gesture) {
        const action = this.config.gestures[gesture];
        
        if (!action) {
            Log.warn("Unknown gesture: " + gesture);
            return;
        }

        switch(action) {

            case "PAGE_INCREMENT":
                this.sendNotification("PAGE_INCREMENT");
                Log.info("Sent PAGE_INCREMENT notification");
                this.showNotification("Next Page", gesture);
                break;

            case "PAGE_DECREMENT":
                this.sendNotification("PAGE_DECREMENT");
                Log.info("Sent PAGE_DECREMENT notification");
                this.showNotification("Previous Page", gesture);
                break;

            case "PAGE_ZERO":
                this.sendNotification("HOME_PAGE");
                Log.info("Sent PAGE_SELECT: 0");
                this.showNotification("Cleared Widgets", gesture);
                break;

            default:
                Log.warn("Unknown action: " + action);
        }
    },

    showNotification: function(message, gesture) {
        this.sendNotification("SHOW_ALERT", {
            title: "Gesture Control",
            message: message,
            timer: 2000
        });
    },

    getDom: function() {
        const wrapper = document.createElement("div");
        wrapper.style.display = "none";
        return wrapper;
    }
});

