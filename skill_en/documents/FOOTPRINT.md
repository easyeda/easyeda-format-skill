# FOOTPRINT

> Back to [SKILL.md](../SKILL.md)

## Domain Overview

The footprint page is the document type used to define a component PCB footprint in the EasyEDA format. It shares the same primitives as the PCB page. A footprint page holds footprint metadata such as name, description and category, plus primitive definitions such as pads, silkscreen, solder mask and copper. Once created, a footprint is referenced by components in PCB designs and supports complex cases such as multiple pins and irregular shapes.
## Primitive Index

| Type | Summary | Primitive | Definition |
|------|------|------|------|
| [TMFootprint](../primitives/FOOTPRINT/meta.md) | Footprint META type | META | [Details](../primitives/FOOTPRINT/meta.md) |
| [TCanvas](../primitives/FOOTPRINT/canvas.md) | Canvas config | CANVAS | [Details](../primitives/FOOTPRINT/canvas.md) |
| [TPcbBoard](../primitives/FOOTPRINT/board.md) | Board (board outline) | BOARD | [Details](../primitives/FOOTPRINT/board.md) |
| [TLayerWire](../primitives/FOOTPRINT/layer.md) | Layer config | LAYER | [Details](../primitives/FOOTPRINT/layer.md) |
| [TLayerPhys](../primitives/FOOTPRINT/layer_phys.md) | Layer physical properties config | LAYER_PHYS | [Details](../primitives/FOOTPRINT/layer_phys.md) |
| [TActiveLayer](../primitives/FOOTPRINT/active_layer.md) | Config for the current active layer | ACTIVE_LAYER | [Details](../primitives/FOOTPRINT/active_layer.md) |
| [TPartition](../primitives/FOOTPRINT/partition.md) | Partition | PARTITION | [Details](../primitives/FOOTPRINT/partition.md) |
| [TNet](../primitives/FOOTPRINT/net.md) | Config net info | NET | [Details](../primitives/FOOTPRINT/net.md) |
| [TPrimitive](../primitives/FOOTPRINT/primitive.md) | Primitive config | PRIMITIVE | [Details](../primitives/FOOTPRINT/primitive.md) |
| [TPcbGroup](../primitives/FOOTPRINT/group.md) | Group config | GROUP | [Details](../primitives/FOOTPRINT/group.md) |
| [TSilkOpts](../primitives/FOOTPRINT/silk_opts.md) | Silkscreen config | SILK_OPTS | [Details](../primitives/FOOTPRINT/silk_opts.md) |
| [TPreference](../primitives/FOOTPRINT/preference.md) | Preference | PREFERENCE | [Details](../primitives/FOOTPRINT/preference.md) |
| [TPcbVia](../primitives/FOOTPRINT/via.md) | Via | VIA | [Details](../primitives/FOOTPRINT/via.md) |
| [TPcbPad](../primitives/FOOTPRINT/pad.md) | Pad | PAD | [Details](../primitives/FOOTPRINT/pad.md) |
| [TPcbLine](../primitives/FOOTPRINT/line.md) | Line | LINE | [Details](../primitives/FOOTPRINT/line.md) |
| [TPcbArc](../primitives/FOOTPRINT/arc.md) | Arc line | ARC | [Details](../primitives/FOOTPRINT/arc.md) |
| [TPcbObj](../primitives/FOOTPRINT/obj.md) | PCB binary embedded object | OBJ | [Details](../primitives/FOOTPRINT/obj.md) |
| [TEQLenGrp](../primitives/FOOTPRINT/eqlen_grp.md) | Equal-length group | EQLEN_GRP | [Details](../primitives/FOOTPRINT/eqlen_grp.md) |
| [TPcbPoly](../primitives/FOOTPRINT/poly.md) | Polyline | POLY | [Details](../primitives/FOOTPRINT/poly.md) |
| [TPcbFill](../primitives/FOOTPRINT/fill.md) | Fill | FILL | [Details](../primitives/FOOTPRINT/fill.md) |
| [TLayerFill](../primitives/FOOTPRINT/layer_fill.md) | Layer fill | LAYER_FILL | [Details](../primitives/FOOTPRINT/layer_fill.md) |
| [TPcbRegion](../primitives/FOOTPRINT/region.md) | Region | REGION | [Details](../primitives/FOOTPRINT/region.md) |
| [TPcbPour](../primitives/FOOTPRINT/pour.md) | Pour outline | POUR | [Details](../primitives/FOOTPRINT/pour.md) |
| [TPcbPoured](../primitives/FOOTPRINT/poured.md) | Pour result | POURED | [Details](../primitives/FOOTPRINT/poured.md) |
| [TPcbImage](../primitives/FOOTPRINT/image.md) | Image | IMAGE | [Details](../primitives/FOOTPRINT/image.md) |
| [TPcbTeardrop](../primitives/FOOTPRINT/teardrop.md) | Teardrop | TEARDROP | [Details](../primitives/FOOTPRINT/teardrop.md) |
| [TPcbFpcFill](../primitives/FOOTPRINT/fpc_fill.md) | Flexible-process stiffener | FPC_FILL | [Details](../primitives/FOOTPRINT/fpc_fill.md) |
| [TPcbShell](../primitives/FOOTPRINT/shell.md) | Shell | SHELL | [Details](../primitives/FOOTPRINT/shell.md) |
| [TPcbCrease](../primitives/FOOTPRINT/crease.md) | Side baseline (crease) | CREASE | [Details](../primitives/FOOTPRINT/crease.md) |
| [TPcbShellCut](../primitives/FOOTPRINT/shellcut.md) | Shell cut region (deprecated) | SHELLCUT | [Details](../primitives/FOOTPRINT/shellcut.md) |
| [TPcbShellEntity](../primitives/FOOTPRINT/shell_entity.md) | Shell entity region | SHELL_ENTITY | [Details](../primitives/FOOTPRINT/shell_entity.md) |
| [TPcbBoss](../primitives/FOOTPRINT/boss.md) | Screw boss | BOSS | [Details](../primitives/FOOTPRINT/boss.md) |
| [TPcbString](../primitives/FOOTPRINT/string.md) | PCB text | STRING | [Details](../primitives/FOOTPRINT/string.md) |
| [TPcbDimension](../primitives/FOOTPRINT/dimension.md) | PCB dimension toolset | DIMENSION | [Details](../primitives/FOOTPRINT/dimension.md) |
| [TPanelizeStamp](../primitives/FOOTPRINT/panelize_stamp.md) | Stamp-hole parameters | PANELIZE_STAMP | [Details](../primitives/FOOTPRINT/panelize_stamp.md) |
| [TPanelizeSide](../primitives/FOOTPRINT/panelize_side.md) | Process rail parameters | PANELIZE_SIDE | [Details](../primitives/FOOTPRINT/panelize_side.md) |
| [TPanelize](../primitives/FOOTPRINT/panelize.md) | Panelization | PANELIZE | [Details](../primitives/FOOTPRINT/panelize.md) |
| [TMPcbComponent](../primitives/FOOTPRINT/component.md) | Device instance (the **line format** of the COMPONENT primitive) | COMPONENT | [Details](../primitives/FOOTPRINT/component.md) |
| [TFootprintNetWire](../primitives/FOOTPRINT/footprint_net.md) | Footprint primitive net mapping, with component + primitive as the unique key | FOOTPRINT_NET | [Details](../primitives/FOOTPRINT/footprint_net.md) |
| [TPadNetWire](../primitives/FOOTPRINT/pad_net.md) | Pad instance net mapping | PAD_NET | [Details](../primitives/FOOTPRINT/pad_net.md) |
| [TPcbAttr](../primitives/FOOTPRINT/attr.md) | PCB attribute | ATTR | [Details](../primitives/FOOTPRINT/attr.md) |
| [TPcbXNets](../primitives/FOOTPRINT/x_net.md) | xNet within a group | X_NET | [Details](../primitives/FOOTPRINT/x_net.md) |
| [TPcbXNetsGroup](../primitives/FOOTPRINT/x_net_group.md) | xNet group | X_NET_GROUP | [Details](../primitives/FOOTPRINT/x_net_group.md) |
| [TD3Attribute](../primitives/FOOTPRINT/d3_attribute.md) | 3D right-side panel attributes | D3_ATTRIBUTE | [Details](../primitives/FOOTPRINT/d3_attribute.md) |

## Related Resources

- [Back to SKILL.md](../SKILL.md)
- [All primitives](../primitives/)
- [All examples](../examples/)

