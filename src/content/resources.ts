export const resources = {
  title: "Resources",
  says: "Systems, projects, books, videos and sites on Haiku and BeOS.",
  /** When every link was last opened. */
  checked: "2026-12-29",
};

/** Each is alive, or still worth reading: what has been left is not listed. */
export const subjects: { id: string; title: string; list: { name: string; says: string; href: string }[] }[] = [
  {
    id: "haiku",
    title: "Haiku",
    list: [
      { name: "haiku-os.org", says: "Haiku itself: downloads, news and monthly reports on what has changed.", href: "https://www.haiku-os.org/" },
      { name: "Haiku Community", says: "the forum, where users and developers talk.", href: "https://discuss.haiku-os.org/" },
      { name: "User Guide", says: "how to use Haiku and each app that comes with it.", href: "https://www.haiku-os.org/docs/userguide/en/" },
      { name: "HaikuDepot", says: "the packages made for Haiku, to look through in a browser.", href: "https://depot.haiku-os.org/" },
    ],
  },
  {
    id: "systems",
    title: "Other systems",
    list: [
      { name: "air/OS", says: "a fork of Haiku for more hardware, ARM boards above all, with apps of its own.", href: "https://airos.works/" },
      { name: "RenkuOS", says: "a fork of Haiku that welcomes code written with AI, which Haiku does not take.", href: "https://renkuos.org/" },
      { name: "R5", says: "a system built on Haiku, with an account for each user and permission asked for changes to the computer.", href: "https://www.r5os.org/" },
      { name: "Beacon OS", says: "a fork of Haiku for small RISC-V boards.", href: "https://github.com/spacemonkeyboom/Beacon-OS" },
      { name: "Haiku on the Raspberry Pi 4", says: "a port of Haiku, with images to try.", href: "https://github.com/haiku-pi/haiku-rpi" },
      { name: "V\\OS", says: "a desktop like BeOS’s on the Linux kernel, once called Vitruvian.", href: "https://v-os.dev/" },
    ],
  },
  {
    id: "projects",
    title: "Projects",
    list: [
      { name: "HaikuPorts", says: "the recipes most of Haiku’s packages are built from.", href: "https://github.com/haikuports/haikuports" },
      { name: "Genio", says: "a native editor for programming, which completes code and finds where a name is defined.", href: "https://codeberg.org/Genio/Genio" },
      { name: "Nvidia driver", says: "3D on Nvidia’s cards from the Turing generation on, with OpenGL and Vulkan. Still early.", href: "https://github.com/X547/nvidia-haiku" },
      { name: "Haiku Remote Desktop", says: "a Haiku computer’s screen in a browser on another.", href: "https://github.com/ltouati/HaikuRemoteDesktop" },
      { name: "HyClone", says: "runs some of Haiku’s programs on Linux, most of them for Terminal.", href: "https://github.com/trungnt2910/hyclone" },
      { name: "Cosmoe", says: "the BeOS API as a library for Linux, macOS and Windows.", href: "https://github.com/haydentech/cosmoe" },
      { name: "SEN", says: "relations between files, as from a book to its author, kept by the system for any app.", href: "https://github.com/sen-laboratories/sen-core" },
      { name: "HVIF Store", says: "icons in Haiku’s own format, shared by those who drew them.", href: "https://hvif-store.art/" },
    ],
  },
  {
    id: "learning",
    title: "Learning to program",
    list: [
      { name: "Haiku API reference", says: "the classes and functions an app for Haiku is written with.", href: "https://www.haiku-os.org/docs/api/" },
      { name: "The Be Book", says: "Be’s own reference for BeOS. Most of it still holds in Haiku.", href: "https://www.haiku-os.org/legacy-docs/bebook/" },
      { name: "Learning to Program with Haiku", says: "lessons by DarkWyrm, from the first line of C++ to an app with windows.", href: "https://www.haiku-os.org/development/learning_to_program_with_haiku/" },
      { name: "Practical File System Design", says: "Dominic Giampaolo’s book on BFS, the file system he wrote with Cyril Meurillon for BeOS, and Haiku’s today. A PDF.", href: "https://www.haiku-os.org/legacy-docs/practical-file-system-design.pdf" },
    ],
  },
  {
    id: "videos",
    title: "Videos",
    list: [
      { name: "Haiku Revisited", says: "ExplainingComputers installs Haiku and shows its desktop and apps, 2026.", href: "https://www.youtube.com/watch?v=1R4WCaOpmlo" },
      { name: "The New Haiku is Wonderful", says: "Action Retro, a channel on old computers, tries Haiku again, 2026.", href: "https://www.youtube.com/watch?v=BYmxXae7G9M" },
      { name: "Installing Haiku Beta 6 Until I Explode", says: "Action Retro puts Haiku on a pile of laptops bought for a dollar each, 2026.", href: "https://www.youtube.com/watch?v=7cLTjyLKSa4" },
      { name: "Haiku Is Such A Unique Operating System", says: "a look at Haiku by DistroTube, a channel on Linux and free software, 2022.", href: "https://www.youtube.com/watch?v=-KoI1Wz7wE8" },
      { name: "Haiku Alternative Operating System", says: "ExplainingComputers tries R1/beta1 from a USB drive and in VirtualBox, 2018.", href: "https://www.youtube.com/watch?v=hQyMS5q5H5s" },
      { name: "Inside Haiku Apps", says: "a channel on apps for Haiku, from major ports to tiny utilities, with over two hundred episodes. The last video is from June 2026.", href: "https://www.youtube.com/@InsideHaikuApps-mf4gc" },
      { name: "looncraz", says: "the developer of a compositor for Haiku, a new way to draw everything on its screen, with shadows, window effects and support for graphics cards. The videos show it at work.", href: "https://www.youtube.com/@looncraz" },
      { name: "BeOS Demo Video", says: "Be’s own film of what BeOS could do.", href: "https://www.youtube.com/watch?v=BsVydyC8ZGQ" },
      { name: "BeOS: The Forgotten ’90s Operating System", says: "Michael MJD tells the history of BeOS, then installs it and shows its apps, 2023.", href: "https://www.youtube.com/watch?v=MzosnPSETzk" },
      { name: "A BeBox at work", says: "Renaud Schweingruber’s BeBox, with two processors at 66 MHz.", href: "https://www.youtube.com/watch?v=RkM9WbB8cWM" },
    ],
  },
  {
    id: "reading",
    title: "News and history",
    list: [
      { name: "Desktop On Fire", says: "news of Haiku, its forks and its apps, and interviews with their developers.", href: "https://www.desktoponfire.com/" },
      { name: "OSNews", says: "has written about BeOS and Haiku for over twenty years.", href: "https://www.osnews.com/topic/haiku/" },
      { name: "“Be” is nice. End of story", says: "the history of Be, by Bradford Morgan White.", href: "https://www.abortretry.fail/p/be-is-nice-end-of-story" },
    ],
  },
  {
    id: "software",
    title: "Old software",
    list: [
      { name: "PulkoMandy’s BeOS archive", says: "programs for BeOS, some with their source.", href: "https://pulkomandy.tk/~beosarchive/" },
      { name: "HaikuArchives", says: "the source of apps for BeOS and Haiku whose authors have moved on.", href: "https://github.com/HaikuArchives" },
    ],
  },
];
