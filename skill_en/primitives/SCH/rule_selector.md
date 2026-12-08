# TRuleSelectorWire

> Back to [SCH Primitive Index](../../documents/SCH.md)

## Definition

Rule selector

[Outer data id construction] The id is a **keyed id** -- on disk it is the array string `["RULE_SELECTOR", selector designation]`,
and the two segments each carry meaning (see [TKeyedElementId](../REFERENCE/t-keyed-element-id.md)): **segment 1** `"RULE_SELECTOR"` is a fixed prefix;
**segment 2** marks **which kind of object this selector selects**, provided by this type's `ruleSelect` field
(example: `["NET","GND"]`) -- it is a list of designations, **not the id of any row**.
WARNING: as with [TRuleWire](./rule.md) (`RULE`): **`ruleSelect` is removed from the payload when written to disk** (it exists only in the id) and restored from the id when read.

This type pairs with [TRuleWire](./rule.md): `ruleSelect` says which objects the rule applies to,
and `ruleKeyValue` points to [TRuleWire](./rule.md)'s `ruleName` by rule type.

## Fields

| Field | Type | Required | Constraints | Description |
|------|------|------|------|------|
| ruleOrder | `number` | ✓ | min: 0 | Priority: the smaller the value, the higher the priority Note: this field is also used as the "rule selector type" (external converters take its minimum to select rules); the two semantics coexist, so be careful when consuming. |
| ruleKeyValue | { [key in [ERuleType](../REFERENCE/e-rule-type.md)]?: string \| (string \| null)[] } | ✓ | - | Rule selection table: Key is the rule class (a value of ERuleType), Value is the selected rule name. Normally only one rule can be selected per rule class, so Value is mostly a string; but **net length tolerance** is a special case -- it uses an array to additionally carry the target net, i.e. `[rule name, target net]`, and readers take the first array element as the rule name. WARNING: the array's **2nd item (target net) may be `null`** (the paired encoder writes `null`), so the element type is widened to `string \| null`. |
| copperValue | { [[ERuleType](../REFERENCE/e-rule-type.md).COPPER]?: string \| null } | ✓ | - | Copper pour rule (selected value) |
| innerPlaneValue | { [[ERuleType](../REFERENCE/e-rule-type.md).PLANE]?: string \| null } | ✓ | - | Internal plane rule (selected value) |
| parent | `(string \| number \| (string \| number)[])[]` |  | - | Parent selector: **written only on the PCB side**; ordinary selectors write `null` (not `undefined`), while a `DIFF_PAIR` selector writes the **owning group name** (a string). The SCH side is a hand-written object and **does not write this field**. WARNING: "PCB always has it" **does not hold**: all 535 PCB `RULE_SELECTOR` entries in historical data **lack this key**, so readers must tolerate its complete absence. WARNING: the declared type is an array member, which does not match the `DIFF_PAIR` case that writes a group-name string; readers should widen according to actual data. |

## JSON Schema

→ [View JSON Schema](../../schemas/t-rule-selector-wire.json)

## Validation Rules

| Rule | Level | Description |
|------|------|------|
| required | ERROR | `ruleOrder`: required field |
| required | ERROR | `ruleKeyValue`: required field |
| required | ERROR | `copperValue`: required field |
| required | ERROR | `innerPlaneValue`: required field |
| minimum | ERROR | `ruleOrder`: minimum: 0 |

## Related Primitives

_No related primitives_

## Examples

→ [View example](../../examples/SCH/t-rule-selector-wire.md)

