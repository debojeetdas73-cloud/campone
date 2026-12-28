export function normalizeForm<T>(form: T): T {
    return JSON.parse(
        JSON.stringify(form, (_, value) =>
            value === null || value === undefined ? "" : value
        )
    );
}

export function hasFormChanged<T>(
    current: T,
    initial: T
): boolean {
    return (
        JSON.stringify(normalizeForm(current)) !==
        JSON.stringify(normalizeForm(initial))
    );
}