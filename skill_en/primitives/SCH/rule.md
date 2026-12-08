# TRuleWire

> Back to [SCH Primitive Index](../../documents/SCH.md)

## Definition

Design rule

[Outer data id construction] The id is a **keyed id** -- on disk it is the array string `["RULE", rule type, rule name]`
(see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)), assembled from this type's
`ruleType` and `ruleName` **two fields** in that order.
WARNING: **these two fields are removed from the payload when written to disk** (they exist only in the id) and restored from the id when read --
so **you will not see them in the payload; do not mistake that for an omission**.

This type pairs with [TRuleSelectorWire](./rule_selector.md): rule content is in this type's `ruleContext`, and which objects the rule applies to
is decided by [TRuleSelectorWire](./rule_selector.md)'s `ruleSelect`; `TRuleSelector.ruleKeyValue` then points to this type's `ruleName` by rule type.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| ruleState | [ERuleStatus](../REFERENCE/e-rule-status.md) | ✓ | - | Allowed values: NORMAL (Normal rule), DEFAULT (Default rule) |
| ruleContext | TRuleContext[[ERuleType](../REFERENCE/e-rule-type.md)] | ✓ | - | Rule content: decided by EDA itself |

## JSON Schema

→ [View JSON Schema](../../schemas/t-rule-wire.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `ruleState`: required field |
| required | ERROR | `ruleContext`: required field |
| enum | ERROR | `ruleState`: allowed values: NORMAL, DEFAULT |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SCH/t-rule-wire.md)

