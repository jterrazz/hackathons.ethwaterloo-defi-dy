export const asError = (reason: unknown): Error => {
    if (reason instanceof Error) {
        return reason;
    }
    if (reason && typeof reason === 'object' && 'message' in reason) {
        return new Error(String(reason.message));
    }
    return new Error(String(reason));
};
