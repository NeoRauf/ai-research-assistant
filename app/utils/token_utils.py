import tiktoken

_ENCODING = tiktoken.get_encoding("cl100k_base")

def count_tokens(text: str) -> int:
    tokens = _ENCODING.encode(text)
    return len(tokens)

def trim_text_to_token_limit(text: str, max_tokens: int) -> str:
    tokens = _ENCODING.encode(text)

    if len(tokens) <= max_tokens:
        return text

    trimmed_tokens = tokens[:max_tokens]
    trimmed_text = _ENCODING.decode(trimmed_tokens)
    return trimmed_text + "\n\n[Text was shortened because it was too long.]"















