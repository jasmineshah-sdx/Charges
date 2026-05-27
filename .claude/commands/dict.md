---
description: Manage your onboarding dictionary - add words or search for definitions
---

You are helping manage a Dictionary.md file for onboarding terminology.

# Instructions

Parse the user's input to determine the action:

## If user provides a word to add (e.g., "/dict add RCM" or "/dict add E/M codes")

1. Read Dictionary.md (create if it doesn't exist)
2. Check if the word already exists in the dictionary
3. If it doesn't exist, add it in this format:
   ```
   ### <WORD>
   *[Definition needed]*

   ```
4. Confirm to the user that the word was added

## If user runs just "/dict" (no arguments)

1. Read Dictionary.md
2. Find all words that have "*[Definition needed]*" as their definition
3. For each undefined word:
   - Search the Charges folder (use Grep tool) for occurrences of that word
   - Analyze the context from search results
   - Generate a concise definition (1-3 sentences) based on the context found
   - Update Dictionary.md with the definition, replacing "*[Definition needed]*"
4. IMPORTANT: Do NOT modify existing definitions - only replace "*[Definition needed]*" entries
5. Provide a summary of how many definitions were added

# Dictionary.md Format

The file should follow this structure:

```markdown
# Onboarding Dictionary

Words and terms encountered during SmarterCharges onboarding.

### <Word or Term>
<Definition text>

### <Another Word>
<Definition text>
```

# Important Constraints

- Never modify existing definitions (anything other than "*[Definition needed]*")
- Keep definitions concise (1-3 sentences)
- Include relevant context from the Charges folder
- If no good context is found, keep "*[Definition needed]*" and note it to the user
