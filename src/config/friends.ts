import type { FriendLink } from "@/types/config";

export const friends: FriendLink[] = [
	{
		name: "OpenBMC Project",
		url: "https://github.com/openbmc/openbmc",
		avatar: "https://avatars.githubusercontent.com/openbmc?s=200",
		description: "Open-source BMC firmware stack based on Yocto Project.",
	},
	{
		name: "Das U-Boot",
		url: "https://docs.u-boot.org/",
		avatar: "https://avatars.githubusercontent.com/u/9681997?s=200&v=4",
		description: "Universal Boot Loader documentation and source.",
	},
	{
		name: "The Linux Kernel",
		url: "https://www.kernel.org/",
		avatar: "https://avatars.githubusercontent.com/torvalds?s=200",
		description: "Linux kernel documentation, mailing lists, and mainline source.",
	},
	{
		name: "TianoCore EDK2",
		url: "https://github.com/tianocore/edk2",
		avatar: "https://avatars.githubusercontent.com/u/352162?s=200&v=4",
		description: "Open-source UEFI implementation and EDK2 build framework.",
	},
];
