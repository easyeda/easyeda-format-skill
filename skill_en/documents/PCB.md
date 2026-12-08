# PCB

> Back to [SKILL.md](../SKILL.md)

## Domain Overview

The PCB page is the document type used for PCB layout design in the EasyEDA format. The PCB page and the footprint page share the same primitives. A PCB page holds a complex layer system (signal, internal-plane, mechanical, document layers, etc.) and supports PCB-specific primitives such as pads, vias, copper, solder mask and silkscreen. Layer configuration includes layer type, display color and opacity, and supports multilayer boards (up to 32 inner layers, 30 custom layers and 31 base layers).
## Primitive Index

| Type | Summary | Primitive | Definition |
|------|------|------|------|
| [TMPcb](../primitives/PCB/meta.md) | PCB META type | META | [Details](../primitives/PCB/meta.md) |
| [TCanvas](../primitives/PCB/canvas.md) | Canvas config | CANVAS | [Details](../primitives/PCB/canvas.md) |
| [TPcbBoard](../primitives/PCB/board.md) | Board (board outline) | BOARD | [Details](../primitives/PCB/board.md) |
| [TLayerWire](../primitives/PCB/layer.md) | Layer config | LAYER | [Details](../primitives/PCB/layer.md) |
| [TLayerPhys](../primitives/PCB/layer_phys.md) | Layer physical properties config | LAYER_PHYS | [Details](../primitives/PCB/layer_phys.md) |
| [TActiveLayer](../primitives/PCB/active_layer.md) | Config for the current active layer | ACTIVE_LAYER | [Details](../primitives/PCB/active_layer.md) |
| [TPartition](../primitives/PCB/partition.md) | Partition | PARTITION | [Details](../primitives/PCB/partition.md) |
| [TNet](../primitives/PCB/net.md) | Config net info | NET | [Details](../primitives/PCB/net.md) |
| [TPrimitive](../primitives/PCB/primitive.md) | Primitive config | PRIMITIVE | [Details](../primitives/PCB/primitive.md) |
| [TPcbGroup](../primitives/PCB/group.md) | Group config | GROUP | [Details](../primitives/PCB/group.md) |
| [TSilkOpts](../primitives/PCB/silk_opts.md) | Silkscreen config | SILK_OPTS | [Details](../primitives/PCB/silk_opts.md) |
| [TPreference](../primitives/PCB/preference.md) | Preference | PREFERENCE | [Details](../primitives/PCB/preference.md) |
| [TPcbVia](../primitives/PCB/via.md) | Via | VIA | [Details](../primitives/PCB/via.md) |
| [TPcbPad](../primitives/PCB/pad.md) | Pad | PAD | [Details](../primitives/PCB/pad.md) |
| [TPcbLine](../primitives/PCB/line.md) | Line | LINE | [Details](../primitives/PCB/line.md) |
| [TPcbArc](../primitives/PCB/arc.md) | Arc line | ARC | [Details](../primitives/PCB/arc.md) |
| [TPcbObj](../primitives/PCB/obj.md) | PCB binary embedded object | OBJ | [Details](../primitives/PCB/obj.md) |
| [TEQLenGrp](../primitives/PCB/eqlen_grp.md) | Equal-length group | EQLEN_GRP | [Details](../primitives/PCB/eqlen_grp.md) |
| [TPcbPoly](../primitives/PCB/poly.md) | Polyline | POLY | [Details](../primitives/PCB/poly.md) |
| [TPcbFill](../primitives/PCB/fill.md) | Fill | FILL | [Details](../primitives/PCB/fill.md) |
| [TLayerFill](../primitives/PCB/layer_fill.md) | Layer fill | LAYER_FILL | [Details](../primitives/PCB/layer_fill.md) |
| [TPcbRegion](../primitives/PCB/region.md) | Region | REGION | [Details](../primitives/PCB/region.md) |
| [TPcbPour](../primitives/PCB/pour.md) | Pour outline | POUR | [Details](../primitives/PCB/pour.md) |
| [TPcbPoured](../primitives/PCB/poured.md) | Pour result | POURED | [Details](../primitives/PCB/poured.md) |
| [TPcbImage](../primitives/PCB/image.md) | Image | IMAGE | [Details](../primitives/PCB/image.md) |
| [TPcbTeardrop](../primitives/PCB/teardrop.md) | Teardrop | TEARDROP | [Details](../primitives/PCB/teardrop.md) |
| [TPcbFpcFill](../primitives/PCB/fpc_fill.md) | Flexible-process stiffener | FPC_FILL | [Details](../primitives/PCB/fpc_fill.md) |
| [TPcbShell](../primitives/PCB/shell.md) | Shell | SHELL | [Details](../primitives/PCB/shell.md) |
| [TPcbCrease](../primitives/PCB/crease.md) | Side baseline (crease) | CREASE | [Details](../primitives/PCB/crease.md) |
| [TPcbShellCut](../primitives/PCB/shellcut.md) | Shell cut region (deprecated) | SHELLCUT | [Details](../primitives/PCB/shellcut.md) |
| [TPcbShellEntity](../primitives/PCB/shell_entity.md) | Shell entity region | SHELL_ENTITY | [Details](../primitives/PCB/shell_entity.md) |
| [TPcbBoss](../primitives/PCB/boss.md) | Screw boss | BOSS | [Details](../primitives/PCB/boss.md) |
| [TPcbString](../primitives/PCB/string.md) | PCB text | STRING | [Details](../primitives/PCB/string.md) |
| [TPcbDimension](../primitives/PCB/dimension.md) | PCB dimension toolset | DIMENSION | [Details](../primitives/PCB/dimension.md) |
| [TPanelizeStamp](../primitives/PCB/panelize_stamp.md) | Stamp-hole parameters | PANELIZE_STAMP | [Details](../primitives/PCB/panelize_stamp.md) |
| [TPanelizeSide](../primitives/PCB/panelize_side.md) | Process rail parameters | PANELIZE_SIDE | [Details](../primitives/PCB/panelize_side.md) |
| [TPanelize](../primitives/PCB/panelize.md) | Panelization | PANELIZE | [Details](../primitives/PCB/panelize.md) |
| [TMPcbComponent](../primitives/PCB/component.md) | Device instance (the **line format** of the COMPONENT primitive) | COMPONENT | [Details](../primitives/PCB/component.md) |
| [TFootprintNetWire](../primitives/PCB/footprint_net.md) | Footprint primitive net mapping, with component + primitive as the unique key | FOOTPRINT_NET | [Details](../primitives/PCB/footprint_net.md) |
| [TPadNetWire](../primitives/PCB/pad_net.md) | Pad instance net mapping | PAD_NET | [Details](../primitives/PCB/pad_net.md) |
| [TPcbAttr](../primitives/PCB/attr.md) | PCB attribute | ATTR | [Details](../primitives/PCB/attr.md) |
| [TPcbXNets](../primitives/PCB/x_net.md) | xNet within a group | X_NET | [Details](../primitives/PCB/x_net.md) |
| [TPcbXNetsGroup](../primitives/PCB/x_net_group.md) | xNet group | X_NET_GROUP | [Details](../primitives/PCB/x_net_group.md) |
| [TD3Attribute](../primitives/PCB/d3_attribute.md) | 3D right-side panel attributes | D3_ATTRIBUTE | [Details](../primitives/PCB/d3_attribute.md) |
| [TRuleTemplate](../primitives/PCB/rule_template.md) | Design rule template | RULE_TEMPLATE | [Details](../primitives/PCB/rule_template.md) |
| [TRuleWire](../primitives/PCB/rule.md) | Design rule | RULE | [Details](../primitives/PCB/rule.md) |
| [TRuleSelectorWire](../primitives/PCB/rule_selector.md) | Rule selector | RULE_SELECTOR | [Details](../primitives/PCB/rule_selector.md) |

## Related Resources

- [Back to SKILL.md](../SKILL.md)
- [All primitives](../primitives/)
- [All examples](../examples/)

