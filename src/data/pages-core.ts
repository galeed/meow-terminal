import type { ManualPage } from "./types";

export const corePages: ManualPage[] = [
  {
    id: "inicio",
    title: "Meow Terminal",
    name: "MEOW",
    section: "7",
    group: "manual",
    blurb:
      "Un manual de estudio para leer Linux desde el terminal y desde el escritorio. No sustituye a man, pero te dice por dónde empezar.",
    related: ["linux", "terminal", "elegir"],
    blocks: [
      {
        kind: "pre",
        text: "  /\\_/\\\n ( o.o )   meow@manual\n  > ^ <    documentación de Linux",
      },
      {
        kind: "p",
        text: "Meow Terminal organiza lo que suele estar repartido entre páginas man, wikis y foros: qué es Linux, cómo se habla con él desde la shell, y en qué se diferencia cada distribución cuando enciendes la pantalla gráfica.",
      },
      {
        kind: "h",
        text: "Cómo está organizado",
      },
      {
        kind: "ul",
        items: [
          "Fundamentos: el núcleo, el terminal y cómo elegir una distro.",
          "El sistema: archivos, permisos, comandos, texto, procesos, red, paquetes, shell y gráfico.",
          "Distribuciones: Ubuntu, Debian, Fedora, Arch, Red Hat, openSUSE, Linux Mint y Alpine, cada una en terminal y en escritorio.",
        ],
      },
      {
        kind: "h",
        text: "Dos formas de leer",
      },
      {
        kind: "p",
        text: "Escritorio es este manual, con índice y notas. Terminal es un lector: ls, cd, cat y man recorren las mismas páginas. No es tu shell real y no toca el disco.",
      },
      {
        kind: "h",
        text: "Notas",
      },
      {
        kind: "p",
        text: "Cada página tiene una libreta. Puedes anotar un comando, una duda o algo que quieras probar después. Se guardan en este navegador, en este aparato. No hay cuenta y no salen de aquí.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "En cualquier orden del catálogo, Anotar la deja escrita en el borrador de la libreta de esa página.",
      },
    ],
  },
  {
    id: "linux",
    title: "Qué es Linux",
    name: "LINUX",
    section: "7",
    group: "manual",
    blurb: "El núcleo, el sistema GNU y la distribución no son la misma cosa. Conviene separarlos antes de instalar nada.",
    related: ["terminal", "elegir", "paquetes"],
    blocks: [
      {
        kind: "p",
        text: "Linux, en sentido estricto, es el núcleo: el programa que habla con el procesador, la memoria, los discos y la red, y reparte el tiempo entre procesos. Lo anunció Linus Torvalds en 1991. No trae escritorio, ni navegador, ni el comando ls.",
      },
      {
        kind: "p",
        text: "Esas piezas vienen del proyecto GNU y de muchos otros. Por eso se dice GNU/Linux: núcleo Linux más un espacio de usuario (coreutils, bash, glibc, compiladores). Lo que descargas e instalas —Ubuntu, Fedora, Arch— es una distribución: un núcleo, un conjunto de programas, un instalador, un gestor de paquetes y unas decisiones de diseño.",
      },
      {
        kind: "h",
        text: "Ideas que se repiten",
      },
      {
        kind: "ul",
        items: [
          "Todo es un archivo, o se presenta como tal: discos, terminales, procesos en /proc.",
          "Es multiusuario. Hasta un portátil tiene usuarios, grupos y permisos.",
          "El texto es la interfaz estable. Las ventanas cambian; las tuberías siguen.",
          "Los procesos nacen, heredan un entorno y mueren con un código de salida.",
        ],
      },
      {
        kind: "h",
        text: "Dónde corre",
      },
      {
        kind: "p",
        text: "En servidores es el paisaje habitual. En el escritorio convive con Windows y macOS. Android usa el núcleo Linux, pero no el espacio de usuario GNU. También está en routers, televisores y la mayoría de las supercomputadoras.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "macOS se parece en la terminal porque desciende de Unix, no porque sea Linux. Varios comandos son BSD y no GNU: las opciones largas y algunos flags cambian. En Windows, el camino habitual para este manual es WSL.",
      },
      {
        kind: "h",
        text: "Libre no significa «sin mantenimiento»",
      },
      {
        kind: "p",
        text: "El núcleo se publica bajo la GPL: puedes estudiarlo, modificarlo y redistribuirlo, con la obligación de compartir esas modificaciones si distribuyes el resultado. Las distros añaden sus propias licencias, repositorios y, a veces, firmware o controladores que no son libres. «Linux» no garantiza que todo lo que arranca en la máquina sea software libre.",
      },
    ],
  },
  {
    id: "terminal",
    title: "El terminal",
    name: "TERMINAL",
    section: "1",
    group: "manual",
    blurb: "Terminal, emulador, consola y shell no son sinónimos. El prompt es la frontera entre tú y el sistema.",
    related: ["shell", "comandos", "archivos"],
    blocks: [
      {
        kind: "h",
        text: "Cuatro nombres",
      },
      {
        kind: "kv",
        rows: [
          { k: "Terminal", v: "Históricamente, el aparato. Hoy, la sesión de texto." },
          { k: "Emulador", v: "La ventana: GNOME Terminal, Kitty, Alacritty, Konsole, xterm." },
          { k: "Consola", v: "Las terminales virtuales del núcleo. Ctrl+Alt+F3 sale del gráfico." },
          { k: "Shell", v: "El programa que lee órdenes: bash, zsh, fish. Bash es el habitual." },
        ],
      },
      {
        kind: "h",
        text: "Anatomía del prompt",
      },
      {
        kind: "p",
        text: "meow@manual:~/distros$ se lee así: usuario meow, máquina manual, directorio ~/distros, y $ porque no eres root. Si vieras #, la shell está como administrador. ~ es tu carpeta personal, casi siempre /home/meow.",
      },
      {
        kind: "h",
        text: "Cómo se escribe una orden",
      },
      {
        kind: "p",
        text: "orden -o --opcion-larga argumento. Las opciones cortas se agrupan: ls -la es ls -l -a. Lo que escribas después de la orden son argumentos. El espacio separa. Si el nombre tiene espacios, va entre comillas.",
      },
      {
        kind: "h",
        text: "Teclas que importan",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "Tab", desc: "Completa órdenes, rutas y, a veces, opciones." },
          { cmd: "Ctrl+C", desc: "Interrumpe el proceso (SIGINT). En la terminal no es copiar." },
          { cmd: "Ctrl+Shift+C", desc: "Copiar, en muchos emuladores. Pegar suele ser Ctrl+Shift+V." },
          { cmd: "Ctrl+D", desc: "Fin de archivo. En una shell vacía, cierra la sesión." },
          { cmd: "Ctrl+L", desc: "Limpia la pantalla. Equivale a clear." },
          { cmd: "Ctrl+R", desc: "Busca hacia atrás en el historial." },
          { cmd: "Ctrl+A / Ctrl+E", desc: "Inicio y fin de la línea, en el modo emacs de bash." },
          { cmd: "Ctrl+Z", desc: "Suspende el proceso. fg lo devuelve al frente." },
        ],
      },
      {
        kind: "h",
        text: "Dónde pedir ayuda",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "man ls", desc: "El manual de la orden. q sale. /texto busca." },
          { cmd: "man man", desc: "Cómo está organizado el propio manual." },
          { cmd: "man -k copia", desc: "Busca páginas cuya descripción menciona la palabra. Es apropos." },
          { cmd: "ls --help", desc: "Resumen rápido. No todas las órdenes lo tienen igual de completo." },
        ],
      },
      {
        kind: "kv",
        rows: [
          { k: "1", v: "Órdenes de usuario: ls, bash, ssh." },
          { k: "5", v: "Formatos de archivo: fstab, os-release, passwd." },
          { k: "7", v: "Conceptos: hier, signal, operator." },
          { k: "8", v: "Administración: systemctl, mount, useradd." },
        ],
      },
      {
        kind: "note",
        tone: "tip",
        text: "man 5 passwd y man 1 passwd son páginas distintas. El número elige la sección cuando el nombre se repite.",
      },
    ],
  },
  {
    id: "elegir",
    title: "Elegir distribución",
    name: "ELEGIR",
    section: "7",
    group: "manual",
    blurb: "No hay una distro correcta. Hay un compromiso entre novedad, estabilidad, aprendizaje y para qué es la máquina.",
    related: ["ubuntu", "debian", "fedora", "arch", "redhat"],
    blocks: [
      {
        kind: "p",
        text: "Todas las de este manual pueden dejarte un escritorio y una terminal. Cambian el ritmo de las actualizaciones, quién empaqueta el software, qué tan cerca estás del escritorio «de fábrica» del entorno gráfico, y cuánta configuración viene hecha.",
      },
      {
        kind: "h",
        text: "Una frase por familia",
      },
      {
        kind: "kv",
        rows: [
          { k: "Ubuntu", v: "La más documentada para escritorio. Apt y GNOME con identidad propia." },
          { k: "Linux Mint", v: "Escritorio clásico sobre Ubuntu LTS, pensado para quien viene de Windows." },
          { k: "Debian", v: "Base estable y sobria. Muchas otras distros se construyen encima." },
          { k: "Fedora", v: "Lo reciente de GNOME, Wayland y SELinux, cerca de Red Hat." },
          { k: "Red Hat", v: "Empresa y servidores de vida larga. La estación de trabajo usa GNOME." },
          { k: "openSUSE", v: "YaST para administrar, zypper para paquetes, KDE muy cuidado." },
          { k: "Arch", v: "Rolling release. Tú montas el sistema. El wiki es parte del producto." },
          { k: "Alpine", v: "Mínima, musl y OpenRC. Brilla en contenedores, no en el portátil de casa." },
        ],
      },
      {
        kind: "h",
        text: "Tres preguntas",
      },
      {
        kind: "ul",
        items: [
          "¿Quieres que arranque usable el primer día, o quieres instalar cada pieza?",
          "¿Prefieres versiones congeladas durante años, o el software de esta semana?",
          "¿La máquina es un escritorio personal, un servidor, o una imagen de contenedor?",
        ],
      },
      {
        kind: "note",
        tone: "warn",
        text: "Cambiar de distro no te enseña Linux más rápido que usar una con atención. Los comandos de archivos, procesos y texto son los mismos. Lo que cambia es el gestor de paquetes, el instalador y el escritorio por defecto.",
      },
    ],
  },
  {
    id: "archivos",
    title: "Jerarquía de archivos",
    name: "HIER",
    section: "7",
    group: "sistema",
    blurb: "Una sola raíz, /, y un mapa bastante estable. La página real del sistema se llama hier(7).",
    related: ["permisos", "comandos", "terminal"],
    blocks: [
      {
        kind: "p",
        text: "No hay C: ni D:. Hay un árbol que empieza en /. Un disco nuevo se monta en alguna carpeta de ese árbol, por ejemplo /mnt/datos. Las rutas absolutas empiezan por /. Las relativas dependen de dónde estás.",
      },
      {
        kind: "h",
        text: "El mapa corto",
      },
      {
        kind: "kv",
        rows: [
          { k: "/bin, /usr/bin", v: "Órdenes. Hoy casi todo vive en /usr y /bin es un enlace." },
          { k: "/etc", v: "Configuración del sistema. Texto, no un registro opaco." },
          { k: "/home", v: "Carpetas personales. La tuya es ~." },
          { k: "/root", v: "Casa del administrador. No es lo mismo que /." },
          { k: "/tmp", v: "Temporal. Se vacía. No guardes nada que quieras conservar." },
          { k: "/var", v: "Datos que cambian: logs en /var/log, cachés, colas." },
          { k: "/proc y /sys", v: "Ventanas al núcleo. No son discos de verdad." },
          { k: "/dev", v: "Dispositivos: discos, terminales, null." },
          { k: "/opt, /usr/local", v: "Software aparte del que trae la distro." },
        ],
      },
      {
        kind: "h",
        text: "Rutas",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "pwd", desc: "Imprime el directorio actual." },
          { cmd: "cd /etc", desc: "Entra con ruta absoluta." },
          { cmd: "cd ..", desc: "Sube un nivel. . es el directorio actual." },
          { cmd: "cd", desc: "Sin argumentos, vuelve a ~." },
          { cmd: "cd -", desc: "Vuelve al directorio anterior." },
          { cmd: "ls -la ~", desc: "Lista tu casa, incluidos los ocultos (empiezan por punto)." },
        ],
      },
      {
        kind: "h",
        text: "Espacio",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "df -h", desc: "Espacio libre por sistema de archivos, en unidades legibles." },
          { cmd: "du -sh *", desc: "Cuánto ocupa cada cosa del directorio actual." },
          { cmd: "lsblk", desc: "Discos y particiones, en árbol." },
        ],
      },
      {
        kind: "note",
        tone: "tip",
        text: "Los nombres distinguen mayúsculas. Archivo y archivo son dos ficheros. Evita espacios y acentos en lo que vayan a manejar los scripts.",
      },
    ],
  },
  {
    id: "permisos",
    title: "Permisos y usuarios",
    name: "CHMOD",
    section: "1",
    group: "sistema",
    blurb: "Cada archivo tiene dueño, grupo y un modo de nueve bits. root no es un atajo: es otra identidad.",
    related: ["archivos", "shell", "paquetes"],
    blocks: [
      {
        kind: "p",
        text: "ls -l empieza con algo como -rw-r--r--. El primer carácter es el tipo (- archivo, d directorio, l enlace). Luego tres grupos: dueño, grupo, resto. r leer, w escribir, x ejecutar. En un directorio, x significa poder entrar.",
      },
      {
        kind: "h",
        text: "El número",
      },
      {
        kind: "p",
        text: "r vale 4, w vale 2, x vale 1. Se suman por grupo. 644 es rw-r--r--: el dueño lee y escribe, los demás solo leen. 755 es rwxr-xr-x: todos pueden ejecutarlo, solo el dueño lo modifica. 600 es un secreto: solo el dueño lee y escribe.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "chmod 644 notas.txt", desc: "Fija el modo en octal." },
          { cmd: "chmod u+x script.sh", desc: "Añade ejecución solo al dueño." },
          { cmd: "chown meow:meow archivo", desc: "Cambia dueño y grupo. Suele exigir sudo." },
          { cmd: "id", desc: "Tu uid, gid y grupos." },
          { cmd: "sudo orden", desc: "Ejecuta esa orden como root, si la política lo permite." },
          { cmd: "su -", desc: "Abre una sesión de login de root. No todas las distros le ponen contraseña." },
        ],
      },
      {
        kind: "h",
        text: "sudo no es decoración",
      },
      {
        kind: "p",
        text: "sudo pregunta tu contraseña, no la de root, y durante unos minutos no vuelve a pedirla en esa terminal. Quien está en el grupo sudo (Ubuntu, Debian) o wheel (Fedora, Arch, RHEL) puede administrar. El resto del sistema no debería vivir dentro de sudo.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "chmod 777 y curl … | sudo bash son dos formas rápidas de arrepentirse. El primero abre el archivo a todo el mundo. El segundo ejecuta como root un texto que acabas de bajar.",
      },
    ],
  },
  {
    id: "comandos",
    title: "Catálogo de comandos",
    name: "COMANDOS",
    section: "1",
    group: "sistema",
    blurb: "Las órdenes que se repiten en cualquier distro. El gestor de paquetes no: ese cambia, y tiene página propia.",
    related: ["texto", "procesos", "archivos", "paquetes"],
    blocks: [
      {
        kind: "h",
        text: "Moverse y mirar",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "pwd", desc: "Dónde estás." },
          { cmd: "ls", desc: "Nombres del directorio." },
          { cmd: "ls -la", desc: "Largo, con ocultos, tamaños y permisos." },
          { cmd: "tree -L 2", desc: "Árbol, si el paquete tree está instalado." },
          { cmd: "file foto.jpg", desc: "Qué es, mirando el contenido y no solo la extensión." },
          { cmd: "stat archivo", desc: "Tamaño, fechas, inode y modo." },
        ],
      },
      {
        kind: "h",
        text: "Crear y borrar",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "mkdir proyectos", desc: "Crea un directorio." },
          { cmd: "mkdir -p a/b/c", desc: "Crea toda la ruta de una vez." },
          { cmd: "touch notas.txt", desc: "Crea un archivo vacío o le actualiza la fecha." },
          { cmd: "cp origen destino", desc: "Copia. Con -r, copia directorios." },
          { cmd: "mv origen destino", desc: "Mueve o renombra. No hay deshacer." },
          { cmd: "rm archivo", desc: "Borra. No pasa por una papelera." },
          { cmd: "rm -r carpeta", desc: "Borra el árbol. Revísalo antes de añadir -f." },
          { cmd: "ln -s /ruta/real enlace", desc: "Enlace simbólico: un acceso directo." },
        ],
      },
      {
        kind: "h",
        text: "Leer texto",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat archivo", desc: "Vuelca el archivo entero. Bien para cosas cortas." },
          { cmd: "less archivo", desc: "Paginador. q sale, / busca. Mejor que cat en logs." },
          { cmd: "head -n 20 archivo", desc: "Las primeras líneas." },
          { cmd: "tail -n 50 archivo", desc: "Las últimas." },
          { cmd: "tail -f /var/log/syslog", desc: "Sigue el archivo mientras crece. Ctrl+C corta." },
        ],
      },
      {
        kind: "h",
        text: "Encontrar",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "which bash", desc: "Qué binario ejecutaría la shell." },
          { cmd: "type ls", desc: "Si es orden externa, alias o función." },
          { cmd: "find . -name '*.conf'", desc: "Busca por nombre desde aquí." },
          { cmd: "find . -type d -name src", desc: "Solo directorios." },
        ],
      },
      {
        kind: "note",
        tone: "tip",
        text: "rm, mv sobre un destino existente y un redireccionamiento con > no preguntan. ls del destino, antes, es la revisión barata.",
      },
    ],
  },
  {
    id: "texto",
    title: "Texto y tuberías",
    name: "GREP",
    section: "1",
    group: "sistema",
    blurb: "La shell vale porque los programas se hablan por texto. La tubería es ese acuerdo.",
    related: ["comandos", "shell", "terminal"],
    blocks: [
      {
        kind: "p",
        text: "Cada proceso tiene una entrada estándar (stdin), una salida (stdout) y una salida de errores (stderr). | conecta el stdout de la izquierda con el stdin de la derecha. > escribe stdout en un archivo y lo vacía antes. >> añade al final. 2> separa los errores.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "ls -la > lista.txt", desc: "Guarda la lista. El archivo queda reemplazado." },
          { cmd: "echo hola >> notas.txt", desc: "Añade una línea." },
          { cmd: "ls /no-existe 2> errores.txt", desc: "El aviso va al archivo; la pantalla queda limpia." },
          { cmd: "dmesg | less", desc: "Página una salida larga." },
          { cmd: "grep -Rni 'Listen' /etc", desc: "Busca texto, recursivo, con número de línea, sin mirar mayúsculas." },
          { cmd: "grep -v '^#' archivo", desc: "Quita las líneas que empiezan por #." },
          { cmd: "wc -l archivo", desc: "Cuenta líneas." },
          { cmd: "sort lista | uniq -c", desc: "Agrupa repetidos y los cuenta. uniq exige entrada ordenada." },
          { cmd: "cut -d: -f1 /etc/passwd", desc: "El primer campo, separando por dos puntos." },
        ],
      },
      {
        kind: "h",
        text: "sed y awk, lo justo",
      },
      {
        kind: "p",
        text: "sed edita un flujo línea a línea. awk trata columnas. No hace falta dominarlos para vivir en la terminal, pero estas dos formas aparecen todo el tiempo.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "sed 's/foo/bar/g' archivo", desc: "Sustituye en la salida. No toca el archivo." },
          { cmd: "sed -i.bak 's/foo/bar/g' archivo", desc: "Edita en el sitio y deja una copia .bak. El -i cambia entre GNU y BSD." },
          { cmd: "awk '{print $1}' archivo", desc: "Imprime la primera columna, separada por espacios." },
        ],
      },
      {
        kind: "note",
        tone: "warn",
        text: "Un | no es un archivo. Si la orden de la derecha no lee stdin y solo mira sus argumentos, la tubería no hace lo que esperas. grep y less sí leen stdin; rm no.",
      },
    ],
  },
  {
    id: "procesos",
    title: "Procesos",
    name: "PS",
    section: "1",
    group: "sistema",
    blurb: "Un proceso es un programa en marcha, con pid, dueño y un padre. Matarlo es enviar una señal, no borrarlo.",
    related: ["permisos", "shell", "redhat"],
    blocks: [
      {
        kind: "cmds",
        items: [
          { cmd: "ps aux", desc: "Foto de los procesos. aux es el estilo BSD, muy usado." },
          { cmd: "ps -ef", desc: "La misma idea, al estilo System V." },
          { cmd: "top", desc: "Vista viva. q sale. htop es más cómodo si está instalado." },
          { cmd: "pstree -p", desc: "Quién es hijo de quién." },
          { cmd: "jobs", desc: "Tareas de esta shell, en segundo plano o suspendidas." },
          { cmd: "fg", desc: "Trae al frente la última tarea suspendida." },
          { cmd: "comando &", desc: "Lo arranca en segundo plano. La shell no espera." },
        ],
      },
      {
        kind: "h",
        text: "Señales",
      },
      {
        kind: "kv",
        rows: [
          { k: "SIGTERM 15", v: "La educada. Pide que termine. Es la de kill sin número." },
          { k: "SIGINT 2", v: "La de Ctrl+C." },
          { k: "SIGKILL 9", v: "El núcleo lo corta ya. No da tiempo a guardar nada." },
          { k: "SIGHUP 1", v: "La terminal se cerró. Muchos demonios la usan para releer la config." },
        ],
      },
      {
        kind: "cmds",
        items: [
          { cmd: "kill PID", desc: "Manda TERM a ese número." },
          { cmd: "kill -9 PID", desc: "KILL. Úsalo cuando TERM no bastó, no como costumbre." },
          { cmd: "killall nombre", desc: "Por nombre de proceso. Confirma que es el que crees." },
        ],
      },
      {
        kind: "h",
        text: "systemd, la versión corta",
      },
      {
        kind: "p",
        text: "En Ubuntu, Debian, Fedora, Arch, RHEL, openSUSE y Mint, los servicios de fondo los lleva systemd. Alpine no: allí es OpenRC. Una unidad es un servicio, un montaje, un temporizador.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "systemctl status ssh", desc: "Si está activo, y las últimas líneas de log." },
          { cmd: "systemctl --user status", desc: "Unidades de tu sesión, no del sistema." },
          { cmd: "sudo systemctl restart nginx", desc: "Reinicia un servicio. enable lo deja al arranque." },
          { cmd: "journalctl -u nginx -e", desc: "El registro de esa unidad. -e salta al final." },
        ],
      },
      {
        kind: "note",
        tone: "warn",
        text: "systemctl enable no arranca el servicio ahora mismo: lo programa para el próximo arranque. start lo arranca ahora. enable --now hace las dos cosas.",
      },
    ],
  },
  {
    id: "red",
    title: "Red y SSH",
    name: "SSH",
    section: "1",
    group: "sistema",
    blurb: "Ver la interfaz, probar un camino y entrar a otra máquina. Lo mínimo antes de abrir un puerto al mundo.",
    related: ["procesos", "permisos", "paquetes"],
    blocks: [
      {
        kind: "h",
        text: "En esta máquina",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "ip a", desc: "Interfaces y direcciones. ifconfig es el antepasado." },
          { cmd: "ip r", desc: "La tabla de rutas. Mira la línea default." },
          { cmd: "ping -c 4 1.1.1.1", desc: "Cuatro ecos. Si el nombre falla y la IP no, el problema es DNS." },
          { cmd: "resolvectl status", desc: "Qué DNS usa systemd-resolved, cuando la distro lo trae." },
          { cmd: "ss -tulpn", desc: "Quién escucha, en qué puerto. Puede pedir sudo para ver el proceso." },
        ],
      },
      {
        kind: "h",
        text: "Hablar con otra máquina",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "curl -I https://ejemplo.com", desc: "Solo las cabeceras HTTP." },
          { cmd: "curl -fsSL URL -o archivo", desc: "Descarga. No lo pipes a un shell sin leerlo." },
          { cmd: "ssh meow@servidor", desc: "Sesión remota. La primera vez pide confirmar la clave del host." },
          { cmd: "ssh -p 2222 meow@servidor", desc: "Si el SSH no está en el puerto 22." },
          { cmd: "scp archivo meow@servidor:~", desc: "Copia un archivo por SSH." },
          { cmd: "scp -r carpeta meow@servidor:~/bak", desc: "Copia un directorio." },
        ],
      },
      {
        kind: "p",
        text: "La identidad cómoda es una clave, no una contraseña repetida. ssh-keygen crea el par en ~/.ssh/. La pública (extension .pub) se instala en el servidor, en ~/.ssh/authorized_keys. La privada no se copia a ningún sitio.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "ssh-keygen -t ed25519", desc: "Crea una clave moderna. La frase de paso no es opcional si la máquina se mueve." },
          { cmd: "ssh-copy-id meow@servidor", desc: "Instala tu pública en el servidor." },
        ],
      },
      {
        kind: "note",
        tone: "tip",
        text: "rsync -av --dry-run origen/ destino/ enseña qué copiaría, sin copiar. Quitar --dry-run lo hace de verdad. La barra final en origen cambia el significado: copia el contenido, no la carpeta.",
      },
    ],
  },
  {
    id: "paquetes",
    title: "Paquetes",
    name: "PAQUETES",
    section: "8",
    group: "sistema",
    blurb: "La distro no se administra bajando instaladores. Se administra con el gestor de su familia.",
    related: ["ubuntu", "fedora", "arch", "alpine"],
    blocks: [
      {
        kind: "p",
        text: "Un paquete es un archivo más metadatos: versión, dependencias y archivos que posee. El gestor resuelve el árbol, lo descarga de los repositorios de la distro y lo registra. Mezclar instaladores sueltos con el gestor es la forma habitual de dejar el sistema a medias.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Debian, Ubuntu, Mint", v: "apt por encima de dpkg." },
          { k: "Fedora, RHEL", v: "dnf por encima de rpm. yum es el nombre viejo." },
          { k: "Arch", v: "pacman. El AUR no es un repositorio oficial." },
          { k: "openSUSE", v: "zypper por encima de rpm." },
          { k: "Alpine", v: "apk. Otra libc, otro mundo de binarios." },
        ],
      },
      {
        kind: "h",
        text: "El mismo gesto, cinco sintaxis",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "sudo apt update && sudo apt upgrade", desc: "Refresca índices y aplica actualizaciones en la familia Debian." },
          { cmd: "sudo dnf upgrade", desc: "Actualiza en Fedora y RHEL. dnf ya refresca metadatos." },
          { cmd: "sudo pacman -Syu", desc: "Sincroniza y actualiza Arch. El sistema se mueve entero." },
          { cmd: "sudo zypper update", desc: "Actualiza paquetes en Leap. En Tumbleweed el gesto es zypper dup." },
          { cmd: "sudo apk update && sudo apk upgrade", desc: "Índices y actualización en Alpine." },
        ],
      },
      {
        kind: "h",
        text: "Flatpak, Snap y el paquete nativo",
      },
      {
        kind: "p",
        text: "Flatpak y Snap empaquetan la aplicación con más de su entorno, y se actualizan por otro canal. Ubuntu empuja Snap, incluso para algunos programas que parecen «del sistema». Linux Mint lo desactiva. Fedora se lleva mejor con Flatpak. El paquete nativo sigue siendo el que mejor se integra con la versión de bibliotecas de esa distro.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "En Arch, pacman -Sy sin la u deja los índices por delante de los paquetes instalados. La siguiente instalación puede mezclar versiones y romper dependencias. El comando normal es pacman -Syu.",
      },
    ],
  },
  {
    id: "shell",
    title: "La shell",
    name: "BASH",
    section: "1",
    group: "sistema",
    blurb: "Bash no es solo el prompt. Es un lenguaje pequeño para repetir sin equivocarte de memoria.",
    related: ["terminal", "texto", "permisos"],
    blocks: [
      {
        kind: "p",
        text: "Un script es un archivo de texto con permiso de ejecución, o pasado como argumento a bash. La primera línea, el shebang, dice quién debe interpretarlo.",
      },
      {
        kind: "pre",
        text: "#!/usr/bin/env bash\nset -euo pipefail\n\nnombre=\"$1\"\nif [[ -z \"$nombre\" ]]; then\n  echo \"uso: $0 archivo\" >&2\n  exit 1\nfi\n\nfor n in {1..3}; do\n  echo \"paso $n: $nombre\"\ndone",
      },
      {
        kind: "h",
        text: "Lo que ese ejemplo ya usa",
      },
      {
        kind: "ul",
        items: [
          "set -euo pipefail: sal ante un error, ante una variable vacía, y ante un fallo dentro de una tubería.",
          "$1 es el primer argumento. $0 es el nombre del script.",
          "Las comillas dobles conservan el valor y evitan que un espacio parta el argumento. Las simples no expanden variables.",
          "[[ ]] es la prueba de bash. [ ] es la antigua, más frágil.",
          "exit 1 avisa al que llamó que algo falló. 0 es éxito. $? guarda el código de la última orden.",
        ],
      },
      {
        kind: "h",
        text: "Entorno",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "echo \"$PATH\"", desc: "Dónde busca la shell los ejecutables, en orden." },
          { cmd: "export EDITOR=nano", desc: "Deja una variable para los procesos hijos." },
          { cmd: "alias ll='ls -la'", desc: "Un atajo de esta sesión. Para siempre, va en ~/.bashrc." },
          { cmd: "source ~/.bashrc", desc: "Vuelve a leer la configuración sin cerrar la terminal." },
        ],
      },
      {
        kind: "p",
        text: "~/.bashrc se lee en shells interactivas. ~/.bash_profile o ~/.profile entran en el login. Las distros encadenan uno con otro de formas distintas: si un export «no aplica», mira cuál de los dos se está leyendo.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "chmod u+x script.sh y luego ./script.sh. Sin el ./, la shell busca en PATH y no en el directorio actual. Es a propósito.",
      },
    ],
  },
  {
    id: "graficos",
    title: "Entorno gráfico",
    name: "WAYLAND",
    section: "7",
    group: "sistema",
    blurb: "El escritorio no es el núcleo. Es una pila: sesión, compositor, entorno o gestor de ventanas.",
    related: ["ubuntu", "fedora", "arch", "mint"],
    blocks: [
      {
        kind: "p",
        text: "Cuando la máquina muestra ventanas, el núcleo sigue debajo (con el controlador de vídeo) y encima hay un compositor. Durante años ese sitio lo ocupó X11, el sistema de ventanas X.Org. Wayland es el reemplazo: el compositor es el servidor, y cada aplicación dibuja en su superficie. En un escritorio nuevo, GNOME y KDE Plasma arrancan en Wayland salvo que elijas la sesión X11.",
      },
      {
        kind: "h",
        text: "Piezas",
      },
      {
        kind: "kv",
        rows: [
          { k: "Display manager", v: "La pantalla de login: GDM, SDDM, LightDM, greetd." },
          { k: "Entorno (DE)", v: "Escritorio completo: panel, ajustes, archivos, sesión." },
          { k: "Gestor de ventanas", v: "Solo coloca ventanas. i3 y sway no traen un escritorio entero." },
          { k: "Kit de herramientas", v: "GTK en GNOME y Xfce. Qt en KDE Plasma." },
        ],
      },
      {
        kind: "h",
        text: "Escritorios que vas a ver",
      },
      {
        kind: "ul",
        items: [
          "GNOME: una vista de actividades, pocos iconos en el escritorio, búsqueda como lanzador. Fedora lo trae casi sin cambios. Ubuntu lo viste con el tema Yaru y un dock.",
          "KDE Plasma: panel clásico, mucho ajuste visible, bandeja, widgets. Es ciudadano de primera en openSUSE y en el spin de Fedora.",
          "Cinnamon: menú, panel y bandeja al estilo de un escritorio de los años del escritorio tradicional. Lo hace Linux Mint.",
          "Xfce: ligero, paneles y un gestor de archivos claro. Aparece en Xubuntu y como opción sobria en Debian y Alpine.",
          "Sway y Hyprland: mosaico sobre Wayland. Hyprland es común entre quien monta Arch a mano. No son un DE.",
        ],
      },
      {
        kind: "h",
        text: "Volver al texto",
      },
      {
        kind: "p",
        text: "Ctrl+Alt+F3 abre una consola virtual del núcleo. El gráfico suele quedar en F1 o F2, según la distro. Inicias sesión con tu usuario, trabajas, y vuelves con la tecla de función correspondiente. Sirve cuando el escritorio no arranca y la máquina sí.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "echo $XDG_SESSION_TYPE dice wayland o x11 en la sesión actual. No hace falta adivinarlo por el aspecto.",
      },
    ],
  },
];
