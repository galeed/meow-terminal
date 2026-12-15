import type { ManualPage } from "./types";

export const distroPages: ManualPage[] = [
  {
    id: "ubuntu",
    title: "Ubuntu",
    name: "UBUNTU",
    section: "7",
    group: "distros",
    blurb: "La distribución de Canonical, basada en Debian. Escritorio GNOME con identidad propia y el archivo de ayuda más grande.",
    related: ["debian", "mint", "paquetes", "graficos"],
    blocks: [
      {
        kind: "p",
        text: "Ubuntu publica dos versiones al año, en abril y octubre. Las de abril de año par son LTS: soporte largo, cinco años en el escritorio estándar. El resto se sostiene nueve meses. Para una máquina de todos los días, la LTS es la decisión aburrida y correcta.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Base", v: "Debian. No es Debian: los repositorios y el calendario son de Canonical." },
          { k: "Paquetes", v: "apt y dpkg. Snap viene integrado y Canonical lo empuja." },
          { k: "Escritorio", v: "GNOME con tema Yaru y un dock. No es el GNOME tal cual de Fedora." },
          { k: "Sesión", v: "Wayland por defecto en equipos compatibles. X11 sigue seleccionable." },
          { k: "Init", v: "systemd." },
          { k: "Seguridad", v: "AppArmor, no SELinux." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "lsb_release -a", desc: "Versión y nombre en clave, si el paquete está instalado." },
          { cmd: "cat /etc/os-release", desc: "La ficha que leen los scripts. Funciona en casi todas." },
          { cmd: "sudo apt update", desc: "Baja la lista nueva de paquetes. Todavía no instala nada." },
          { cmd: "sudo apt upgrade", desc: "Aplica actualizaciones que no cambian dependencias de golpe." },
          { cmd: "apt search nginx", desc: "Busca en los índices ya descargados." },
          { cmd: "sudo apt install nginx", desc: "Instala el paquete y lo que le haga falta." },
          { cmd: "apt show nginx", desc: "Versión, tamaño y descripción." },
          { cmd: "sudo apt autoremove", desc: "Quita dependencias que ya nadie usa." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "La sesión se llama Ubuntu. La vista de actividades y la búsqueda son de GNOME; el dock a la izquierda y los colores naranja son de Ubuntu. La tienda instala snaps y también debs. Firefox y el propio navegador de la tienda han vivido como snaps: arrancan un poco distintos a un deb y se actualizan por el canal de Snap, no solo con apt.",
      },
      {
        kind: "p",
        text: "Si GNOME no te encaja, no hace falta cambiar de familia. Kubuntu trae KDE Plasma, Xubuntu Xfce, Lubuntu LXQt, Ubuntu MATE y Ubuntu Budgie son el mismo archivo base con otro escritorio. Ubuntu Server no instala gráfico. Ubuntu Studio afina el mismo sistema para audio y vídeo.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "sudo apt full-upgrade es el que permite cambiar dependencias cuando una actualización LTS lo necesita. upgrade se niega a quitar paquetes. Lee la lista antes de decir que sí.",
      },
      {
        kind: "ext",
        label: "Documentación oficial de Ubuntu",
        href: "https://help.ubuntu.com",
      },
    ],
  },
  {
    id: "debian",
    title: "Debian",
    name: "DEBIAN",
    section: "7",
    group: "distros",
    blurb: "El proyecto comunitario del que salen Ubuntu y Mint. Estable significa que el software no se mueve hasta el siguiente lanzamiento.",
    related: ["ubuntu", "mint", "paquetes"],
    blocks: [
      {
        kind: "p",
        text: "Debian GNU/Linux se organiza en ramas. stable es la que se publica y se mantiene durante años, con parches de seguridad y casi ningún cambio de versión. testing es la cola del próximo stable. unstable, siempre llamada sid, es donde entra el software nuevo. Un escritorio de todos los días vive en stable.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "apt y dpkg. Snap no viene puesto." },
          { k: "Escritorio", v: "El instalador ofrece GNOME, KDE, Xfce, LXQt, MATE y otros. GNOME es la tarea por defecto." },
          { k: "Init", v: "systemd en el sistema que instala el instalador oficial." },
          { k: "Ritmo", v: "Un stable nuevo, más o menos, cada dos años." },
          { k: "Contrato", v: "El Contrato Social: el sistema libre es el producto, no un adorno." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/debian_version", desc: "El número de stable, o el nombre de la rama." },
          { cmd: "sudo apt update", desc: "Refresca índices." },
          { cmd: "sudo apt full-upgrade", desc: "La actualización completa recomendada en Debian." },
          { cmd: "apt policy nginx", desc: "De qué repositorio saldría el paquete." },
          { cmd: "sudo tasksel", desc: "Añade un escritorio u otro conjunto, como en el instalador." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "El GNOME de Debian va más pelado que el de Ubuntu: otro fondo, otras aplicaciones por defecto, sin el dock de Canonical y sin snaps. Quien elige Xfce en el instalador obtiene un escritorio ligero, con panel propio, pensado para que la máquina no se distraiga. El gestor de login suele ser GDM si elegiste GNOME.",
      },
      {
        kind: "p",
        text: "El firmware que necesitan algunas tarjetas de red o de vídeo no siempre es libre. Las imágenes oficiales recientes pueden incluir el repositorio non-free-firmware para que el hardware arranque. Eso no convierte el resto del archivo en software privativo.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Mezclar stable con paquetes de testing «solo este programa» es la receta clásica de un Debian que ya no se actualiza limpio. Si necesitas una versión nueva de una aplicación, mira backports antes de cambiar de rama.",
      },
      {
        kind: "ext",
        label: "Manuales de Debian",
        href: "https://www.debian.org/doc/",
      },
    ],
  },
  {
    id: "fedora",
    title: "Fedora",
    name: "FEDORA",
    section: "7",
    group: "distros",
    blurb: "Donde se prueba lo que luego baja hacia Red Hat. GNOME casi sin retoques, Wayland y SELinux en modo enforcing.",
    related: ["redhat", "graficos", "paquetes"],
    blocks: [
      {
        kind: "p",
        text: "Fedora Linux sale cada seis meses, más o menos, y cada versión se mantiene cerca de trece. No es una rolling release: hay un salto de versión, con dnf system-upgrade. El escritorio Workstation es el GNOME del proyecto GNOME, no una variante con dock propio. Si quieres ver cómo se diseñó GNOME este año, Fedora es el sitio.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "dnf y rpm. Flatpak encaja bien para aplicaciones de escritorio." },
          { k: "Escritorio", v: "Workstation: GNOME. Spins oficiales: KDE, Xfce, Sway y otros." },
          { k: "Sesión", v: "Wayland por defecto." },
          { k: "Init", v: "systemd. El proyecto está muy cerca de su desarrollo." },
          { k: "Seguridad", v: "SELinux en enforcing. No lo desactives como primer reflejo." },
          { k: "Inmutables", v: "Silverblue (GNOME) y Kinoite (KDE) actualizan una imagen, no paquetes sueltos." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/fedora-release", desc: "El número de versión." },
          { cmd: "sudo dnf upgrade", desc: "Actualiza el sistema." },
          { cmd: "sudo dnf install htop", desc: "Instala desde los repos de Fedora." },
          { cmd: "dnf search htop", desc: "Busca." },
          { cmd: "dnf info htop", desc: "Ficha del paquete." },
          { cmd: "getenforce", desc: "Debe decir Enforcing." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "Abres la vista de actividades, escribes el nombre de la aplicación y no hay un menú de inicio clásico. Los ajustes del sistema son los de GNOME, sin una capa gruesa de la distro encima. El software de la tienda puede ofrecer la versión Fedora y, si lo configuraste, la de Flatpak (Flathub).",
      },
      {
        kind: "p",
        text: "Códecs restringidos y el controlador de NVIDIA no están en el repositorio legal de Fedora. RPM Fusion es el repositorio de terceros que la comunidad usa para eso. Es una decisión de licencias, no un descuido.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Si un programa no puede leer un archivo y los permisos de Unix parecen correctos, mira SELinux: ausearch o journalctl, y el contexto con ls -Z. setenforce 0 apaga la política hasta el reinicio y no arregla la causa.",
      },
      {
        kind: "ext",
        label: "Documentación de Fedora",
        href: "https://docs.fedoraproject.org",
      },
    ],
  },
  {
    id: "arch",
    title: "Arch Linux",
    name: "ARCH",
    section: "7",
    group: "distros",
    blurb: "Rolling release y KISS práctico: el sistema base es poco, y el wiki explica el resto. No trae escritorio hasta que lo instalas.",
    related: ["graficos", "paquetes", "elegir"],
    blocks: [
      {
        kind: "p",
        text: "Arch no tiene versiones con nombre. El medio de instalación es una foto de un día, y a partir de ahí el sistema se actualiza seguido con pacman -Syu. Lo que no actualizas durante meses no «se queda estable»: se queda atrás, y el salto se hace más brusco.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "pacman. El AUR es un sitio de recetas, mantenido por usuarios, no por Arch." },
          { k: "Escritorio", v: "Ninguno. GNOME, Plasma, Xfce, Sway o Hyprland se instalan igual de explícitos." },
          { k: "Instalador", v: "El clásico es el wiki, a mano. archinstall es un asistente dentro de la ISO." },
          { k: "Init", v: "systemd." },
          { k: "Documentación", v: "La ArchWiki. Sirve aunque no uses Arch." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "sudo pacman -Syu", desc: "Sincroniza bases y actualiza todo. Es el mantenimiento normal." },
          { cmd: "pacman -Ss firefox", desc: "Busca en los repos oficiales." },
          { cmd: "sudo pacman -S firefox", desc: "Instala." },
          { cmd: "sudo pacman -Rns firefox", desc: "Quita el paquete y las dependencias que quedaron huérfanas." },
          { cmd: "pacman -Qe", desc: "Lo que instalaste tú, no las dependencias." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "Hasta que instalas un display manager y un entorno, Arch arranca en consola. Un Plasma mínimo de verdad no es un paquete suelto: es un grupo, más una sesión gráfica.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "sudo pacman -S plasma-meta sddm", desc: "KDE Plasma y su pantalla de login." },
          { cmd: "sudo systemctl enable sddm", desc: "Entra al gráfico en el próximo arranque." },
          { cmd: "sudo pacman -S gnome gdm", desc: "La otra puerta habitual. enable gdm, no los dos a la vez." },
        ],
      },
      {
        kind: "p",
        text: "Hyprland y Sway se ven mucho en Arch porque la distro no te empuja un escritorio. Eso no los hace «el escritorio de Arch». Son elecciones tuyas, con su propia configuración en archivos de texto.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Un helper del AUR (yay, paru) ejecuta PKGBUILDs escritos por desconocidos. Léelos antes. No hace falta AUR para tener un escritorio.",
      },
      {
        kind: "ext",
        label: "ArchWiki",
        href: "https://wiki.archlinux.org",
      },
    ],
  },
  {
    id: "redhat",
    title: "Red Hat Enterprise Linux",
    name: "RHEL",
    section: "7",
    group: "distros",
    blurb: "La distribución de suscripción para servidores y escritorios que tienen que seguir iguales durante años.",
    related: ["fedora", "paquetes", "procesos"],
    blocks: [
      {
        kind: "p",
        text: "RHEL es la pieza que las empresas instalan cuando el contrato importa tanto como el software. Cada versión mayor se mantiene cerca de una década, con correcciones y cambios pequeños, no con el GNOME de la semana. Fedora va por delante y prueba ideas. CentOS Stream es la rama de desarrollo, un poco por delante de RHEL, no una copia gratuita. Las copias compatibles, construidas por otros, son Rocky Linux y AlmaLinux.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "dnf y rpm, como Fedora, sobre repositorios de Red Hat." },
          { k: "Escritorio", v: "La variante Workstation instala GNOME. El servidor, a menudo, ninguno." },
          { k: "Init", v: "systemd. Red Hat lo empujó hasta volverlo el init de casi todos." },
          { k: "Seguridad", v: "SELinux enforcing. Es parte del producto, no un extra." },
          { k: "Acceso", v: "Hace falta suscripción. Hay un programa de desarrollador para laboratorio." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/redhat-release", desc: "Versión mayor y menor." },
          { cmd: "subscription-manager status", desc: "Si la máquina está suscrita y a qué." },
          { cmd: "sudo dnf update", desc: "Aplica erratas. En RHEL, update y upgrade se parecen; la política manda." },
          { cmd: "sudo systemctl status", desc: "El árbol de unidades. En servidores es la página de inicio." },
          { cmd: "sudo dnf install cockpit", desc: "Consola web para administrar sin estar delante." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "La estación de trabajo es un GNOME conservador: la versión que había cuando salió esa mayor, más parches, no la última. Está pensada para entrar, usar el navegador, una suite y herramientas internas, y que un departamento de sistemas pueda describirla dentro de un año. No es el lugar donde mirar el escritorio más nuevo. Para eso está Fedora.",
      },
      {
        kind: "p",
        text: "En servidores ni siquiera se instala. La administración gráfica, cuando existe, es Cockpit en el navegador: servicios, discos, terminal y actualizaciones, con la sesión SSH por debajo.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "Podman, y no Docker, es el motor de contenedores que Red Hat documenta en RHEL. La sintaxis de podman run se parece a la de docker a propósito.",
      },
      {
        kind: "ext",
        label: "Documentación de Red Hat",
        href: "https://docs.redhat.com",
      },
    ],
  },
  {
    id: "opensuse",
    title: "openSUSE",
    name: "OPENSUSE",
    section: "7",
    group: "distros",
    blurb: "Dos ritmos, un gestor: Leap va con calma y Tumbleweed rueda. YaST administra el sistema en gráfico y en texto.",
    related: ["fedora", "paquetes", "graficos"],
    blocks: [
      {
        kind: "p",
        text: "openSUSE no es una sola cadencia. Leap se alinea con SUSE Linux Enterprise: versiones quietas, para quien quiere un escritorio predecible. Tumbleweed es rolling release, con pruebas automatizadas antes de publicar la instantánea. Las dos comparten zypper, YaST y el mismo aspecto de familia.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "zypper y rpm." },
          { k: "Escritorio", v: "KDE Plasma y GNOME son de primera. Plasma está especialmente cuidado." },
          { k: "Admin", v: "YaST: módulos gráficos y el mismo YaST en la terminal." },
          { k: "Discos", v: "El instalador propone Btrfs y snapper: una instantánea antes de actualizar." },
          { k: "Init", v: "systemd." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "sudo zypper refresh", desc: "Refresca repositorios." },
          { cmd: "sudo zypper update", desc: "Actualiza paquetes en Leap." },
          { cmd: "sudo zypper dup", desc: "El salto de instantánea en Tumbleweed. No es el comando de Leap." },
          { cmd: "sudo zypper install htop", desc: "Instala." },
          { cmd: "zypper search htop", desc: "Busca." },
          { cmd: "sudo yast", desc: "Abre YaST en texto, dentro de la terminal." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "Si elegiste Plasma, el escritorio se parece a lo que mucha gente espera de un ordenador: panel abajo, menú de aplicaciones, bandeja, y un centro de ajustes que no esconde las opciones. YaST aparece como un panel de control aparte, con módulos de red, usuarios, software y cortafuegos. La versión gráfica y la de texto tocan los mismos ajustes.",
      },
      {
        kind: "p",
        text: "GNOME también está soportado de verdad, no como un spin olvidado. El login, con SDDM en Plasma o GDM en GNOME, deja elegir la sesión si hay más de una instalada.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "Si una actualización de Tumbleweed sale mal, snapper puede devolverte a la instantánea anterior desde el arranque, antes de entrar al escritorio. Conviene saber que existe antes de necesitarla.",
      },
      {
        kind: "ext",
        label: "Documentación de openSUSE",
        href: "https://en.opensuse.org/Portal:Documentation",
      },
    ],
  },
  {
    id: "mint",
    title: "Linux Mint",
    name: "MINT",
    section: "7",
    group: "distros",
    blurb: "Escritorio Cinnamon sobre una Ubuntu LTS. Hecho para que el primer día se parezca a un ordenador, no a un experimento.",
    related: ["ubuntu", "debian", "graficos"],
    blocks: [
      {
        kind: "p",
        text: "Linux Mint toma una Ubuntu LTS y le cambia el escritorio, la tienda, el gestor de actualizaciones y varias decisiones que en Ubuntu empujan Snap. La edición principal es Cinnamon, escrito por el propio equipo de Mint. También hay MATE y Xfce. LMDE, Linux Mint Debian Edition, apoya la misma idea sobre Debian en lugar de Ubuntu, por si esa base dejara de servir.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Base", v: "Ubuntu LTS en la edición principal. Debian en LMDE." },
          { k: "Paquetes", v: "apt. Snap viene desactivado a propósito." },
          { k: "Escritorio", v: "Cinnamon: panel, menú y bandeja. No es GNOME Shell." },
          { k: "Respaldo", v: "Timeshift, para instantáneas del sistema, está en el flujo recomendado." },
          { k: "Init", v: "systemd." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "p",
        text: "Es la terminal de Ubuntu. Sirven apt update, apt install y /etc/os-release. Lo propio de Mint está en herramientas gráficas que también tienen nombre de paquete.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/os-release", desc: "Verás ID=linuxmint y la Ubuntu en la que se apoya." },
          { cmd: "sudo apt update && sudo apt upgrade", desc: "Lo mismo que en Ubuntu." },
          { cmd: "inxi -F", desc: "Informe de hardware, si inxi está instalado. Mint suele traerlo." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "Cinnamon abre un menú con categorías, deja iconos en el escritorio y mantiene una bandeja visible. Los atajos y el panel se editan en Ajustes del sistema, sin instalar un programa aparte. El gestor de actualizaciones separa actualizaciones seguras de las que cambian el núcleo o los controladores, y te pide que mires antes de aplicar esas.",
      },
      {
        kind: "p",
        text: "El escritorio no persigue la última idea de GNOME. Persigue que alguien que viene de Windows encuentre el menú, el panel y la papelera donde los busca. La terminal sigue ahí, igual de capaz.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "Timeshift no es una copia de tus documentos si lo dejas en el modo de sistema. Copia el sistema. Los archivos de /home se respaldan aparte, con la herramienta de copias de Mint o con la tuya.",
      },
      {
        kind: "ext",
        label: "Documentación de Linux Mint",
        href: "https://linuxmint.com/documentation.php",
      },
    ],
  },
  {
    id: "alpine",
    title: "Alpine Linux",
    name: "ALPINE",
    section: "7",
    group: "distros",
    blurb: "Pequeña, con musl y OpenRC. Es la base de muchísimas imágenes de contenedor. El escritorio existe, y no es el motivo.",
    related: ["paquetes", "procesos", "elegir"],
    blocks: [
      {
        kind: "p",
        text: "Alpine cabe en muy poco sitio porque no usa la biblioteca C de GNU ni el conjunto GNU de utilidades ni systemd. Usa musl, BusyBox en los perfiles mínimos, y OpenRC para arrancar servicios. Un binario compilado en Ubuntu no se copia y se ejecuta aquí: la libc no es la misma.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "apk." },
          { k: "Init", v: "OpenRC. Los comandos son rc-service y rc-update, no systemctl." },
          { k: "Usuario", v: "coreutils de GNU no es lo que hay por defecto. Se puede añadir." },
          { k: "Escritorio", v: "Opcional. setup-desktop instala gnome, plasma, xfce, mate, sway o lxqt." },
          { k: "Uso típico", v: "Contenedores, cortafuegos, aparatos pequeños, sistemas que quieres leer enteros." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/alpine-release", desc: "La versión." },
          { cmd: "apk update", desc: "Refresca índices." },
          { cmd: "apk upgrade", desc: "Actualiza." },
          { cmd: "apk add htop", desc: "Instala. En Alpine muchas tareas se hacen como root." },
          { cmd: "apk search htop", desc: "Busca." },
          { cmd: "rc-service sshd status", desc: "Estado de un servicio OpenRC." },
          { cmd: "rc-update add sshd", desc: "Lo deja en el arranque, en el runlevel default." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "No arranca en gráfico. Como root, setup-desktop pregunta el entorno, instala Xorg o el compositor, el gestor de login y los servicios de OpenRC, y al reiniciar aparece LightDM si elegiste Xfce. Xfce es la opción sobria: un panel, un gestor de archivos y poco más. Sway está en la lista, pero el propio asistente no lo trata igual que a los escritorios con login gráfico.",
      },
      {
        kind: "p",
        text: "Hace falta el repositorio community, un usuario que no sea root, y permisos para el vídeo y el sonido. El wiki lo da por pasos. En un contenedor nada de esto importa: ahí Alpine no tiene pantalla, y ese es el caso común.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Si un script asume bash y coreutils, en Alpine falla. ash no es bash. apk add bash coreutils cuando de verdad los necesitas, no por reflejo en cada imagen.",
      },
      {
        kind: "ext",
        label: "Wiki de Alpine Linux",
        href: "https://wiki.alpinelinux.org",
      },
    ],
  },
];
