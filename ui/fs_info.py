from PySide6.QtCore import QCoreApplication

_RECOMMENDED = ("btrfs", "ext4")
_NAMES = {"btrfs": "Btrfs", "ext4": "Ext4", "xfs": "XFS", "f2fs": "F2FS", "ext3": "Ext3", "ext2": "Ext2"}


def _t(text):
    return QCoreApplication.translate("FsInfo", text)


def label(fs, upper=False):
    name = _NAMES.get(fs, fs)
    name = name.upper() if upper else name
    if fs in _RECOMMENDED:
        return f"{name} ({_t('Recomendado')})"
    return name


def quick_description(fs):
    return {
        "btrfs": _t("Guarda puntos de restauración (snapshots) antes de actualizar y comprime los datos para ahorrar espacio."),
        "ext4": _t("El clásico: estable y sencillo. Buena opción para casi todo el mundo."),
        "xfs": _t("Para archivos muy grandes (vídeos, máquinas virtuales, imágenes de disco). Una vez creado, no se puede reducir de tamaño."),
    }.get(fs, "")


def use_description(use):
    return {
        "ext4": _t("Uso general, estable y compatible. Sirve para / y /home."),
        "btrfs": _t("Para / o /home si quieres snapshots y funciones avanzadas."),
        "xfs": _t("Para datos pesados o máquinas virtuales. Solo puede crecer, no encoger."),
        "f2fs": _t("Pensado para memorias flash: SSD y eMMC."),
        "ext3": _t("Solo por compatibilidad con sistemas antiguos."),
        "ext2": _t("Solo para compatibilidad o arranque muy sencillo. No tiene journaling."),
        "swap": _t("Espacio de respaldo en disco cuando se llena la RAM. También sirve para hibernar."),
        "efi": _t("Obligatoria en equipos modernos (UEFI) para guardar el gestor de arranque. Se monta en /boot/efi."),
        "biosboot": _t("Partición pequeña (unos MB) que solo hace falta al arrancar en modo BIOS/Legacy con tabla GPT."),
        "": _t("Deja la partición como está: sin formatear ni montar."),
    }.get(use, "")
