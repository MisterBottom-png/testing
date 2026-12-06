# Provider checks

Build checks on 6 December 2026 used the official model pages, provider documentation, the public catalogue and the modality-specific catalogues.

| Service               | Publicly verified contract                                                                                                                                         | Default rate observed                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| Gemini 2.5 Flash Lite | Chat completions, JSON response format, output limit and structured output support                                                                                 | $0.10/M input tokens and $0.40/M output tokens |
| Jev 1.14              | `POST /api/alpha/decisions`, a state object and a named choice question with instructions and criteria. The named answer has choice, confidence and probabilities. | $0.042/M input tokens and $0 output            |
| Eleven v4 Turbo       | `POST /api/v1/audio/speech`, model, input, supported voice, language option and MP3 response format. The speech catalogue returned 21 voice IDs.                   | $0.00004 per input character                   |

Sources include [Gemini](https://openrouter.ai/google/gemini-2.5-flash-lite), [Jev](https://openrouter.ai/typesafe/jev-1.14), the [typed choice example](https://openrouter.ai/blog/insights/what-is-jev/), [Eleven v4 Turbo](https://openrouter.ai/elevenlabs/eleven-v4-turbo), the [speech announcement and format details](https://openrouter.ai/blog/announcements/elevenlabs-on-openrouter/), the [speech collection](https://openrouter.ai/collections/text-to-speech-models) and [language documentation](https://elevenlabs.io/docs/help-center/other/what-languages-do-you-support).

Runtime discovery uses the official [text catalogue](https://openrouter.ai/api/v1/models?output_modalities=text), [decision catalogue](https://openrouter.ai/api/v1/models?output_modalities=decisions) and [speech catalogue](https://openrouter.ai/api/v1/models?output_modalities=speech). The ordinary models index alone did not list all three. Speech discovery returned george, sarah, adam, alice, bella, bill, brian, callum, charlie, chris, daniel, eric, harry, jessica, laura, liam, lily, matilda, river, roger and will.

The reservation uses UTF-8 bytes as a conservative upper bound for text length, including non-Latin input. Confirm final billed units, any account-specific fees, language pronunciation, voice suitability and recording distribution rights with the actual payer and provider. No production rights approval, paid requests, recorded clips or actual billing observations were supplied by this build. Audio from the game’s ambience and instruments is locally synthesized.

## Request contracts in this build

- Small talk (`/api/dialogue`, `intent: "smalltalk"`): `lang`, `kind` (answer, deflect, refuse, ask), `topic`, `style`, up to six `facts` (`id`, `text`), up to 40 allowed `names` and the typed line. The model must return JSON `{"line", "facts"}`. Validation in `src/live.ts` runs on the gateway and again in the browser.
- Decisions (`/api/decision`): `point` from the fixed table in `src/decisions.ts`, two or more legal `reactions`, and `bands`. Only the choice is returned to the browser. Confidence and probabilities stay in the private ledger row.
- Both are covered by fixture tests (`tests/live.test.mjs`, `tests/decisions.test.mjs`) for valid, malformed, slow, unavailable and over-budget replies. No paid request was made.
