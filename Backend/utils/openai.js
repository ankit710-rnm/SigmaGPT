import "dotenv/config";

const getOpenAIApiResponse = async (message) => {

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "user",
                    content: message
                }
            ]
        })
    };

    try {
        const response = await fetch(
            "https://aicredits.in/v1/chat/completions",
            options
        );

        const data = await response.json();

        console.log("OpenAI response:", data);

        if (!response.ok) {
            throw new Error(
                data.error?.message || "OpenAI API failed"
            );
        }

        return data.choices[0].message.content;

    } catch (err) {
        console.log("OpenAI error:", err);
        throw err;
    }
};

export default getOpenAIApiResponse;