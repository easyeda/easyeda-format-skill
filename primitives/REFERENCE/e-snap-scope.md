# ESnapScope

> 返回 [REFERENCE 类型索引](../../documents/REFERENCE.md)

## 定义

吸附范围

PCB / 封装画布的「对象吸附范围」，被 [TPreference](../PCB/preference.md) 的 `snapScope` 字段使用 ——
决定鼠标吸附时**在哪些层上找吸附目标**。

⚠️ **盘上写的就是成员值本身**（`"ALL_LAYERS"` / `"CURRENT_LAYER"`），**不是数字编号** ——
生成数据时别写成 `"0"` / `"1"`。

## 取值

| 取值 | 类型 | 说明 |
|------|------|------|
| `ALL_LAYERS` | string | 所有层：任意可见层上的对象都可作为吸附目标 |
| `CURRENT_LAYER` | string | 仅当前激活层：只吸附当前激活层上的对象 |

## JSON Schema

→ [查看 JSON Schema](../../schemas/e-snap-scope.json)

## 关联图元

_无关联图元_

## 示例

→ [查看示例](../../examples/REFERENCE/e-snap-scope.md)

