import time
from . import TimerState

class InferenceTimer:
    @classmethod
    def INPUT_TYPES(s):
        return {
            "required": {
                "任意数据": ("*",),
            }
        }

    RETURN_TYPES = ()
    FUNCTION = "timer"
    OUTPUT_NODE = True
    CATEGORY = "utils/timer"

    def timer(self, 任意数据):
        now = time.time()
        start = TimerState.start_time
        elapsed = (now - start) if start else 0.0

        h = int(elapsed // 3600)
        m = int((elapsed % 3600) // 60)
        s = elapsed % 60
        text = f"{h}时{m}分{s:.2f}秒"

        return {"ui": {"time": [text]}}
