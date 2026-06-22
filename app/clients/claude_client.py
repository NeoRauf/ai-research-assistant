from anthropic import Anthropic, AsyncAnthropic

from app.config import ANTHROPIC_API_KEY, CLAUDE_MODEL


def get_claude_client() -> AsyncAnthropic:
    if not ANTHROPIC_API_KEY:
        raise ValueError("ANTHROPIC_API_KEY is missing. Check your .env file.")

    return AsyncAnthropic(api_key=ANTHROPIC_API_KEY)

async def ask_claude(
        system_prompt: str,
         user_prompt: str,
         max_tokens: int=1000
) -> str:
    client =get_claude_client()

    message = await client.messages.create(
        model=CLAUDE_MODEL,
        max_tokens=max_tokens,
        temperature=0.2,
        system=system_prompt,
        messages=[
            {
                "role":"user",
                "content":user_prompt
            }
        ]
    )

    text_parts=[]

    for block in message.content:
        if getattr(block, "type", None) == "text":
            text_parts.append(block.text)
    return "\n".join(text_parts).strip()











