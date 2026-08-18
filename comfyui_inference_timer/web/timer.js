import { app } from "../../scripts/app.js";

app.registerExtension({
    name: "ComfyUI.InferenceTimer",
    async beforeRegisterNodeDef(nodeType, nodeData, app) {
        if (nodeData.name !== "InferenceTimer") return;

        const onNodeCreated = nodeType.prototype.onNodeCreated;
        nodeType.prototype.onNodeCreated = function() {
            onNodeCreated?.apply(this, arguments);
            this._timer_text = "等待运行...";
            if (this.size[0] < 320) this.size[0] = 320;
            if (this.size[1] < 100) this.size[1] = 100;
        };

        const onExecuted = nodeType.prototype.onExecuted;
        nodeType.prototype.onExecuted = function(message) {
            onExecuted?.apply(this, arguments);
            if (message?.time?.length > 0) {
                this._timer_text = message.time[0];
                this.setDirtyCanvas(true, true);
            }
        };

        const onDrawForeground = nodeType.prototype.onDrawForeground;
        nodeType.prototype.onDrawForeground = function(ctx) {
            onDrawForeground?.apply(this, arguments);

            const text = this._timer_text || "";
            if (!text) return;

            var scale = this.size[0] / 200;
            var fontSize = 24 * scale;
            var borderW = 2 * scale;

            ctx.save();
            ctx.font = "bold " + fontSize + "px sans-serif";

            var boxW = this.size[0];
            var boxH = this.size[1];

            ctx.fillStyle = "rgba(0, 40, 0, 0.95)";
            ctx.fillRect(0, 0, boxW, boxH);

            ctx.strokeStyle = "#00ff88";
            ctx.lineWidth = borderW;
            ctx.strokeRect(0, 0, boxW, boxH);

            ctx.fillStyle = "#00ff88";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(text, boxW / 2, boxH / 2);
            ctx.restore();
        };
    }
});
