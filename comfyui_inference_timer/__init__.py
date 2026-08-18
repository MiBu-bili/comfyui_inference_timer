import time

# ===== TimerState & PromptExecutor 拦截 =====
class TimerState:
    start_time = None

try:
    from execution import PromptExecutor
    _original_execute = PromptExecutor.execute

    def _patched_execute(self, *args, **kwargs):
        TimerState.start_time = time.time()
        return _original_execute(self, *args, **kwargs)

    PromptExecutor.execute = _patched_execute
except Exception:
    pass
# =============================================

from .timer_node import InferenceTimer

NODE_CLASS_MAPPINGS = {
    "InferenceTimer": InferenceTimer,
}

NODE_DISPLAY_NAME_MAPPINGS = {
    "InferenceTimer": "推理计时",
}

WEB_DIRECTORY = "./web"

__all__ = [
    "NODE_CLASS_MAPPINGS",
    "NODE_DISPLAY_NAME_MAPPINGS",
    "WEB_DIRECTORY",
    "TimerState",
]
