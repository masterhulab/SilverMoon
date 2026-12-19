---
title: "UEFI 与 EDK2 启动阶段全流程解析（SEC 到 BDS）"
published: 2026-09-12 16:40:00
description: "结合 ARM64 / x86 固件 bring-up 实践，拆解 UEFI PI 规范下 SEC、PEI、DXE、BDS、TSL 各阶段职责与 EDK2 驱动入口。"
category: UEFI
tags:
  - UEFI
  - EDK2
  - Firmware
  - ARM64
series: U-Boot 与 UEFI
seriesOrder: 1
---

> [!IMPORTANT]
> 理解 UEFI PI（Platform Initialization）各阶段的执行环境差异（无 DRAM 临时栈 vs 完整内存与协议服务），是排查固件早期启动卡死和驱动依赖顺序问题的关键。

## 1. UEFI PI 启动阶段全景

从复位向量到操作系统内核接管，标准 UEFI 固件通常依次经历以下阶段：

```mermaid
flowchart LR
  SEC["SEC<br/>安全校验 / 临时 RAM"] --> PEI["PEI<br/>内存初始化 / HOB"]
  PEI --> DXE["DXE<br/>协议与外设驱动"]
  DXE --> BDS["BDS<br/>启动项策略 / 菜单"]
  BDS --> TSL["TSL<br/>OS Loader 接管"]
  TSL --> RT["RT<br/>Runtime 服务"]
```

| 阶段 | 执行环境 | 核心职责 |
| :--- | :--- | :--- |
| **SEC** | SRAM / Cache-as-RAM | 接收复位向量、建立临时栈、完成最小安全校验并跳转到 PEI |
| **PEI** | 临时 RAM -> DRAM | 初始化 DDR 控制器与芯片组早期资源，生成 HOB（Hand-Off Block）传递给 DXE |
| **DXE** | 完整系统内存 | 通过 Dispatcher 按 `Depex` 依赖调度驱动，注册 EFI Boot Services 与各类 Protocol |
| **BDS** | DXE 服务就绪 | 初始化控制台设备，解析 `BootOrder` / `Boot####` 变量并定位引导文件 |
| **TSL** | 过渡阶段 | 执行 GRUB / Linux EFI Stub 等加载器，调用 `ExitBootServices()` 交还内存控制权 |
| **RT** | OS 运行期 | 保留 `RuntimeServicesTable`（如 UEFI 变量、时间、软复位接口） |

## 2. DXE 驱动入口与 `.inf` 描述示例

典型的 EDK2 DXE 驱动通过 `UefiDriverEntryPoint` 暴露标准入口函数，并向 Boot Services 注册 Protocol：

```c
#include <Uefi.h>
#include <Library/DebugLib.h>
#include <Library/UefiBootServicesTableLib.h>

EFI_STATUS
EFIAPI
SampleDxeEntryPoint (
  IN EFI_HANDLE        ImageHandle,
  IN EFI_SYSTEM_TABLE  *SystemTable
  )
{
  DEBUG ((DEBUG_INFO, "[SampleDxe] Driver initialized\n"));

  /* Install platform protocol or register notify callback here. */
  return EFI_SUCCESS;
}
```

对应的模块工程描述文件（`.inf`）中，`[Depex]` 节用于声明驱动调度依赖：

```ini
[Defines]
  INF_VERSION    = 0x00010005
  BASE_NAME      = SampleDxe
  MODULE_TYPE    = DXE_DRIVER
  ENTRY_POINT    = SampleDxeEntryPoint

[Depex]
  TRUE
```

> [!CAUTION]
> 在 `ExitBootServices()` 之后，**Boot Services** 所管理的内存与协议将被操作系统回收；任何需要在 Linux 运行期间继续访问的全局数据结构或硬件寄存器映射，都必须显式使用 `EfiRuntimeServicesData` 并监听 `EVT_SIGNAL_VIRTUAL_ADDRESS_CHANGE` 事件完成虚拟地址重映射。

## 3. 参考仓库

::github{repo="tianocore/edk2"}
