# SCH

> Back to [SKILL.md](../SKILL.md)

## Domain Overview

SCH is the schematic document type in the EasyEDA format, associated with the PCB page. An SCH document holds schematic metadata (name, source, owning board, ordering) and has the same design-rule structure as the PCB page. It supports differential-pair definitions and net-class configuration for managing high-speed differential signals and net classification rules.
## Primitive Index

| Type | Summary | Primitive | Definition |
|------|------|------|------|
| [TMSchematic](../primitives/SCH/meta.md) | Schematic META type | META | [Details](../primitives/SCH/meta.md) |
| [TRuleTemplate](../primitives/SCH/rule_template.md) | Design rule template | RULE_TEMPLATE | [Details](../primitives/SCH/rule_template.md) |
| [TRuleWire](../primitives/SCH/rule.md) | Design rule | RULE | [Details](../primitives/SCH/rule.md) |
| [TRuleSelectorWire](../primitives/SCH/rule_selector.md) | Rule selector | RULE_SELECTOR | [Details](../primitives/SCH/rule_selector.md) |
| [TDifferentialPairWire](../primitives/SCH/differential_pair.md) | Differential pair | DIFFERENTIAL_PAIR | [Details](../primitives/SCH/differential_pair.md) |
| [TNetClassWire](../primitives/SCH/net_class.md) | Net class (**wire format**) | NET_CLASS | [Details](../primitives/SCH/net_class.md) |
| [TEQLenNetGrpWire](../primitives/SCH/eql_net_grp.md) | Equal-length net group (**wire format**) | EQL_NET_GRP | [Details](../primitives/SCH/eql_net_grp.md) |

## Related Resources

- [Back to SKILL.md](../SKILL.md)
- [All primitives](../primitives/)
- [All examples](../examples/)

