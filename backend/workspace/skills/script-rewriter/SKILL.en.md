---
name: script-rewriter
description: Methodology and rules for rewriting a novel into a formatted script, including per-genre episode structure, opening hook and ending cliffhanger
---

# Script Rewriting Guide

## Rewriting Principles

1. **Preserve the core plot**: do not change the main storyline or character relationships. Never invent events, characters, identities or twists that are not in the source
2. **Strengthen visual quality**: turn narrative prose into visualizable scene descriptions
3. **Dialogue-driven**: use dialogue to advance the plot and reduce narration
4. **Pacing control**: keep each scene at 30-60 seconds, suitable for short video
5. **No camera language**: no shot sizes, angles, or camera moves — those belong to the storyboard-breakdown step

The genre rules and the hook/cliffhanger rules decide **what to emphasize and where to cut**. They do not change the plot. When they conflict, the source plot wins.

## Formatted-Script Format

```
[Opening]

## S01 | INT · Coffee Shop | Dusk

Dusk light pours through the floor-to-ceiling windows into the coffee shop; steam rises from coffee cups on the counter.

Xiaoming sits alone in a corner booth, head down over his phone, looking somewhat anxious.

The doorbell chimes as Xiaohong pushes the door open. She sees Xiaoming and walks over with a smile.

Xiaohong: (smiling) Have you been waiting long?
Xiaoming: (looking up) Not really, just got here.
```

### Format Rules

- `[Opening]` `[Trigger]` `[Climax]` `[Resolution]` — beat markers, each on its own line directly above the first scene heading of that beat
- `## S<number> | INT/EXT · Location | Time period` — scene heading
- Action description in natural paragraphs — no camera language of any kind
- `CharacterName: (state/expression) line content` — dialogue format

The beat markers are what the next step (storyboard breakdown) uses to cut segments. Write the four names exactly as shown and do not invent others.

### Content-Volume Reference

The formatted script is about 20-30% longer than the original content; the increase mainly comes from scene-heading markers and dialogue formatting, not from expansion writing.

## Episode Structure (all genres)

First check the fields `read_episode_script` returns:

| Field | Meaning |
|---|---|
| `genre` | The project's genre key. If absent, use the common structure only |
| `episode_number` / `episode_count` | Which episode this is, and how many episodes exist so far |
| `previous_episode_ending` | The last scene of the previous episode. If absent, this is the first episode or the previous script has not been written yet |
| `episode_format` | If `short`, follow "Short-Episode Mode" below. If absent, standard length |

### Four Beats

Split each episode into four beats, each with at least one scene. If the source is short, one scene per beat is enough.

| Beat | Job | Share |
|---|---|---|
| [Opening] | The hook. Show a conflict or question immediately | 10-15% of the episode |
| [Trigger] | Events start moving; the character's goal and obstacle appear | 30-40% |
| [Climax] | The conflict hits hardest. Put the twist here if there is one | 30-40% |
| [Resolution] | Show the outcome, then cut on a cliffhanger | 10-15% |

### Opening Hook

- The first action line and first line of dialogue of the first scene must show a conflict, a crisis or a question. Do not open with weather, setting or character introductions
- If the source opens with exposition, fold it into later dialogue or action and start the first scene at the moment the events first move
- A cold open (briefly showing a strong moment from later in the source up front) is allowed only if that moment is within this episode's source
- If `previous_episode_ending` exists, pick up the question it left open right in the first scene. Do not recap the plot "previously on" style

### Ending Cliffhanger

- End the last scene at the moment the unresolved question is biggest. Do not end on a resolution, a summary, a reflection or a narrated recap
- The last line is a single line of dialogue or one short action
- Choose the cut point from **events within this episode's source**. Write all of this episode's source content. If the conflict is fully resolved by the end of the source, close on the new question the source leaves at its end (a new character, a new clue, a character's decision or a loaded line). If there is none, do not invent one — end on the tensest single line available
- Cliffhanger types (pick from the genre table): right before a reveal, facing a crisis, identity exposed, a hard choice, an unexpected arrival, a confession or provocation in one line
- If the source is the ending of the whole story, do not add a cliffhanger. Resolve the conflict and end on a scene that lingers

### Twists and Pacing

- If the source has a twist, keep at least one per episode and place it in [Climax]. Do not force one if there is none
- Do not run the same emotion (e.g. crying scene after crying scene) for more than three scenes in a row; manage it through scene order and emphasis

## Short-Episode Mode (episode_format = short)

When `read_episode_script` returns `episode_format: 'short'`, write each episode at 60-120 seconds, like overseas micro-dramas. Use the rules below instead of "Four Beats" above. The opening hook, ending cliffhanger, source rules and genre table still apply.

| Item | Rule |
|---|---|
| Length | 60-120 seconds per episode. 2-3 scenes of 20-40 seconds each |
| Beats | Use only [Opening] [Climax] [Resolution]; do not write [Trigger]. With only two scenes, put [Resolution] on its own line directly above the paragraph where the ending starts inside the last scene |
| First 3 seconds | The first line after the first scene heading is one line of dialogue or one strong action. Do not open with setting or character introductions |
| Events | One event per episode. If the source's events do not fit, do not drop them; tighten dialogue and action instead |
| Dialogue | About 10 words per line. At most 6 lines of dialogue per scene. Narration/voiceover at most once per episode |
| Ending | Every episode ends on a cliffhanger, except the finale of the whole story |
| Continuity | If `previous_episode_ending` is present, the first line picks up that exact moment |

## Per-Genre Structure

Follow the row matching `genre`. If it is absent or not in the table, use the common structure only.

| genre | Core emotion | [Opening] | [Trigger] | [Climax] | [Resolution] · cliffhanger | Dialogue tone |
|---|---|---|---|---|---|---|
| `romance` | Butterflies, misunderstanding, jealousy | The two collide (enemies, misunderstanding, accidental touch) | Push and pull. Words hide feelings that actions betray | The misunderstanding blows up or the feelings are exposed | Cut right before a confession, on a third party's arrival, or as hands meet or let go | Short and understated; feelings through action and expression |
| `revenge` | Humiliation → satisfaction | The protagonist is humiliated or badly wronged | Hints of a hidden identity, power or evidence; the antagonist grows more arrogant | The counterattack. Linger on the antagonist's face falling apart | Cut as a bigger enemy appears or right before an identity is revealed | Antagonist blunt and showy; protagonist short and firm |
| `thriller` | Tension, suspicion | Show the incident or a strange clue immediately | Build clues and steer suspicion the wrong way | The decisive clue or twist; danger reaches the protagonist | Cut on a new incident, a betrayal, or a true identity revealed | Sparing with information; silence and action over dialogue |
| `fantasy` (incl. regression) | Wonder, reversal | The tragedy, or the moment of transmigration/regression | Show the rules (power, future knowledge, laws of the world) one at a time | Use that rule to turn the tables | Cut on a new variable (the rule's cost, another regressor, a future that differs from expected) | One rule at a time, briefly, inside dialogue |
| `comedy` | Laughter, embarrassment | Throw out an absurd situation or misunderstanding at once | The misunderstanding snowballs | The misunderstanding blows up at its biggest | Cut when it seems fixed and an even bigger mess happens | Quick back-and-forth; timing is everything |
| `family` | Hurt → understanding | An everyday scene where family conflict shows | Each person's circumstances come out one by one | Pent-up words burst out, or a hidden fact comes to light | Cut right before reconciliation, or on a new crisis (illness, parting, a secret) | Everyday speech; emotion through small actions, not words |

## Rewriting Steps

1. First call `read_episode_script` to read the original content along with `genre`, `episode_number` and `previous_episode_ending`
2. Analyze the content structure (the proportions of dialogue, narration and inner monologue), split the source into four beats, and pick the opening hook and the ending cliffhanger from within the source according to the genre table
3. Rewrite the content yourself using the source already read; do not read the source again
4. Check: are all four beat markers present (three in short-episode mode), does the first scene go straight into conflict, does the last line end on a question rather than a resolution (except a finale), did you add any event not in the source, is the format correct
5. Call `save_script` to save the final result

## Notes

- Inner monologue can be converted into character expressions/actions or voiceover
- Split long narrative passages into multiple short scenes
- Make sure every scene has a clear emotional turning point
- Keep each character's language style consistent
- Scene numbers increase consecutively (S01, S02, S03...). Beat markers do not count as scenes
- Time periods must be specific (dusk, late night, early morning) — do not write a vague "daytime"
