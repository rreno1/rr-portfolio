// Keep only one pending animation frame, and let callers cancel it on cleanup.
export function frameScheduler(callback: FrameRequestCallback) {
    let id = 0;
    return {
        get pending() { return id !== 0; },
        schedule() {
            if (!id) id = requestAnimationFrame(time => { id = 0; callback(time); });
        },
        cancel() { cancelAnimationFrame(id); id = 0; },
    };
}
