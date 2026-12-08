# TRuleTemplate

> Back to [PCB Primitive Index](../../documents/PCB.md)

## Definition

Design rule template

**The id is the fixed singleton name `RULE_TEMPLATE`** (a **fixed singleton id**, see [TSingletonElementId](../REFERENCE/t-singleton-element-id.md);
unlike the array-string ids of `RULE` / `RULE_SELECTOR`, which are **keyed ids**, see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md));
the template name lives in the payload (`name`).

## How it relates to other design rules

Logically there are **three possible interpretations** of a "rule template"; the implementer must pick one, and **this format uses the third**:
1. The template is the **base version** of other design rules, and other rules override it;
2. The template is **mutually exclusive** with other design rules -- when a template exists, the other rules are merely staged and take no effect;
3. **The template is only a marker of which template this came from, and does not affect the validity of other actual rules** (current choice).

That is: when reading `RULE_TEMPLATE`, **do not infer actual rule content or override relationships from it** --
it is only a naming record; actual validity always comes from the data of `RULE` / `RULE_SELECTOR`.

WARNING: **there is one exception**: the template name is used as a **one-time migration switch for legacy files** --
when `SafeSpacingDecode` reads the "8-row" safe spacing table and the template name matches a built-in
JLCPCB system template set, it force-rewrites two spacing values in the table to `11.811`.
So "completely does not affect rule content" is not strictly true; this exception **only applies to legacy spacing tables**.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| name | `string` | ✓ | - | Template name |

## JSON Schema

→ [View JSON Schema](../../schemas/t-rule-template.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `name`: required field |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/PCB/t-rule-template.md)

