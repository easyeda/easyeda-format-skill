# TInstanceDocUuid

> Back to [REFERENCE Type Index](../../documents/REFERENCE.md)

## Definition

Document uuid — **instance attribute document**

⚠️ **This type is not a format primitive** (this file only describes how ids are written); it
**occupies no data line**, and **no field uses it as a type**.

Contains `_$` and `~` as **two levels of separators**. It is in fact **a path from the top
schematic down to the target instance page**: each level descended appends `_$<Sheet uuid>`,
and if that level is a block symbol, `~<block symbol uuid>` follows.

## What each segment is and where it comes from

| Position | What it is | Where the value comes from |
| ---- | ------ | -------- |
| **Segment 1** | the hierarchy's **top schematic** | the [TDocUuid](./t-doc-uuid.md) of the root SCH document |
| **each `_$X~Y` pair in the middle** | the **Sheet** passed through + its **block symbol** | `X` = uuid of that level's schematic page document; `Y` = id of that block symbol **primitive** |
| **the final `_$X`** | the **Sheet containing the target instance page** — **stops at the Sheet**, no trailing `~` | same as above, the uuid of that level's schematic page document |

Real sample: `"3c810a1544706db5_$30968987fbc1647d~ie0_$bbbca101b360e299"`
⇒ top schematic `3c810a15…` → block symbol `ie0` inside Sheet `30968987…` → lands on Sheet `bbbca101…`.

## Two pitfalls

- The difference from a **host-embedded document** uuid is `_$`: one with **only a single `_`**
is a host-embedded document;
- The UI's "instance page tabId" **may be suffixed with `@<project uuid>`** after this string (a
template page tabId is `<sheetUuid>@<project uuid>`). **The real sample's document head uuid
has no such suffix** — when parsing, go by `_$` / `~`; **do not assume `@` is always present,
nor that it is always absent** (that suffix carries the **project uuid**, unrelated to the
`_$` / `~` segmentation of the instance path).

## JSON Schema

→ [View JSON Schema](../../schemas/t-instance-doc-uuid.json)

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/REFERENCE/t-instance-doc-uuid.md)

