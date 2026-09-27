import { app } from "../../scripts/app.js";

app.registerExtension({
    name: "ComfyUI.InferenceTimer",
    async beforeRegisterNodeDef(nodeType, nodeData, app) {
        if (nodeData.name !== "InferenceTimer") return;

        const onNodeCreated = nodeType.prototype.onNodeCreated;
        nodeType.prototype.onNodeCreated = function() {
            onNodeCreated?.apply(this, arguments);

            const div = document.createElement("div");
            div.textContent = "等待运行...";
            div.style.cssText = `
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(0, 40, 0, 0.95);
                border: 2px solid #00ff88;
                color: #00ff88;
                font-family: sans-serif;
                font-weight: bold;
                font-size: 24px;
                box-sizing: border-box;
                overflow: hidden;
                pointer-events: none;
                user-select: none;
            `;

            this._timer_widget = this.addDOMWidget("timer_display", "div", div, {
                serialize: false,
                hideOnZoom: false,
            });

            // 用 ResizeObserver 监听 DOM 尺寸变化，实时缩放字体
            const ro = new ResizeObserver((entries) => {
                for (const entry of entries) {
                    const w = entry.contentRect.width;
                    const scale = Math.max(0.5, w / 200);
                    div.style.fontSize = (24 * scale) + "px";
                }
            });
            ro.observe(div);

            if (this.size[0] < 320) this.size[0] = 320;
            if (this.size[1] < 100) this.size[1] = 100;
        };

        const onExecuted = nodeType.prototype.onExecuted;
        nodeType.prototype.onExecuted = function(message) {
            onExecuted?.apply(this, arguments);
            if (message?.time?.length > 0 && this._timer_widget) {
                this._timer_widget.element.textContent = message.time[0];
            }
        };
    }
});
