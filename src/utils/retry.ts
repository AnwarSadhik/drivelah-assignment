export async function retry<T>(
    fn: () => Promise<T>,
    retries: number = 3,
    delayMs: number = 500
): Promise<T> {
    let lastError: any;

    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            console.log(`RETRY Attempt ${attempt}`);
            const result = await fn();
            console.log(`RETRY Attempt ${attempt} succeeded`);
            return result;
        } catch (error: any) {
            lastError = error;
            console.log(`Attempt ${attempt} failed: ${error.message}`);

            if (attempt < retries) {
                console.log(`RETRY Waiting ${delayMs}ms before retry`);
                await new Promise((resolve) => setTimeout(resolve, delayMs));
            }

        }
    }
    throw lastError;
}