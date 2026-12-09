<?xml version='1.0' encoding='utf-8'?>
<!DOCTYPE TS>
<TS version="2.1" language="en_US">
<context>
    <name>AboutDialog</name>
    <message>
        <location filename="../ui/about.py" line="59" />
        <source>Acerca de {app_name}</source>
        <translation>About {app_name}</translation>
    </message>
    <message>
        <location filename="../ui/about.py" line="65" />
        <source>Instalador gráfico para CuerdOS GNU/Linux.</source>
        <translation>Graphical installer for CuerdOS GNU/Linux.</translation>
    </message>
    <message>
        <location filename="../ui/about.py" line="67" />
        <source>Versión</source>
        <translation>Version</translation>
    </message>
    <message>
        <location filename="../ui/about.py" line="68" />
        <source>Licencia</source>
        <translation>License</translation>
    </message>
    <message>
        <location filename="../ui/about.py" line="69" />
        <source>Autores</source>
        <translation>Authors</translation>
    </message>
    <message>
        <location filename="../ui/about.py" line="165" />
        <source>Visitar página web</source>
        <translation>Visit website</translation>
    </message>
    <message>
        <location filename="../ui/about.py" line="172" />
        <source>Cerrar</source>
        <translation>Close</translation>
    </message>
</context>
<context>
    <name>AutoPartDialog</name>
    <message>
        <location filename="../ui/partition_editor.py" line="267" />
        <source>Particionado automático</source>
        <translation>Automatic partitioning</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="274" />
        <source>Se borrará el disco elegido y se crearán dos particiones: EFI (1 GiB; 2 GiB con GPU NVIDIA) y raíz (el resto). Podrás ajustarlo después. No se modifica nada hasta que inicies la instalación.</source>
        <translation>The chosen disk will be erased and two partitions created: EFI (1 GiB; 2 GiB with an NVIDIA GPU) and root (the rest). You can adjust it afterwards. Nothing is changed until you start the installation.</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="284" />
        <source>(en uso)</source>
        <translation>(in use)</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="293" />
        <source>Disco:</source>
        <translation>Disk:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="294" />
        <source>Sistema de archivos:</source>
        <translation>File system:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="295" />
        <source>ATENCIÓN: se borrará TODO el contenido de ese disco.</source>
        <translation>WARNING: ALL data on that disk will be erased.</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="298" />
        <source>Particionar</source>
        <translation>Partition</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="301" />
        <source>Cancelar</source>
        <translation>Cancel</translation>
    </message>
</context>
<context>
    <name>CompletionPage</name>
    <message>
        <location filename="../ui/completion.py" line="101" />
        <source>Instalación completada</source>
        <translation>Installation completed</translation>
    </message>
    <message>
        <location filename="../ui/completion.py" line="102" />
        <source>¡Bienvenido a CuerdOS!</source>
        <translation>Welcome to CuerdOS!</translation>
    </message>
    <message>
        <location filename="../ui/completion.py" line="105" />
        <source>Tu sistema ha sido instalado correctamente.
Haz clic en 'Reiniciar' para completar el proceso.</source>
        <translation>Your system has been installed correctly.
Click 'Restart' to complete the process.</translation>
    </message>
    <message>
        <location filename="../ui/completion.py" line="1" />
        <source>Retira el medio de instalación</source>
        <translation>Remove the installation media</translation>
    </message>
    <message>
        <location filename="../ui/completion.py" line="1" />
        <source>Extrae el USB o DVD antes de que el equipo vuelva a arrancar.</source>
        <translation>Take out the USB drive or DVD before the computer starts again.</translation>
    </message>
    <message>
        <location filename="../ui/completion.py" line="1" />
        <source>Reinicia el equipo</source>
        <translation>Restart the computer</translation>
    </message>
    <message>
        <location filename="../ui/completion.py" line="1" />
        <source>El sistema arrancará desde el disco donde lo instalaste.</source>
        <translation>The system will boot from the disk where you installed it.</translation>
    </message>
    <message>
        <location filename="../ui/completion.py" line="1" />
        <source>Inicia sesión</source>
        <translation>Sign in</translation>
    </message>
    <message>
        <location filename="../ui/completion.py" line="1" />
        <source>Entra con el usuario que creaste durante la instalación.</source>
        <translation>Log in with the user you created during installation.</translation>
    </message>
</context>
<context>
    <name>DisksPage</name>
    <message>
        <location filename="../ui/disks.py" line="291" />
        <source>Sistema de archivos:</source>
        <translation>File system:</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="292" />
        <source>Resumen</source>
        <translation>Summary</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="294" />
        <source>Pto. de montaje</source>
        <translation>Mount pt.</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="294" />
        <source>Sistema</source>
        <translation>System</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="297" />
        <source>Crea un contenedor cifrado en la partición raíz. Se pedirá la frase al arrancar el equipo.

Todo el sistema (incluido /home) vivirá dentro del contenedor cifrado, sin usar las particiones Home/Swap separadas. El swap lo cubre zram de serie. Recomendación: frase larga (12+ caracteres).</source>
        <translation>Creates an encrypted container on the root partition. The passphrase will be asked at boot.

The whole system (including /home) lives inside the encrypted container, without separate Home/Swap partitions. Swap is covered by zram out of the box. Recommendation: long passphrase (12+ characters).</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="304" />
        <source>Cifrar partición raíz (LUKS2)</source>
        <translation>Encrypt root partition (LUKS2)</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="305" />
        <source>Frase de cifrado:</source>
        <translation>Encryption passphrase:</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="306" />
        <source>Repetir frase:</source>
        <translation>Repeat passphrase:</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="333" />
        <source>Introduce y confirma la frase de cifrado LUKS.</source>
        <translation>Enter and confirm the LUKS encryption passphrase.</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="336" />
        <source>Las frases de cifrado no coinciden.</source>
        <translation>The encryption passphrases do not match.</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="339" />
        <source>La frase no puede empezar ni terminar con espacios y debe tener al menos 4 caracteres.</source>
        <translation>The passphrase cannot start or end with spaces and must be at least 4 characters long.</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="287" />
        <source>Dónde instalar CuerdOS</source>
        <translation>Where to install CuerdOS</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="288" />
        <source>Instalación rápida</source>
        <translation>Quick install</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="289" />
        <source>Manual</source>
        <translation>Manual</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="236" />
        <source>Elige el disco y CuerdOS creará automáticamente las particiones (EFI y raíz). Opcionalmente puedes cifrar el sistema con LUKS.</source>
        <translation>Choose the disk and CuerdOS will automatically create the partitions (EFI and root). Optionally, you can encrypt the system with LUKS.</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="241" />
        <source>Crea, borra y asigna las particiones como prefieras: nada se escribe en el disco hasta que inicies la instalación. También puedes usar el particionado automático o KDE Partition Manager.</source>
        <translation>Create, delete and assign partitions as you like: nothing is written to the disk until you start the installation. You can also use automatic partitioning or KDE Partition Manager.</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="290" />
        <source>Disco donde instalar:</source>
        <translation>Disk to install on:</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="352" />
        <source>(en uso)</source>
        <translation>(in use)</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="258" />
        <source>ATENCIÓN: se borrará TODO el contenido de {disk}. No se modificará nada hasta que inicies la instalación.</source>
        <translation>WARNING: ALL content on {disk} will be erased. Nothing is changed until you start the installation.</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="262" />
        <source>No se ha detectado ningún disco libre donde instalar.</source>
        <translation>No free disk was detected to install on.</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="251" />
        <source>Resto del disco</source>
        <translation>Rest of the disk</translation>
    </message>
    <message>
        <location filename="../ui/disks.py" line="294" />
        <source>Tamaño</source>
        <translation>Size</translation>
    </message>
</context>
<context>
    <name>InstallWin</name>
    <message>
        <location filename="../ui/install_win.py" line="192" />
        <location filename="../ui/install_win.py" line="335" />
        <source>Bienvenida</source>
        <translation>Welcome</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="197" />
        <location filename="../ui/install_win.py" line="340" />
        <source>Instalación</source>
        <translation>Installation</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="328" />
        <source>Atrás</source>
        <translation>Back</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="362" />
        <source>Ocultar log</source>
        <translation>Hide log</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="362" />
        <source>Mostrar log</source>
        <translation>Show log</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="375" />
        <source>  Nueva tabla {kind} en {disk} (se borra todo el disco)</source>
        <translation>  New {kind} table on {disk} (whole disk is erased)</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="378" />
        <source>  Eliminar {dev}</source>
        <translation>  Delete {dev}</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="380" />
        <source>sin usar</source>
        <translation>unused</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="381" />
        <source>  Crear {dev}  ({size} MiB)  →  {what}</source>
        <translation>  Create {dev}  ({size} MiB)  →  {what}</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="404" />
        <source>Se van a MODIFICAR las tablas de particiones:</source>
        <translation>The partition tables are going to be MODIFIED:</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="408" />
        <source>Se van a FORMATEAR las siguientes particiones y se perderán sus datos:</source>
        <translation>The following partitions will be FORMATTED and their data will be lost:</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="411" />
        <source>La partición raíz se cifrará con LUKS2.</source>
        <translation>The root partition will be encrypted with LUKS2.</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="412" />
        <source>¿Continuar con la instalación?</source>
        <translation>Continue with the installation?</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="415" />
        <source>Confirmar instalación</source>
        <translation>Confirm installation</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="554" />
        <source>¿Salir del instalador?</source>
        <translation>Exit the installer?</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="555" />
        <source>¿Estás seguro de que deseas salir? La instalación no ha finalizado.</source>
        <translation>Are you sure you want to exit? The installation has not finished.</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="324" />
        <source>Instalador Kron</source>
        <translation>Kron Installer</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="326" />
        <source>(Modo demo)</source>
        <translation>(Demo mode)</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="329" />
        <location filename="../ui/install_win.py" line="511" />
        <source>Siguiente</source>
        <translation>Next</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="434" />
        <source>Pulsa otra vez para instalar</source>
        <translation>Press again to install</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="491" />
        <source>Instalar</source>
        <translation>Install</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="496" />
        <location filename="../ui/install_win.py" line="502" />
        <source>Reiniciar</source>
        <translation>Reboot</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="198" />
        <location filename="../ui/install_win.py" line="341" />
        <source>Finalización</source>
        <translation>Completion</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="193" />
        <location filename="../ui/install_win.py" line="336" />
        <source>Configuración regional</source>
        <translation>Regional settings</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="194" />
        <location filename="../ui/install_win.py" line="337" />
        <source>Canal de software</source>
        <translation>Software channel</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="195" />
        <location filename="../ui/install_win.py" line="338" />
        <source>Usuario</source>
        <translation>User</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="196" />
        <location filename="../ui/install_win.py" line="339" />
        <source>Dónde instalar CuerdOS</source>
        <translation>Where to install CuerdOS</translation>
    </message>
    <message>
        <location filename="../ui/install_win.py" line="397" />
        <source>Se BORRARÁ TODO el contenido del disco {disk} y se creará el particionado automático:</source>
        <translation>ALL content on disk {disk} will be ERASED and automatic partitioning will be created:</translation>
    </message>
</context>
<context>
    <name>InstallWorker</name>
    <message>
        <location filename="../install/install_thread.py" line="229" />
        <source>Error al escribir la configuración: {e}</source>
        <translation>Error writing the configuration: {e}</translation>
    </message>
    <message>
        <location filename="../install/install_thread.py" line="243" />
        <source>Error al escribir el plan de particionado: {e}</source>
        <translation>Error writing the partitioning plan: {e}</translation>
    </message>
    <message>
        <location filename="../install/install_thread.py" line="302" />
        <source>El instalador ha fallado. Mire en /tmp/installation.log.</source>
        <translation>The installer has failed. Check /tmp/installation.log.</translation>
    </message>
    <message>
        <location filename="../install/install_thread.py" line="306" />
        <source>Error crítico al ejecutar el backend: {e}</source>
        <translation>Critical error running the backend: {e}</translation>
    </message>
</context>
<context>
    <name>InstallationErrorPage</name>
    <message>
        <location filename="../ui/installation_error.py" line="100" />
        <source>Instalación fallida</source>
        <translation>Installation failed</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="101" />
        <source>La instalación no se pudo completar.</source>
        <translation>The installation could not be completed.</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="102" />
        <source>Se produjo el siguiente error:</source>
        <translation>The following error occurred:</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="103" />
        <source>El registro puede ayudar a diagnosticar el problema.</source>
        <translation>The log can help diagnose the problem.</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="104" />
        <source>Abrir log</source>
        <translation>Open log</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="105" />
        <source>Exportar log</source>
        <translation>Export log</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="121" />
        <location filename="../ui/installation_error.py" line="135" />
        <location filename="../ui/installation_error.py" line="150" />
        <source>El archivo de registro no está disponible.</source>
        <translation>The log file is not available.</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="142" />
        <source>No se pudo abrir el registro de instalación.</source>
        <translation>The installation log could not be opened.</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="155" />
        <source>Exportar registro de instalación</source>
        <translation>Export installation log</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="172" />
        <source>Registro exportado</source>
        <translation>Log exported</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="173" />
        <source>El registro se exportó correctamente.</source>
        <translation>The log was exported successfully.</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="113" />
        <source>Error desconocido</source>
        <translation>Unknown error</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="134" />
        <location filename="../ui/installation_error.py" line="149" />
        <source>Registro no disponible</source>
        <translation>Log unavailable</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="141" />
        <location filename="../ui/installation_error.py" line="166" />
        <source>Error</source>
        <translation>Error</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="1" />
        <source>Registro de instalación</source>
        <translation>Installation log</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="1" />
        <source>Copiar error</source>
        <translation>Copy error</translation>
    </message>
    <message>
        <location filename="../ui/installation_error.py" line="1" />
        <source>Copiado</source>
        <translation>Copied</translation>
    </message>
</context>
<context>
    <name>InstallationPage</name>
    <message>
        <location filename="../ui/installation.py" line="577" />
        <source>Realizando tareas del sistema...</source>
        <translation>Performing system tasks...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="553" />
        <source>Iniciando simulación (modo demo)...</source>
        <translation>Starting simulation (demo mode)...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="555" />
        <source>Iniciando motor de instalación (Root)...</source>
        <translation>Starting installation engine (Root)...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="587" />
        <source>Instalación</source>
        <translation>Installation</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="594" />
        <source>Descargando actualizaciones...</source>
        <translation>Downloading updates...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="595" />
        <source>Instalando actualizaciones...</source>
        <translation>Installing updates...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="611" />
        <source>Preparando instalación...</source>
        <translation>Preparing installation...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="590" />
        <source>Iniciando motor de instalación...</source>
        <translation>Starting installation engine...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="546" />
        <source>Registro de instalación iniciado</source>
        <translation>Installation log started</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="581" />
        <source>(Fase {0} de {1})</source>
        <translation>(Phase {0} of {1})</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="591" />
        <source>Creando sistemas de archivos...</source>
        <translation>Creating file systems...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="592" />
        <source>Copiando el sistema base...</source>
        <translation>Copying base system...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="593" />
        <source>Configurando idioma y zona horaria...</source>
        <translation>Configuring language and time zone...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="596" />
        <source>Configurando servidor de repositorios...</source>
        <translation>Configuring repository server...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="597" />
        <source>Configurando repositorios de software propietario.</source>
        <translation>Configuring proprietary software repositories.</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="598" />
        <source>Instalando controladores NVIDIA...</source>
        <translation>Installing NVIDIA drivers...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="599" />
        <source>Instalando microcódigos de Intel...</source>
        <translation>Installing Intel microcode...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="600" />
        <source>Creando usuarios y contraseñas...</source>
        <translation>Creating users and passwords...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="603" />
        <source>Eliminando paquetes seleccionados...</source>
        <translation>Removing selected packages...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="604" />
        <source>Finalizando instalación...</source>
        <translation>Finishing installation...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="605" />
        <source>Instalación completada correctamente</source>
        <translation>Installation completed successfully</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="613" />
        <location filename="../ui/installation.py" line="625" />
        <source>¡Instalación completada!</source>
        <translation>Installation completed!</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="615" />
        <location filename="../ui/installation.py" line="651" />
        <source>Error en la instalación</source>
        <translation>Installation error</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="627" />
        <source>✔ Instalación completada en {0}</source>
        <translation>✔ Installation completed in {0}</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="646" />
        <source>✖ La instalación falló tras {0}: {1}</source>
        <translation>✖ Installation failed after {0}: {1}</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="601" />
        <location filename="../ui/installation.py" line="602" />
        <source>Instalando el cargador de arranque...</source>
        <translation>Installing the bootloader...</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="196" />
        <source>Las bondades de CuerdOS</source>
        <translation>The best of CuerdOS</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="198" />
        <source>Un sistema rápido, ligero y estable, potenciado con las herramientas de CuerdOS y un kernel personalizado, con una apariencia amigable para ti. Instala y mantén tus programas con Yelena Software y fpm.</source>
        <translation>A fast, lightweight and stable system, powered by CuerdOS tools and a custom kernel, with a friendly look made for you. Install and maintain your programs with Yelena Software and fpm.</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="205" />
        <source>CuerdOS para artistas</source>
        <translation>CuerdOS for artists</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="207" />
        <source>Se adapta muy bien al diseño vectorial, la música, el dibujo, la fotografía y mucho más. Tu creatividad no tiene límites.</source>
        <translation>It adapts very well to vector design, music, drawing, photography and much more. Your creativity has no limits.</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="213" />
        <source>CuerdOS para jugadores</source>
        <translation>CuerdOS for gamers</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="215" />
        <source>Diseñado para jugar, desde los grandes títulos AAA hasta los clásicos de siempre.</source>
        <translation>Designed for gaming, from big AAA titles to all-time classics.</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="220" />
        <source>CuerdOS para la oficina</source>
        <translation>CuerdOS for the office</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="222" />
        <source>Muy funcional para armar presentaciones, documentos y cálculos, y mucho más para tu trabajo diario.</source>
        <translation>Very capable for putting together presentations, documents and spreadsheets, and much more for your daily work.</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="227" />
        <source>CuerdOS para la ciencia</source>
        <translation>CuerdOS for science</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="229" />
        <source>Una gran herramienta para estudiantes y para la ciencia de datos.</source>
        <translation>A great tool for students and for data science.</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="234" />
        <source>CuerdOS para desarrolladores</source>
        <translation>CuerdOS for developers</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="236" />
        <source>Ideal para crear y construir proyectos de alto calibre, con todo lo que necesitas a la mano.</source>
        <translation>Ideal for creating and building high-caliber projects, with everything you need at hand.</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="241" />
        <source>CuerdOS para Media Center</source>
        <translation>CuerdOS for Media Center</translation>
    </message>
    <message>
        <location filename="../ui/installation.py" line="243" />
        <source>Un sistema que puede convertirse en un centro multimedia para tus películas, series, música y fotos.</source>
        <translation>A system that can turn into a multimedia center for your movies, series, music and photos.</translation>
    </message>
</context>
<context>
    <name>InstallerConfigCollector</name>
    <message>
        <location filename="../install/config_collector.py" line="35" />
        <source>Error en contraseñas</source>
        <translation>Password error</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="36" />
        <source>Las contraseñas no coinciden o están vacías. Por favor, verifica los campos de contraseña.</source>
        <translation>The passwords do not match or are empty. Please check the password fields.</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="51" />
        <source>Nombre del equipo (hostname)</source>
        <translation>Hostname</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="52" />
        <source>Usuario (login)</source>
        <translation>Username (login)</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="53" />
        <source>Nombre completo</source>
        <translation>Full name</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="54" />
        <location filename="../install/config_collector.py" line="109" />
        <source>Contraseña del usuario</source>
        <translation>User password</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="55" />
        <location filename="../install/config_collector.py" line="110" />
        <source>Contraseña de root</source>
        <translation>Root password</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="61" />
        <source>Faltan datos</source>
        <translation>Missing data</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="62" />
        <source>Debes completar los siguientes campos:

- </source>
        <translation>You must complete the following fields:

- </translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="79" />
        <source>Hostname inválido</source>
        <translation>Invalid hostname</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="81" />
        <source>El nombre del equipo solo puede contener letras minusculas,
numeros y guiones, y no puede empezar ni terminar con un guion.</source>
        <translation>The hostname can only contain lowercase letters,
numbers and hyphens, and cannot start or end with a hyphen.</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="90" />
        <source>Usuario inválido</source>
        <translation>Invalid username</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="92" />
        <source>El nombre de usuario solo puede contener letras minusculas,
numeros, guiones y guiones bajos, y no puede contener espacios.</source>
        <translation>The username can only contain lowercase letters,
numbers, hyphens and underscores, and cannot contain spaces.</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="103" />
        <source>Nombre inválido</source>
        <translation>Invalid name</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="104" />
        <source>El nombre completo no puede contener el carácter ':'.</source>
        <translation>The full name cannot contain the ':' character.</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="115" />
        <source>Contraseña inválida</source>
        <translation>Invalid password</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="116" />
        <source>{label} no puede empezar ni terminar con espacios.</source>
        <translation>{label} cannot start or end with spaces.</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="123" />
        <source>Contraseña demasiado corta</source>
        <translation>Password too short</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="124" />
        <source>{label} debe tener al menos 4 caracteres.</source>
        <translation>{label} must be at least 4 characters long.</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="148" />
        <source>Error en el cifrado</source>
        <translation>Encryption error</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="161" />
        <location filename="../install/config_collector.py" line="198" />
        <source>Error</source>
        <translation>Error</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="162" />
        <source>Selecciona el disco donde instalar.</source>
        <translation>Select the disk to install on.</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="184" />
        <source>Particionado incompleto</source>
        <translation>Incomplete partitioning</translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="185" />
        <source>Corrige lo siguiente antes de instalar:

- </source>
        <translation>Fix the following before installing:

- </translation>
    </message>
    <message>
        <location filename="../install/config_collector.py" line="198" />
        <source>Error procesando datos: </source>
        <translation>Error processing data: </translation>
    </message>
</context>
<context>
    <name>LanguagePage</name>
    <message>
        <location filename="../ui/language.py" line="291" />
        <source>Configuración regional</source>
        <translation>Regional settings</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="293" />
        <source>Zona horaria:</source>
        <translation>Time zone:</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="294" />
        <source>Ciudad:</source>
        <translation>City:</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="295" />
        <source>Idioma:</source>
        <translation>Language:</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="296" />
        <source>Teclado:</source>
        <translation>Keyboard:</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="246" />
        <source>Africa</source>
        <translation>Africa</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="247" />
        <source>America</source>
        <translation>America</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="248" />
        <source>Antarctica</source>
        <translation>Antarctica</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="249" />
        <source>Arctic</source>
        <translation>Arctic</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="250" />
        <source>Asia</source>
        <translation>Asia</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="251" />
        <source>Atlantic</source>
        <translation>Atlantic</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="252" />
        <source>Australia</source>
        <translation>Australia</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="253" />
        <source>Brazil</source>
        <translation>Brazil</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="254" />
        <source>Canada</source>
        <translation>Canada</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="255" />
        <source>Chile</source>
        <translation>Chile</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="256" />
        <source>Europe</source>
        <translation>Europe</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="257" />
        <source>Indian</source>
        <translation>Indian</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="258" />
        <source>Mexico</source>
        <translation>Mexico</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="259" />
        <source>Pacific</source>
        <translation>Pacific</translation>
    </message>
    <message>
        <location filename="../ui/language.py" line="260" />
        <source>US</source>
        <translation>US</translation>
    </message>
</context>
<context>
    <name>MirrorsPage</name>
    <message>
        <location filename="../ui/mirrors.py" line="83" />
        <source>Servidor de descarga (mirror)</source>
        <translation>Download server (mirror)</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="84" />
        <source>Software adicional</source>
        <translation>Additional software</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="88" />
        <source>ISO local (actualizaré después)</source>
        <translation>Local ISO (I'll update later)</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="89" />
        <source>Predeterminado</source>
        <translation>Default</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="90" />
        <source>Europa, Finlandia</source>
        <translation>Europe, Finland</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="91" />
        <source>Europa, Alemania</source>
        <translation>Europe, Germany</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="92" />
        <source>Global, CDN</source>
        <translation>Global, CDN</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="93" />
        <source>Norteamérica, EE. UU.</source>
        <translation>North America, USA</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="98" />
        <source>Instala los drivers propietarios de NVIDIA, optimizando el rendimiento gráfico y la compatibilidad con juegos y aplicaciones 3D.</source>
        <translation>Installs the proprietary NVIDIA drivers, optimizing graphics performance and compatibility with games and 3D applications.</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="101" />
        <source>Instalar microcódigos Intel</source>
        <translation>Install Intel microcode</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="103" />
        <source>Instala microcódigos recientes de Intel para mejorar seguridad, estabilidad y compatibilidad con CPUs Intel modernas.</source>
        <translation>Installs recent Intel microcode to improve security, stability and compatibility with modern Intel CPUs.</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="96" />
        <source>Instalar drivers NVIDIA</source>
        <translation>Install NVIDIA drivers</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="78" />
        <source>Canal de software</source>
        <translation>Software channel</translation>
    </message>
    <message>
        <location filename="../ui/mirrors.py" line="80" />
        <source>Aquí eliges el servidor desde el que se descargarán los paquetes y qué componentes adicionales se instalarán. Los repositorios no libres permiten acceder a software y firmware con licencias distintas a la base libre del sistema.</source>
        <translation>Choose the server from which packages will be downloaded and which additional components will be installed. Non-free repositories provide access to software and firmware with licenses different from the system's free base.</translation>
    </message>
</context>
<context>
    <name>NewTableDialog</name>
    <message>
        <location filename="../ui/partition_editor.py" line="228" />
        <source>Nueva tabla de particiones</source>
        <translation>New partition table</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="235" />
        <source>Se creará una tabla de particiones vacía en {disk}. Se perderán todas las particiones actuales de ese disco cuando inicies la instalación (hasta entonces puedes pulsar «Revertir»).</source>
        <translation>An empty partition table will be created on {disk}. All current partitions on that disk will be lost when you start the installation (until then you can press "Revert").</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="242" />
        <source>GPT (recomendada; obligatoria en UEFI)</source>
        <translation>GPT (recommended; required on UEFI)</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="243" />
        <source>MBR / msdos (BIOS antigua, hasta 4 primarias)</source>
        <translation>MBR / msdos (legacy BIOS, up to 4 primary)</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="246" />
        <source>Tipo de tabla:</source>
        <translation>Table type:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="248" />
        <source>Crear tabla</source>
        <translation>Create table</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="250" />
        <source>Cancelar</source>
        <translation>Cancel</translation>
    </message>
</context>
<context>
    <name>PartitionDialog</name>
    <message>
        <location filename="../ui/partition_editor.py" line="99" />
        <source>Crear partición</source>
        <translation>Create partition</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="100" />
        <source>Cambiar partición</source>
        <translation>Change partition</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="115" />
        <source>Máximo</source>
        <translation>Maximum</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="121" />
        <source>Tamaño:</source>
        <translation>Size:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="125" />
        <source>Principio de este espacio</source>
        <translation>Start of this space</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="126" />
        <source>Final de este espacio</source>
        <translation>End of this space</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="127" />
        <source>Ubicación:</source>
        <translation>Location:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="131" />
        <source>Partición:</source>
        <translation>Partition:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="140" />
        <source>Utilizada como:</source>
        <translation>Use as:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="141" />
        <source>Punto de montaje:</source>
        <translation>Mount point:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="143" />
        <source>Dar formato a la partición</source>
        <translation>Format the partition</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="152" />
        <source>Aceptar</source>
        <translation>OK</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="154" />
        <source>Cancelar</source>
        <translation>Cancel</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="177" />
        <source>Swap (intercambio)</source>
        <translation>Swap</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="178" />
        <source>Partición del sistema EFI (FAT32)</source>
        <translation>EFI system partition (FAT32)</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="180" />
        <source>Arranque BIOS (BIOS boot, solo GPT)</source>
        <translation>BIOS boot (GPT only)</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="181" />
        <source>No utilizar</source>
        <translation>Do not use</translation>
    </message>
</context>
<context>
    <name>PartitionEditor</name>
    <message>
        <location filename="../ui/partition_editor.py" line="454" />
        <source>Herramientas:</source>
        <translation>Tools:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="455" />
        <source>Particionado automático…</source>
        <translation>Automatic partitioning…</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="457" />
        <source>KDE Partition Manager</source>
        <translation>KDE Partition Manager</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="462" />
        <source>Abre KDE Partition Manager. Escribe en el disco al instante (se descartan los cambios pendientes) y al cerrarlo se relee todo.</source>
        <translation>Opens KDE Partition Manager. It writes to the disk immediately (pending changes are discarded) and everything is re-read when it closes.</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="465" />
        <source>Anota un esquema EFI + raíz en un disco entero (no escribe hasta instalar).</source>
        <translation>Plans an EFI + root layout on a whole disk (nothing is written until install).</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="466" />
        <source>Cambiar</source>
        <translation>Change</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="467" />
        <source>Crear una partición en el espacio libre seleccionado</source>
        <translation>Create a partition in the selected free space</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="468" />
        <source>Eliminar la partición seleccionada</source>
        <translation>Delete the selected partition</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="469" />
        <source>Nueva tabla de particiones</source>
        <translation>New partition table</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="470" />
        <source>Revertir</source>
        <translation>Revert</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="471" />
        <source>Descarta los cambios pendientes y vuelve a leer los discos</source>
        <translation>Discards pending changes and re-reads the disks</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="472" />
        <source>Dispositivo donde instalar el cargador de arranque:</source>
        <translation>Device for boot loader installation:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="474" />
        <source>Dispositivo</source>
        <translation>Device</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="474" />
        <source>Tipo</source>
        <translation>Type</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="474" />
        <source>Punto de montaje</source>
        <translation>Mount point</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="475" />
        <source>Tamaño</source>
        <translation>Size</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="475" />
        <source>Sistema</source>
        <translation>System</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="475" />
        <source>Formato</source>
        <translation>Format</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="558" />
        <location filename="../ui/partition_editor.py" line="577" />
        <source>(nueva)</source>
        <translation>(new)</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="562" />
        <source>en uso</source>
        <translation>in use</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="568" />
        <source>Espacio libre</source>
        <translation>Free space</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="579" />
        <source>montada en {mp}</source>
        <translation>mounted on {mp}</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="611" />
        <source>extendida</source>
        <translation>extended</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="612" />
        <source>sin usar</source>
        <translation>unused</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="717" />
        <source>No se puede hacer eso</source>
        <translation>Cannot do that</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="834" />
        <source>Cambios pendientes</source>
        <translation>Pending changes</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="835" />
        <source>Estas herramientas escriben en el disco al momento. Los cambios pendientes del editor se descartarán. ¿Continuar?</source>
        <translation>These tools write to the disk immediately. Pending changes in the editor will be discarded. Continue?</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="845" />
        <source>Elegir disco</source>
        <translation>Choose disk</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="846" />
        <source>Disco:</source>
        <translation>Disk:</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="854" />
        <location filename="../ui/partition_editor.py" line="869" />
        <source>Modo demo</source>
        <translation>Demo mode</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="870" />
        <source>Simulación: en una instalación real se abriría el gestor de particiones.</source>
        <translation>Simulation: in a real installation the partition manager would open.</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="875" />
        <source>KDE Partition Manager (partitionmanager) no está instalado.</source>
        <translation>KDE Partition Manager (partitionmanager) is not installed.</translation>
    </message>
    <message>
        <location filename="../ui/partition_editor.py" line="894" />
        <source>No se pudo abrir {tool}.</source>
        <translation>Could not open {tool}.</translation>
    </message>
</context>
<context>
    <name>UsersPage</name>
    <message>
        <location filename="../ui/users.py" line="214" />
        <source>Nombre del equipo:</source>
        <translation>Computer name:</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="215" />
        <source>Nombre completo:</source>
        <translation>Full name:</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="216" />
        <source>Usuario (login):</source>
        <translation>User (login):</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="217" />
        <source>Contraseña del usuario</source>
        <translation>User password</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="218" />
        <source>Contraseña de root</source>
        <translation>Root password</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="222" />
        <source>Disponible con SDDM, LightDM, GDM y Greetd.</source>
        <translation>Available with SDDM, LightDM, GDM, and Greetd.</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="225" />
        <location filename="../ui/users.py" line="227" />
        <source>Contraseña:</source>
        <translation>Password:</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="230" />
        <location filename="../ui/users.py" line="231" />
        <source>Contraseña</source>
        <translation>Password</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="232" />
        <location filename="../ui/users.py" line="233" />
        <source>Repetir contraseña</source>
        <translation>Repeat password</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="236" />
        <source>Las contraseñas de usuario no coinciden</source>
        <translation>User passwords do not match</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="239" />
        <source>Las contraseñas de root no coinciden</source>
        <translation>Root passwords do not match</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="243" />
        <source>Usar la misma contraseña para el usuario root</source>
        <translation>Use the same password for the root user</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="296" />
        <source>Debe repetir la contraseña</source>
        <translation>You must repeat the password</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="302" />
        <source>Las contraseñas de {ctx_user} no coinciden</source>
        <translation>The {ctx_user} passwords do not match</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="347" />
        <location filename="../ui/users.py" line="359" />
        <source>La contraseña de usuario es obligatoria</source>
        <translation>The user password is required</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="366" />
        <source>La contraseña de root es obligatoria</source>
        <translation>The root password is required</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="226" />
        <location filename="../ui/users.py" line="228" />
        <source>Confirmar:</source>
        <translation>Confirm:</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="220" />
        <source>Iniciar sesión automáticamente</source>
        <translation>Log in automatically</translation>
    </message>
    <message>
        <location filename="../ui/users.py" line="213" />
        <source>Información personal</source>
        <translation>Personal information</translation>
    </message>
</context>
<context>
    <name>WelcomePage</name>
    <message>
        <location filename="../ui/welcome.py" line="145" />
        <source>Acerca de</source>
        <translation>About</translation>
    </message>
    <message>
        <location filename="../ui/welcome.py" line="147" />
        <source>Bienvenido al asistente de instalación de CuerdOS</source>
        <translation>Welcome to the CuerdOS installation assistant</translation>
    </message>
    <message>
        <location filename="../ui/welcome.py" line="153" />
        <source>Se ha detectado conexion a internet.
Instalador en modo online.</source>
        <translation>Internet connection detected.
Installer in online mode.</translation>
    </message>
    <message>
        <location filename="../ui/welcome.py" line="160" />
        <source>No se ha detectado conexion a internet.
Instalador en modo offline.</source>
        <translation>No internet connection detected.
Installer in offline mode.</translation>
    </message>
</context>
<context>
    <name>FsInfo</name>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Recomendado</source>
        <translation>Recommended</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Guarda puntos de restauración (snapshots) antes de actualizar y comprime los datos para ahorrar espacio.</source>
        <translation>Keeps restore points (snapshots) before updates and compresses data to save space.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>El clásico: estable y sencillo. Buena opción para casi todo el mundo.</source>
        <translation>The classic: stable and simple. A good choice for almost everyone.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Para archivos muy grandes (vídeos, máquinas virtuales, imágenes de disco). Una vez creado, no se puede reducir de tamaño.</source>
        <translation>For very large files (videos, virtual machines, disk images). Once created, it cannot be shrunk.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Uso general, estable y compatible. Sirve para / y /home.</source>
        <translation>General use, stable and widely compatible. Works for / and /home.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Para / o /home si quieres snapshots y funciones avanzadas.</source>
        <translation>For / or /home if you want snapshots and advanced features.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Para datos pesados o máquinas virtuales. Solo puede crecer, no encoger.</source>
        <translation>For heavy data or virtual machines. It can only grow, not shrink.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Pensado para memorias flash: SSD y eMMC.</source>
        <translation>Designed for flash storage: SSD and eMMC.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Solo por compatibilidad con sistemas antiguos.</source>
        <translation>Only for compatibility with older systems.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Solo para compatibilidad o arranque muy sencillo. No tiene journaling.</source>
        <translation>Only for compatibility or very simple boot setups. It has no journaling.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Espacio de respaldo en disco cuando se llena la RAM. También sirve para hibernar.</source>
        <translation>Backup space on disk for when RAM fills up. Also used to hibernate.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Obligatoria en equipos modernos (UEFI) para guardar el gestor de arranque. Se monta en /boot/efi.</source>
        <translation>Required on modern (UEFI) computers to store the boot loader. Mounted at /boot/efi.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Partición pequeña (unos MB) que solo hace falta al arrancar en modo BIOS/Legacy con tabla GPT.</source>
        <translation>Small partition (a few MB) only needed when booting in BIOS/Legacy mode with a GPT table.</translation>
    </message>
    <message>
        <location filename="../ui/fs_info.py" line="1" />
        <source>Deja la partición como está: sin formatear ni montar.</source>
        <translation>Leaves the partition as it is: not formatted and not mounted.</translation>
    </message>
</context>
</TS>