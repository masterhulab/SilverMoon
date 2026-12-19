---
title: "OpenBMC 开发 1：OpenBMC 与 BMC 架构简介"
published: 2025-09-01 15:24:10
description: "梳理 BMC 与 IPMI 规范基础、OpenBMC 演进历程、Yocto 构建分层、常见 ASPEED SoC 对比以及主流开源 BSP 目录结构。"
category: OpenBMC
tags:
  - OpenBMC
  - BMC
  - IPMI
  - Yocto
series: OpenBMC 开发
seriesOrder: 1
---

## 1. OpenBMC 简介

在介绍 OpenBMC 之前，先了解 **BMC**（Baseboard Management Controller，基板管理控制器）。BMC 遵循 IPMI 架构，是嵌入在服务器主板上的专用微控制器，负责在带外管理软件与平台硬件之间提供独立于主机操作系统的控制接口。

根据 IPMI 规范，BMC 通常需要满足以下能力：

- 支持标准 IPMI 命令集；
- 提供独立的 BMC 访问接口（通常为专用管理网口或 NC-SI 共享网口）；
- 提供标准化的看门狗定时器接口与事件触发机制；
- 提供可供其他主机组件使用的事件接收能力；
- 支持通过 IPMI 命令访问 SDR（传感器数据记录）、SEL（系统事件日志）与 FRU（现场可替换单元）等数据。

简而言之，BMC 就是主板上一个拥有独立处理器与操作系统的管理子系统，通过 IPMB、LPC（Low Pin Count）、eSPI、SMBus 等接口与主机及板载外设通信，并通过网络、串口 / Modem、PCIe 等路径向远程管理员提供监控与控制能力。

**OpenBMC** 是面向异构服务器平台的开源 Linux BMC 发行版，广泛应用于企业服务器、高性能计算（HPC）、电信与云数据中心：

- 2014 年，四名 Facebook 工程师在黑客马拉松中创建了 OpenBMC 原型；
- 2015 年，IBM 与 Rackspace 合作推出了另一套同名开源 BMC 固件栈；
- 2018 年 3 月，OpenBMC 正式加入 Linux Foundation，并以 IBM 堆栈作为合并演进基线，创始成员包括 Microsoft、Intel、IBM、Google 与 Facebook，Brad Bishop 当选首届 TSC 主席；
- 2019 年 4 月，Arm Holdings 加入 OpenBMC 技术指导委员会（TSC）。

OpenBMC 采用 Yocto Project 作为底层构建与发行框架，结合 OpenEmbedded、systemd 与 D-Bus 实现模块化服务解耦，并内置 WebUI 与 Redfish RESTful API，支持主机电源控制、传感器监控、事件审计与固件升级等常见带外管理功能。

```mermaid
flowchart TB
  subgraph North["北向管理接口"]
    WEB["WebUI (bmcweb)"]
    RF["Redfish API"]
    IPMI["IPMI 2.0 / SOL / KVM"]
  end

  subgraph Core["用户态服务总线"]
    DBUS["D-Bus / Phosphor Services"]
    EM["Entity-Manager & Sensors"]
    FAN["Fan / Thermal / Power Control"]
  end

  subgraph Base["系统与硬件底座"]
    KERNEL["Linux Kernel & hwmon / I2C / GPIO Drivers"]
    UBOOT["U-Boot & BMC SoC (AST2600 / NPCM8xx / 国产 BMC)"]
  end

  WEB --> DBUS
  RF --> DBUS
  IPMI --> DBUS
  DBUS --> EM
  DBUS --> FAN
  EM --> KERNEL
  FAN --> KERNEL
  KERNEL --> UBOOT
```

## 2. IPMI 简介

IPMI（Intelligent Platform Management Interface，智能平台管理接口）是传统服务器带外管理的核心协议。除了主控 BMC 外，主板上还可能存在多个子卡或模块控制器，它们通常通过 **IPMB**（Intelligent Platform Management Bus，基于 I2C 的串行总线）与 BMC 交换 IPMI 命令。

IPMI 基于统一的命令/响应报文格式，可在 LAN、串口 / Modem、IPMB（I2C）、KCS、SMIC、SMBus 等多种物理通道上传递机箱状态、传感器读数、固件信息与事件记录。

- **IPMI 1.0**（1998-09-16）：确立基本规范；
- **IPMI 1.5**（2001-02-21）：增加串口、专用管理网口及共享带内网口（NC-SI）远程管理能力；
- **IPMI 2.0**（2004-02-12）：新增 SOL（Serial over LAN）、RAKP+/SHA-1 安全认证、RMCP+ 增强会话、固件防火墙与 VLAN 支持（KVM over IP 通常由厂商一并提供，但本身不属于 IPMI 规范）；
- **IPMI 2.0 Rev 1.1**（2013-10-01）：汇总勘误并增加 IPv6 寻址支持。

更多参考资料：[Intel IPMI 技术资源](https://www.intel.com/content/www/us/en/servers/ipmi/ipmi-technical-resources.html)、[常见开源 IPMI 软件对比](http://ipmiutil.sf.net/docs/ipmisw-compare.htm)。

## 3. Yocto Project 简介

Yocto Project 是 Linux 基金会下的协作开源项目，旨在为嵌入式系统提供跨架构（ARM、ARM64、x86/x86-64、RISC-V、PowerPC 等）的定制 Linux 发行版构建工具链。其核心构建系统 OpenEmbedded 由 **BitBake** 调度引擎与 **OpenEmbedded-Core** 基础元数据组成，官方提供的 **Poky** 则作为分层配方的完整参考模板。

在 OpenBMC 中，Yocto 不仅负责打包根文件系统与内核镜像，还可直接生成配套的交叉编译 SDK，支持选择 `ipk` / `rpm` / `deb` 等包格式，并通过 `sstate-cache` 实现高效的增量复用与 QEMU 仿真验证。

## 4. 常见 BMC SoC 平台对比

业界主流 OpenBMC 硬件平台以 [ASPEED](https://www.aspeedtech.com/) 与 Nuvoton 为代表，同时近年来国产 BMC SoC 生态也在持续完善。以下为 ASPEED 几代经典芯片的参数对比：

| 特性 | AST2600 | AST2500 | AST2400 | AST2300 |
| :--- | :--- | :--- | :--- | :--- |
| Embedded CPU | Dual-core ARM Cortex-A7 + Cortex-M3 | 800MHz ARM11 | 400MHz ARM926EJ | 400MHz ARM926EJ |
| SDRAM | DDR4-1600+，最高 2GB（可选 ECC） | DDR3/DDR4，最高 1GB（可选 ECC） | DDR2/DDR3，最高 512MB | DDR2/DDR3，最高 512MB |
| Flash | SPI Flash | SPI Flash | NOR/NAND/SPI Flash | NOR/NAND/SPI Flash |
| Video-Over-IP | 最高 1920×1200（YUV444/420） | 最高 1920×1200 | 最高 1920×1200 | 最高 1920×1200 |
| BMC 外设 | eSPI/LPC、16× I2C/I3C、244× GPIO、16× PWM/Tach、16ch ADC、PECI 4.0、Secure Boot | 标准 IPMI 2.0 外设集 | 标准 IPMI 2.0 外设集 | 标准 IPMI 2.0 外设集 |
| VGA | PCIe VGA 1920×1200@60Hz | PCIe VGA 1920×1200@60Hz | PCIe VGA 1920×1200@60Hz | PCIe VGA 1920×1200@60Hz |
| LAN | 4× 10/100/1000Mbps MAC | 2× 10/100/1000Mbps MAC | 2× 10/100/1000Mbps MAC | 2× 10/100/1000Mbps MAC |
| 封装 | 624-pin 21×21mm TFBGA | 456-pin 19×19mm TFBGA | 408-pin 19×19mm LFBGA | 408-pin 19×19mm TFBGA |
| 兼容系列 | AST2620 | AST2510 / AST2520 / AST2530 | AST2300 / AST1300 / AST1400 | AST1300 / AST1050 |

:::tip
AST2600 采用 28nm 工艺与双核 Cortex-A7，相较 AST2500 在算力、能耗与 GPIO 数量上均有显著提升，并原生支持 Secure Boot 与 TrustZone，已成为当前新平台的主流选择。
:::

## 5. OpenBMC 软件架构与 Layer 分层

OpenBMC 镜像由 **U-Boot**、**Linux 内核**、**开源基础软件包**（BusyBox、i2c-tools、lm-sensors、OpenSSH 等）以及 **板级定制组件**（EEPROM 解析、风扇温控守护进程、Entity-Manager 配置等）共同构成。元数据通常按三层组织：

1. **通用层**：面向不同板卡与 SoC 共享的软件包，如 `meta-openembedded`、`meta-security`、`meta-phosphor`；
2. **SoC 层**：芯片级 BSP、内核与 U-Boot 配方，如 `meta-aspeed`、`meta-nuvoton`、`meta-xilinx`；
3. **板级层**：特定机型配置、设备树与差异化守护进程，如 `meta-facebook`、`meta-ibm`、`meta-intel`。

## 6. OpenBMC 源码与常见 BSP 目录

::github{repo="openbmc/openbmc"}

以下列举 `master` 分支中部分典型参考板卡与对应的 SoC 平台（有效 BSP 均需包含 `local.conf.sample` 与 `bblayers.conf.sample`）：

| BSP 目录 | 单板型号 | SoC 型号 | ARM / CPU 架构 |
| :--- | :--- | :--- | :--- |
| `meta-evb/meta-evb-aspeed/meta-evb-ast2500` | `evb-ast2500` | ASPEED AST2500 | `arm1176jz-s` |
| `meta-evb/meta-evb-nuvoton/meta-evb-npcm750` | `evb-npcm750` | Nuvoton NPCM7XX | `armv7a-novfp` |
| `meta-evb/meta-evb-enclustra/meta-evb-zx3-pm3` | `evb-zx3-pm3` | Xilinx Zynq-7000 | Cortex-A9 |
| `meta-facebook/meta-tiogapass` | `tiogapass` | ASPEED AST2500 | `arm1176jz-s` |
| `meta-ibm/meta-palmetto` | `palmetto` | ASPEED AST2400 | `arm926ejs` |
| `meta-ibm/meta-romulus` | `romulus` | ASPEED AST2500 | `arm1176jz-s` |
| `meta-ibm/meta-witherspoon` | `witherspoon` | ASPEED AST2500 | `arm1176jz-s` |
| `meta-intel/meta-s2600wf` | `s2600wf` | ASPEED AST2500 | `arm1176jz-s` |
| `meta-quanta/meta-gsj` | `gsj` | Nuvoton NPCM7XX | `armv7a-novfp` |
| `meta-phosphor` | `qemuarm` | versatile 926ejs | `arm926ejs` |

### 常见厂商 Layer 速查

| Layer 标识 | 厂商 / 组织 | 说明 |
| :--- | :--- | :--- |
| `meta-amd` | [AMD](https://www.amd.com/zh-hans) | 服务器参考平台 |
| `meta-ampere` | Ampere | ARM 服务器平台 |
| `meta-aspeed` | [ASPEED 信骅科技](https://www.aspeedtech.com/) | 主流 BMC SoC 芯片层 |
| `meta-asrock` | [华擎科技](https://www.asrock.com/) | 主板与服务器机型 |
| `meta-bytedance` | [字节跳动](https://www.bytedance.com/) | 云基础设施机型 |
| `meta-facebook` | Meta (Facebook) | 开源服务器平台与早期 OpenBMC 贡献者 |
| `meta-fii` | [工业富联](https://www.fii-foxconn.com/) | 服务器 ODM 平台 |
| `meta-google` | [Google](https://www.google.com/) | 数据中心平台 |
| `meta-hpe` | [HPE 慧与](https://www.hpe.com/cn/zh/home.html) | 企业级服务器平台 |
| `meta-ibm` | [IBM](https://www.ibm.com/cn-zh) | OpenBMC 核心维护厂商 |
| `meta-inspur` | [浪潮](https://www.inspur.com/) | 服务器机型 |
| `meta-intel-openbmc` | [Intel](https://www.intel.cn/content/www/cn/zh/homepage.html) | x86 平台 OpenBMC 扩展 |
| `meta-inventec` | [英业达](https://ebg.inventec.com/cn) | 服务器 ODM 平台 |
| `meta-nuvoton` | [新唐科技](https://www.nuvoton.com.cn/) | NPCM 系列 BMC SoC 芯片层 |
| `meta-quanta` | [广达电脑](https://www.quantatw.com/Quanta/chinese/Default.aspx) | 服务器 ODM 平台 |
| `meta-supermicro` | [Supermicro](https://www.supermicro.org.cn/zh_cn/) | 服务器平台 |
| `meta-yadro` | [YADRO](https://yadro.com/en) | 服务器与存储平台 |
