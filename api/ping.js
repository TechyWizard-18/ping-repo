// This is a Vercel Serverless Function (Node.js)
export default async function handler(request, response) {

    // 1. Get your Render URL from Vercel Environment Variables
    const RENDER_BACKEND_URL = process.env.RENDER_BACKEND_URL;

    if (!RENDER_BACKEND_URL) {
        return response.status(500).json({
            message: "RENDER_BACKEND_URL environment variable is not set."
        });
    }

    try {
        // 2. Send the 'ping' request
        console.log(`Pinging backend at: ${RENDER_BACKEND_URL}`);

        const pingResponse = await fetch(RENDER_BACKEND_URL);

        if (!pingResponse.ok) {
            throw new Error(`Ping failed with status: ${pingResponse.status}`);
        }

        // 3. Log the success
        const responseData = await pingResponse.text(); // Get text or json()
        console.log("Ping successful. Backend response:", responseData.substring(0, 100)); // Log first 100 chars

        // 4. Send a success response
        response.status(200).json({
            message: "Ping successful!",
            backendStatus: pingResponse.status
        });

    } catch (error) {
        // 5. Send an error response
        console.error("Ping error:", error.message);
        response.status(500).json({
            message: "Ping failed.",
            error: error.message
        });
    }
}