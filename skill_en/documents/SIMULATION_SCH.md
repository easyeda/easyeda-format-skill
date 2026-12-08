# SIMULATION_SCH

> Back to [SKILL.md](../SKILL.md)

## Domain Overview

The **simulation schematic** (SIM_SCH) is the **schematic** document that a simulation analysis belongs to. It is the same family as the schematic page — it shares the same primitives and coordinate system (see SCH_PAGE) and therefore the **same compiler**. It hosts one or more **simulation pages** (SIMULATION), and the relationship is **reversed**: the simulation page META states which simulation schematic it belongs to; this document itself records no host.
## Primitive Index

| Type | Summary | Primitive | Definition |
|------|------|------|------|
| [TMSimSchematic](../primitives/SIMULATION_SCH/meta.md) | Simulation schematic META type | META | [Details](../primitives/SIMULATION_SCH/meta.md) |
| [TDifferentialPairWire](../primitives/SIMULATION_SCH/differential_pair.md) | Differential pair | DIFFERENTIAL_PAIR | [Details](../primitives/SIMULATION_SCH/differential_pair.md) |
| [TNetClassWire](../primitives/SIMULATION_SCH/net_class.md) | Net class (**wire format**) | NET_CLASS | [Details](../primitives/SIMULATION_SCH/net_class.md) |
| [TEQLenNetGrpWire](../primitives/SIMULATION_SCH/eql_net_grp.md) | Equal-length net group (**wire format**) | EQL_NET_GRP | [Details](../primitives/SIMULATION_SCH/eql_net_grp.md) |

## Related Resources

- [Back to SKILL.md](../SKILL.md)
- [All primitives](../primitives/)
- [All examples](../examples/)

