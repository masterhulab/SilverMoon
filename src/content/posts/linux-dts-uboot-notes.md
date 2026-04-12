---
title: Linux DTS 与 U-Boot 设备树调试速查
published: 2026-12-10 14:20:00
description: 梳理 OpenBMC / ARM64 平台中 DTS 引脚复用、寄存器映射与 U-Boot fdt 调试常用命令。
category: Linux
tags:
  - Linux
  - DTS
  - U-Boot
series: Linux 内核与驱动
seriesOrder: 1
pinned: true
---

:::note
在嵌入式 BMC 与 ARM64 平台 bring-up 阶段，设备树（Device Tree）配置错误是最常见的外设 probe 失败原因之一。
:::

## 1. 常见 I2C 设备树节点示例

```dts
&i2c3 {
	status = "okay";
	clock-frequency = <400000>;

	lm75@48 {
		compatible = "national,lm75";
		reg = <0x48>;
	};
};
```

## 2. 寄存器位宽与波特率计算

UART 分频系数公式：

$$
\text{Divisor} = \frac{f_{\text{clk}}}{16 \times \text{BaudRate}}
$$

## 3. U-Boot 阶段 FDT 检查命令

| 命令 | 用途 | 适用阶段 |
| :--- | :--- | :--- |
| `fdt addr $fdt_addr` | 指定设备树内存地址 | U-Boot CLI |
| `fdt print /soc/i2c` | 打印指定节点属性 | U-Boot CLI |
| `dtc -I fs /proc/device-tree` | 导出运行时生效设备树 | Linux Shell |

:::warning
修改 `reg` 或 `interrupts` 后，务必核对芯片 Datasheet 中的物理基地址与 GIC 中断号偏移（SPI 需减去 32）。
:::

## 4. 启动链路与参考仓库

```mermaid
flowchart LR
  ROM["BootROM"] --> SPL["U-Boot SPL"]
  SPL --> UBOOT["U-Boot Proper"]
  UBOOT -->|加载 DTB| KERNEL["Linux Kernel"]
  KERNEL --> BMC["OpenBMC RootFS"]
```

::github{repo="openbmc/openbmc"}

