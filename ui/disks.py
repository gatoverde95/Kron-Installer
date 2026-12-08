import os
import subprocess

from PySide6.QtWidgets import (
    QWidget, QLabel, QPushButton, QVBoxLayout, QHBoxLayout,
    QFormLayout, QComboBox, QMessageBox, QFrame, QCheckBox, QLineEdit,
    QToolButton, QTableWidget, QTableWidgetItem, QHeaderView, QSizePolicy,
    QButtonGroup, QStackedWidget, QScrollArea,
)
from PySide6.QtCore import Qt

from utils.system_utils import SystemDetector
from ui.title_widget import make_page_title


class _CenteredColumn(QWidget):
    """Columna vertical centrada horizontalmente con ancho máximo fijo."""

    def __init__(self, max_w=640):
        super().__init__()
        self._max_w = max_w
        self.lay = QVBoxLayout(self)
        self.lay.setContentsMargins(0, 4, 0, 4)
        self.lay.setSpacing(10)

    def resizeEvent(self, e):
        m = max(0, (self.width() - self._max_w) // 2)
        cm = self.lay.contentsMargins()
        if cm.left() != m:
            self.lay.setContentsMargins(m, 4, m, 4)
        super().resizeEvent(e)


class DisksPage(QWidget):
    def __init__(self, sys_data, demo=False):
        super().__init__()
        self.sys_data = sys_data
        self.demo = demo
        self._partitions = {}
        self._role_desc = {}
        self.setup_ui(sys_data)
        self.translate_ui()

    def setup_ui(self, sys_data):
        main_layout = QVBoxLayout(self)
        main_layout.setContentsMargins(32, 24, 32, 12)
        main_layout.setSpacing(0)

        # Titulo de pagina
        self.titl = QLabel()
        self.titl.setObjectName("title")
        main_layout.addWidget(make_page_title(self.titl, "drive-harddisk"))
        main_layout.addSpacing(8)

        self.page_help = QLabel()
        self.page_help.setObjectName("hintLabel")
        self.page_help.setWordWrap(True)
        main_layout.addWidget(self.page_help)
        main_layout.addSpacing(10)

        # Selector de modo: instalación rápida (automática) o manual
        mode_row = QHBoxLayout()
        mode_row.setSpacing(8)
        self.btn_mode_quick = QPushButton()
        self.btn_mode_manual = QPushButton()
        self._mode_group = QButtonGroup(self)
        self._mode_group.setExclusive(True)
        for idx, btn in enumerate((self.btn_mode_quick, self.btn_mode_manual)):
            btn.setObjectName("modeButton")
            btn.setCheckable(True)
            btn.setCursor(Qt.CursorShape.PointingHandCursor)
            btn.setFixedWidth(316)   # 2 × 316 + 8 = ancho de la columna centrada
            self._mode_group.addButton(btn, idx)
            mode_row.addWidget(btn)
        mode_row.insertStretch(0, 1)
        mode_row.addStretch(1)
        main_layout.addLayout(mode_row)
        main_layout.addSpacing(10)

        # Página de instalación rápida (se crea antes porque cargar_discos
        # rellena también su selector de disco)
        quick_page = self._build_quick_page()

        # Layout horizontal: dos columnas (modo manual)
        cols = QHBoxLayout()
        cols.setSpacing(16)

        # ===== COLUMNA IZQUIERDA: Particionado + tabla =====
        left_col = QVBoxLayout()
        left_col.setSpacing(10)

        # --- Card: Particionado (auto + manual fusionados) ---
        part_card = QFrame()
        part_card.setObjectName("formCard")
        pc_layout = QVBoxLayout(part_card)
        pc_layout.setContentsMargins(20, 16, 20, 16)
        pc_layout.setSpacing(10)

        self.auto_label = QLabel()
        self.auto_label.setObjectName("subtitle")

        auto_row = QHBoxLayout()
        auto_row.setSpacing(8)

        self.disk_combo = QComboBox()
        self.disk_combo.setSizePolicy(QSizePolicy.Expanding, QSizePolicy.Fixed)

        self.btn_autopart = QPushButton()
        self.btn_autopart.setObjectName("warnButton")
        self.btn_autopart.setFixedWidth(110)

        auto_row.addWidget(self.disk_combo)
        auto_row.addWidget(self.btn_autopart)

        pc_layout.addWidget(self.auto_label)
        pc_layout.addLayout(auto_row)

        self.btn_autopart.clicked.connect(self.autoparticionado)

        # Separador visual sutil
        sep = QFrame()
        sep.setFrameShape(QFrame.Shape.HLine)
        sep.setStyleSheet("color: #3a4a42; border: none; border-top: 1px solid #3a4a42;")
        sep.setFixedHeight(1)
        pc_layout.addSpacing(4)
        pc_layout.addWidget(sep)
        pc_layout.addSpacing(6)

        self.part_label = QLabel()
        self.part_label.setObjectName("subtitle")
        pc_layout.addWidget(self.part_label)

        self.btn_partman = QPushButton()
        self.btn_partman.setObjectName("actionButton")
        self.btn_partman.setSizePolicy(QSizePolicy.Expanding, QSizePolicy.Fixed)
        pc_layout.addWidget(self.btn_partman)
        self.btn_partman.clicked.connect(self.abrir_partition_manager)

        left_col.addWidget(part_card)

        # --- Card: Tabla resumen ---
        table_card = QFrame()
        table_card.setObjectName("formCard")
        table_card.setSizePolicy(QSizePolicy.Expanding, QSizePolicy.Maximum)
        tc_layout = QVBoxLayout(table_card)
        tc_layout.setContentsMargins(20, 14, 20, 14)
        tc_layout.setSpacing(8)

        self.table_title = QLabel()
        self.table_title.setObjectName("subtitle")
        tc_layout.addWidget(self.table_title)

        self.part_table = QTableWidget()
        self.part_table.setColumnCount(3)
        self.part_table.setHorizontalHeaderLabels(
            ["Mount", "Partición", "FS"]
        )
        self.part_table.horizontalHeader().setSectionResizeMode(
            QHeaderView.ResizeMode.Stretch
        )
        self.part_table.verticalHeader().setVisible(False)
        self.part_table.setAlternatingRowColors(True)
        self.part_table.setEditTriggers(QTableWidget.EditTrigger.NoEditTriggers)
        self.part_table.setSelectionMode(QTableWidget.SelectionMode.NoSelection)
        self.part_table.setFixedHeight(160)
        self.part_table.showGrid = False

        tc_layout.addWidget(self.part_table)

        left_col.addWidget(table_card)
        left_col.addStretch()

        cols.addLayout(left_col, 1)

        # ===== COLUMNA DERECHA: Asignacion de particiones =====
        right_col = QVBoxLayout()
        right_col.setSpacing(10)

        assign_card = QFrame()
        assign_card.setObjectName("formCard")
        ac_layout = QVBoxLayout(assign_card)
        ac_layout.setContentsMargins(20, 16, 20, 16)
        ac_layout.setSpacing(12)

        self.assign_label = QLabel()
        self.assign_label.setObjectName("subtitle")
        ac_layout.addWidget(self.assign_label)

        # Sistema de archivos
        fs_row = QHBoxLayout()
        fs_row.setSpacing(10)

        self.fs_label = QLabel()
        self.filesys_combo = QComboBox()
        self.filesys_combo.addItems(["BTRFS", "EXT4", "Ext3", "Ext2", "XFS"])
        self.filesys_combo.setSizePolicy(QSizePolicy.Expanding, QSizePolicy.Fixed)
        self.help_fs = self._make_help_btn()

        fs_row.addWidget(self.fs_label)
        fs_row.addWidget(self.filesys_combo)
        fs_row.addWidget(self.help_fs)
        ac_layout.addLayout(fs_row)

        ac_layout.addSpacing(6)

        # Formulario de particiones
        form_layout = QFormLayout()
        form_layout.setVerticalSpacing(10)
        form_layout.setHorizontalSpacing(12)
        form_layout.setLabelAlignment(Qt.AlignLeft | Qt.AlignVCenter)
        form_layout.setFormAlignment(Qt.AlignLeft)

        self.raiz_combo = QComboBox()
        self.efi_combo = QComboBox()
        self.home_combo = QComboBox()
        self.swap_combo = QComboBox()

        self.lbl_root = QLabel()
        self.lbl_efi = QLabel()
        self.lbl_home = QLabel()
        self.lbl_swap = QLabel()

        self.help_root = self._make_help_btn()
        self.help_efi = self._make_help_btn()
        self.help_home = self._make_help_btn()
        self.help_swap = self._make_help_btn()

        for combo in (self.raiz_combo, self.efi_combo,
                       self.home_combo, self.swap_combo):
            combo.setSizePolicy(QSizePolicy.Expanding, QSizePolicy.Fixed)

        form_layout.addRow(self.lbl_root,
                           self._with_help(self.raiz_combo, self.help_root))
        form_layout.addRow(self.lbl_efi,
                           self._with_help(self.efi_combo, self.help_efi))
        form_layout.addRow(self.lbl_home,
                           self._with_help(self.home_combo, self.help_home))
        form_layout.addRow(self.lbl_swap,
                           self._with_help(self.swap_combo, self.help_swap))

        # El selector de ESP se muestra también en equipos BIOS: Limine solo
        # lee FAT32, así que /boot/efi es obligatorio en ambos firmwares.

        ac_layout.addLayout(form_layout)

        right_col.addWidget(assign_card)

        # --- Card: Cifrado de disco (LUKS2, opcional) ---
        # Esta tarjeta es compartida: vive en la columna derecha del modo
        # manual o de la instalación rápida (ver _set_mode).
        self.luks_card = QFrame()
        self.luks_card.setObjectName("formCard")
        lk_layout = QVBoxLayout(self.luks_card)
        lk_layout.setContentsMargins(20, 16, 20, 16)
        lk_layout.setSpacing(10)

        self.luks_check = QCheckBox()
        self.help_luks = self._make_help_btn()
        luks_head = QHBoxLayout()
        luks_head.setSpacing(6)
        luks_head.addWidget(self.luks_check)
        luks_head.addWidget(self.help_luks)
        luks_head.addStretch()
        lk_layout.addLayout(luks_head)

        # Las casillas de la frase solo se ven con el cifrado activado
        self.luks_fields = QWidget()
        self.luks_fields.setObjectName("comboHelpWrap")   # fondo transparente (ver QSS)
        luks_form = QFormLayout(self.luks_fields)
        luks_form.setContentsMargins(0, 0, 0, 0)
        luks_form.setVerticalSpacing(8)
        self.lbl_luks_pass = QLabel()
        self.luks_pass = QLineEdit()
        self.luks_pass.setEchoMode(QLineEdit.EchoMode.Password)
        self.lbl_luks_pass2 = QLabel()
        self.luks_pass2 = QLineEdit()
        self.luks_pass2.setEchoMode(QLineEdit.EchoMode.Password)
        luks_form.addRow(self.lbl_luks_pass, self.luks_pass)
        luks_form.addRow(self.lbl_luks_pass2, self.luks_pass2)
        lk_layout.addWidget(self.luks_fields)
        self.luks_fields.setVisible(False)

        self.luks_check.toggled.connect(self._apply_luks_policy)

        right_col.addWidget(self.luks_card)
        right_col.addStretch()
        self.manual_right = right_col
        self._luks_layout = right_col

        cols.addLayout(right_col, 1)

        manual_page = QWidget()
        manual_page.setLayout(cols)
        cols.setContentsMargins(0, 0, 0, 0)

        self.mode_stack = QStackedWidget()
        self.mode_stack.addWidget(quick_page)    # 0: rápida
        self.mode_stack.addWidget(manual_page)   # 1: manual
        main_layout.addWidget(self.mode_stack, 1)

        self._mode_group.idClicked.connect(self._set_mode)
        self.luks_check.toggled.connect(self._update_quick_summary)
        self.quick_fs_combo.currentIndexChanged.connect(self._update_quick_summary)
        self.quick_disk_combo.currentIndexChanged.connect(self._update_quick_summary)
        self.btn_mode_quick.setChecked(True)
        self._set_mode(0)

        # Conectar cambios para actualizar tabla
        for combo in (self.raiz_combo, self.efi_combo,
                       self.home_combo, self.swap_combo):
            combo.currentIndexChanged.connect(self._update_table)

    # --- Instalación rápida ---

    def _build_quick_page(self):
        # Columna única centrada (ancho máximo) dentro de un scroll por si la
        # ventana es baja. La tarjeta LUKS compartida se inserta en esta columna.
        page = QScrollArea()
        page.setWidgetResizable(True)
        page.setFrameShape(QFrame.Shape.NoFrame)
        page.setHorizontalScrollBarPolicy(Qt.ScrollBarPolicy.ScrollBarAlwaysOff)
        col = _CenteredColumn(640)
        page.setWidget(col)
        left = col.lay

        card = QFrame()
        card.setObjectName("formCard")
        lay = QVBoxLayout(card)
        lay.setContentsMargins(20, 16, 20, 16)
        lay.setSpacing(10)
        self.quick_disk_label = QLabel()
        self.quick_disk_label.setObjectName("subtitle")
        self.quick_disk_combo = QComboBox()
        self.quick_disk_combo.setSizePolicy(QSizePolicy.Expanding, QSizePolicy.Fixed)
        fs_row = QHBoxLayout()
        fs_row.setSpacing(10)
        self.quick_fs_label = QLabel()
        self.quick_fs_combo = QComboBox()
        self.quick_fs_combo.addItems(["BTRFS", "EXT4", "XFS"])
        self.quick_fs_combo.setSizePolicy(QSizePolicy.Expanding, QSizePolicy.Fixed)
        fs_row.addWidget(self.quick_fs_label)
        fs_row.addWidget(self.quick_fs_combo)
        self.quick_warn = QLabel()
        self.quick_warn.setObjectName("warnLabel")
        self.quick_warn.setWordWrap(True)
        lay.addWidget(self.quick_disk_label)
        lay.addWidget(self.quick_disk_combo)
        lay.addLayout(fs_row)
        lay.addWidget(self.quick_warn)
        left.addWidget(card)

        table_card = QFrame()
        table_card.setObjectName("formCard")
        table_card.setSizePolicy(QSizePolicy.Expanding, QSizePolicy.Maximum)
        tl = QVBoxLayout(table_card)
        tl.setContentsMargins(20, 14, 20, 14)
        tl.setSpacing(8)
        self.quick_table_title = QLabel()
        self.quick_table_title.setObjectName("subtitle")
        self.quick_table = QTableWidget(2, 3)
        self.quick_table.horizontalHeader().setSectionResizeMode(
            QHeaderView.ResizeMode.Stretch)
        self.quick_table.verticalHeader().setVisible(False)
        self.quick_table.setAlternatingRowColors(True)
        self.quick_table.setEditTriggers(QTableWidget.EditTrigger.NoEditTriggers)
        self.quick_table.setSelectionMode(QTableWidget.SelectionMode.NoSelection)
        self.quick_table.setFixedHeight(100)
        tl.addWidget(self.quick_table_title)
        tl.addWidget(self.quick_table)
        left.addWidget(table_card)
        left.addStretch()
        self.quick_right = left        # slot de la tarjeta LUKS: índice 2
        return page

    def _set_mode(self, idx):
        quick = idx == 0
        self.mode_stack.setCurrentIndex(idx)
        new = self.quick_right if quick else self.manual_right
        if new is not self._luks_layout:
            self._luks_layout.removeWidget(self.luks_card)
            new.insertWidget(2 if quick else 1, self.luks_card)
            self._luks_layout = new
            self.luks_card.show()
        self._update_page_help()
        self._update_quick_summary()

    def is_quick(self):
        return self.mode_stack.currentIndex() == 0

    def quick_disk(self):
        """Disco elegido para la instalación rápida (None si no hay ninguno libre)."""
        return self.quick_disk_combo.currentData()

    def quick_fs(self):
        return self.quick_fs_combo.currentText().lower()

    def _update_page_help(self):
        if self.is_quick():
            self.page_help.setText(self.tr(
                "Elige el disco y CuerdOS creará automáticamente las particiones "
                "(EFI y raíz). Opcionalmente puedes cifrar el sistema con LUKS."
            ))
        else:
            self.page_help.setText(self.tr(
                "En esta pantalla eliges el disco y las particiones donde se instalará CuerdOS. "
                "Puedes usar el particionado automático o asignar manualmente cada punto de montaje."
            ))

    def _update_quick_summary(self, *_):
        fs = self.quick_fs_combo.currentText().upper()
        if self.luks_check.isChecked():
            fs += " (LUKS2)"
        rows = [("/boot/efi", "512 MiB", "VFAT"),
                ("/", self.tr("Resto del disco"), fs)]
        for i, row in enumerate(rows):
            for j, text in enumerate(row):
                self.quick_table.setItem(i, j, QTableWidgetItem(text))
        disk = self.quick_disk()
        self.quick_warn.setText(
            self.tr(
                "ATENCIÓN: se borrará TODO el contenido de {disk}. "
                "No se modificará nada hasta que inicies la instalación."
            ).format(disk=disk)
            if disk else
            self.tr("No se ha detectado ningún disco libre donde instalar.")
        )

    @staticmethod
    def _in_use(node):
        """¿Algún volumen del disco está montado (p.ej. el USB live)?"""
        mp = node.get("mountpoint") or ""
        if mp and mp != "[SWAP]":
            return True
        return any(DisksPage._in_use(c) for c in node.get("children", []))

    # --- Helpers de la tarjeta de asignacion ---

    def _make_help_btn(self):
        # Icono "?" con tooltip: sustituye a los bloques de texto fijos
        # para ahorrar espacio vertical en pantallas pequeñas.
        btn = QToolButton()
        btn.setObjectName("helpButton")
        btn.setText("?")
        btn.setFixedSize(22, 22)
        btn.setCursor(Qt.CursorShape.PointingHandCursor)
        btn.setFocusPolicy(Qt.NoFocus)
        return btn

    def _with_help(self, combo, btn):
        # Coloca el icono de ayuda justo al lado del combobox.
        wrap = QWidget()
        # NO poner stylesheet per-widget aqui: un setStyleSheet en un ancestro rompe la cascada del QSS global
        wrap.setObjectName("comboHelpWrap")
        lay = QHBoxLayout(wrap)
        lay.setContentsMargins(0, 0, 0, 0)
        lay.setSpacing(6)
        lay.addWidget(combo, 1)
        lay.addWidget(btn)
        return wrap

    def _update_help_tips(self):
        # Actualiza los tooltips de los "?" con la particion elegida.
        for key, combo, btn in (
            ("root", self.raiz_combo, self.help_root),
            ("efi", self.efi_combo, self.help_efi),
            ("home", self.home_combo, self.help_home),
            ("swap", self.swap_combo, self.help_swap),
        ):
            parts = [self._role_desc.get(key, "")]

            if not combo.isEnabled():
                parts.append(self.tr(
                    "No disponible con el cifrado LUKS: esta asignación vive "
                    "dentro del contenedor raíz."
                ))
            elif combo.currentData():
                p = self._partitions.get(combo.currentData())
                if p:
                    sel = p["display"]
                    if p["fstype"]:
                        sel += " · " + p["fstype"]
                    parts.append(self.tr("Seleccionada: {}").format(sel))
                else:
                    parts.append(self.tr("Ninguna partición seleccionada."))
            else:
                parts.append(self.tr("Ninguna partición seleccionada."))

            btn.setToolTip("\n\n".join(x for x in parts if x))

    def _update_table(self):
        # Actualiza la tabla resumen con las particiones seleccionadas.
        rows_data = []
        filesys = self.filesys_combo.currentText().upper()

        if self.raiz_combo.currentData():
            fs_txt = filesys + (" (LUKS2)" if self.luks_check.isChecked() else "")
            rows_data.append(("/", self.raiz_combo.currentText(), fs_txt))

        if self.efi_combo.currentData():
            rows_data.append(("/boot/efi", self.efi_combo.currentText(), "VFAT"))

        if self.home_combo.currentData():
            rows_data.append(("/home", self.home_combo.currentText(), filesys))

        if self.swap_combo.currentData():
            rows_data.append(("swap", self.swap_combo.currentText(), "SWAP"))

        self.part_table.setRowCount(len(rows_data))
        for i, (mount, part, fs) in enumerate(rows_data):
            self.part_table.setItem(i, 0, QTableWidgetItem(mount))
            self.part_table.setItem(i, 1, QTableWidgetItem(part))
            self.part_table.setItem(i, 2, QTableWidgetItem(fs))

        self._update_help_tips()

    def translate_ui(self):
        self.titl.setText(self.tr("Dónde instalar CuerdOS"))
        self.btn_mode_quick.setText(self.tr("Instalación rápida"))
        self.btn_mode_manual.setText(self.tr("Manual"))
        self.quick_disk_label.setText(self.tr("Disco donde instalar:"))
        self.quick_fs_label.setText(self.tr("Sistema de archivos:"))
        self.quick_table_title.setText(self.tr("Resumen"))
        self.quick_table.setHorizontalHeaderLabels(
            [self.tr("Pto. de montaje"), self.tr("Tamaño"), self.tr("Sistema")])
        self.auto_label.setText(self.tr("Disco a particionar (automático):"))
        self.btn_autopart.setText(self.tr("Particionar"))
        self.part_label.setText(self.tr("O particionar manualmente:"))
        self.btn_partman.setText(self.tr("Abrir KDE Partition Manager"))
        self.fs_label.setText(self.tr("Sistema de archivos:"))
        self.assign_label.setText(self.tr("Asignar particiones"))
        self.table_title.setText(self.tr("Resumen"))

        self.lbl_root.setText(self.tr("Raíz (/):"))
        self.lbl_efi.setText(self.tr("EFI (/boot/efi):"))
        self.lbl_home.setText(self.tr("Home (/home):"))
        self.lbl_swap.setText(self.tr("Swap:"))

        # Descripciones de los iconos de ayuda "?" (info de cada tipo de
        # partición; se combinan con la selección actual en _update_help_tips).
        self._role_desc = {
            "root": self.tr("Raíz (/): contiene el sistema instalado."),
            "home": self.tr("Home (/home): guarda tus archivos personales y configuraciones."),
            "efi": self.tr(
                "EFI (/boot/efi): partición FAT32 donde vive el arranque; "
                "obligatoria en UEFI y en BIOS (la requiere Limine)."
            ),
            "swap": self.tr("Swap: espacio de intercambio usado cuando falta memoria RAM."),
        }
        self.help_fs.setToolTip(self.tr(
            "BTRFS y EXT4 son las opciones recomendadas. BTRFS ofrece "
            "funciones avanzadas; EXT4 prioriza sencillez y compatibilidad."
        ))
        self.help_luks.setToolTip(self.tr(
            "Crea un contenedor cifrado en la partición raíz. Se pedirá la "
            "frase al arrancar el equipo.\n\n"
            "Todo el sistema (incluido /home) vivirá dentro del contenedor "
            "cifrado, sin usar las particiones Home/Swap separadas. El swap "
            "lo cubre zram de serie. Recomendación: frase larga (12+ caracteres)."
        ))

        self.luks_check.setText(self.tr("Cifrar partición raíz (LUKS2)"))
        self.lbl_luks_pass.setText(self.tr("Frase de cifrado:"))
        self.lbl_luks_pass2.setText(self.tr("Repetir frase:"))

        self.part_table.setHorizontalHeaderLabels(
            [self.tr("Pto. de montaje"), self.tr("Partición"), self.tr("Sistema")]
        )

        self.cargar_discos()
        self._update_page_help()
        self._update_quick_summary()
        self.cargar_particiones()

    def abrir_partition_manager(self):
        if self.demo:
            QMessageBox.information(
                self,
                self.tr("Modo demo"),
                self.tr("Simulación: en una instalación real se abriría el gestor de particiones."),
            )
            return
        try:
            subprocess.run(["partitionmanager"])
            # Tras cerrar el partition manager, recargar particiones
            self.cargar_particiones()
        except FileNotFoundError:
            print("partitionmanager no esta instalado.")
        except Exception as e:
            print("No se pudo abrir KDE Partition Manager:", e)

    def cargar_particiones(self):
        partitions = SystemDetector.get_partitions_detailed()
        self._partitions = {p["name"]: p for p in partitions}

        if not partitions:
            self._apply_luks_policy()
            return

        # --- Poblar todos los combos (data = nombre, texto = display) ---
        placeholders = {
            self.raiz_combo: self.tr("Seleccionar..."),
            self.efi_combo: self.tr("Seleccionar..."),
            self.home_combo: self.tr("Sin Home"),
            self.swap_combo: self.tr("Sin Swap"),
        }

        for combo, ph in placeholders.items():
            combo.blockSignals(True)
            combo.clear()
            combo.addItem(ph, None)
            for p in partitions:
                combo.addItem(p["display"], p["name"])

        # --- Auto-seleccion ---
        self._auto_select(partitions)

        # Desbloquear señales y actualizar tabla (una sola vez)
        for combo in placeholders:
            combo.blockSignals(False)

        self._apply_luks_policy()

    def _auto_select(self, partitions):
        """Marca la particion mas probable en cada combo.

        Estrategia conservadora:
          EFI  → particion vfat mas pequena
          Swap → particion con fstype swap
          Root → particion mas grande (no EFI, no swap)
          Home → segunda particion mas grande (si hay >=2)

        Las particiones del medio live (el USB desde el que se ejecuta la
        sesión) se saltan: hoy ganan por ser, p.ej., la vfat mas pequeña
        (la ESP del USB) o la mas grande (la de datos). Sigue listándose
        en los combos: solo cambia la preselección, la elección manual no.
        """
        # Excluir del auto-select las particiones del disco(s) live.
        # Nada mas toca este metodo: los combos, la tabla y la selección
        # manual se comportan igual que antes.
        live_disks = SystemDetector.live_media_disks()
        if live_disks:
            partitions = [
                p for p in partitions
                if (p.get("disk") or SystemDetector.disk_of_partition(p["name"]))
                not in live_disks
            ]
        efi_parts = [p for p in partitions if "vfat" in p["fstype"] or "fat" in p["fstype"]]
        swap_parts = [p for p in partitions if "swap" in p["fstype"]]
        efi_names = {p["name"] for p in efi_parts}
        swap_names = {p["name"] for p in swap_parts}
        other_parts = [p for p in partitions if p["name"] not in efi_names | swap_names]
        other_sorted = sorted(other_parts, key=lambda p: p["size_bytes"], reverse=True)

        def _set(combo, part):
            idx = combo.findData(part["name"])
            if idx >= 0:
                combo.setCurrentIndex(idx)

        # EFI: vfat mas pequena (obligatoria tambien en BIOS para Limine)
        if efi_parts:
            _set(self.efi_combo, min(efi_parts, key=lambda p: p["size_bytes"]))

        # Swap
        if swap_parts:
            _set(self.swap_combo, swap_parts[0])

        # Root: particion mas grande
        if other_sorted:
            _set(self.raiz_combo, other_sorted[0])

        # Home: segunda mas grande (si la hay)
        if len(other_sorted) >= 2:
            _set(self.home_combo, other_sorted[1])

    def _apply_luks_policy(self):
        """Aplica la política de cifrado: TODO dentro del contenedor raíz."""
        on = self.luks_check.isChecked()
        self.luks_fields.setVisible(on)
        self.luks_pass.setEnabled(on)
        self.luks_pass2.setEnabled(on)
        self.home_combo.setEnabled(not on)
        self.swap_combo.setEnabled(not on)
        if on:
            self.home_combo.setCurrentIndex(0)
            self.swap_combo.setCurrentIndex(0)
        else:
            self.luks_pass.clear()
            self.luks_pass2.clear()
        self._update_table()

    def validate_luks(self):
        """Valida la frase LUKS. Devuelve (ok, mensaje)."""
        if not self.luks_check.isChecked():
            return True, ""
        p1, p2 = self.luks_pass.text(), self.luks_pass2.text()
        if not p1 or not p2:
            return False, self.tr(
                "Introduce y confirma la frase de cifrado LUKS."
            )
        if p1 != p2:
            return False, self.tr("Las frases de cifrado no coinciden.")
        if p1.strip() != p1 or len(p1) < 4:
            return False, self.tr(
                "La frase no puede empezar ni terminar con espacios y debe "
                "tener al menos 4 caracteres."
            )
        return True, ""

    def fstype_de(self, dev):
        """Sistema de archivos detectado en una partición ('' si no tiene)."""
        return self._partitions.get(dev, {}).get("fstype", "")

    def montada_en(self, dev):
        """Punto de montaje actual de una partición ('' si no está montada).

        La swap activa ('[SWAP]') no cuenta: el backend la desactiva solo.
        """
        mp = self._partitions.get(dev, {}).get("mountpoint", "")
        return "" if mp == "[SWAP]" else mp

    def obtener_seleccion(self):
        # Devuelve {root, efi, home, swap} con el nombre de dispositivo (/dev/sdaN).
        return {
            "root": self.raiz_combo.currentData(),
            "efi": self.efi_combo.currentData(),
            "home": self.home_combo.currentData(),
            "swap": self.swap_combo.currentData()
        }

    def cargar_discos(self):
        prev_manual = self.disk_combo.currentData()
        prev_quick = self.quick_disk_combo.currentData()
        self.disk_combo.clear()
        self.quick_disk_combo.clear()

        for disk in SystemDetector.detect_disks():
            label = f"{disk['model']} ({disk['size']})"
            self.disk_combo.addItem(label, disk['name'])
            busy = self._in_use(disk)
            self.quick_disk_combo.addItem(
                label + (" " + self.tr("(en uso)") if busy else ""), disk['name'])
            if busy and not self.demo:
                # Un disco con volúmenes montados (el USB live) no es elegible.
                # En modo demo no se toca nada, así que se puede elegir cualquiera.
                self.quick_disk_combo.model().item(
                    self.quick_disk_combo.count() - 1).setEnabled(False)

        idx = self.disk_combo.findData(prev_manual)
        if idx >= 0:
            self.disk_combo.setCurrentIndex(idx)

        model = self.quick_disk_combo.model()
        free = [i for i in range(self.quick_disk_combo.count()) if model.item(i).isEnabled()]
        keep = self.quick_disk_combo.findData(prev_quick)
        self.quick_disk_combo.setCurrentIndex(
            keep if keep in free else (free[0] if free else -1))

    def autoparticionado(self):
        disk = self.disk_combo.currentData()
        if not disk:
            return

        reply = QMessageBox.warning(
            self,
            self.tr("Advertencia: Particionado automático"),
            self.tr(
                "El disco {disk} se formateara y perdera todos sus datos.\n"
                "Esta accion NO se puede deshacer.\n\n"
                "Deseas continuar?"
            ).format(disk=disk),
            QMessageBox.StandardButton.Yes | QMessageBox.StandardButton.No,
        )

        if reply == QMessageBox.StandardButton.Yes and self.demo:
            QMessageBox.information(
                self,
                self.tr("Modo demo"),
                self.tr(
                    "Simulación: el disco {disk} no se ha modificado."
                ).format(disk=disk),
            )
            return

        if reply == QMessageBox.StandardButton.Yes:
            try:
                self.part_script = os.path.join(
                    os.path.dirname(os.path.abspath(__file__)),
                    "..",
                    "install",
                    "auto_partition.sh"
                )
                self.part_script = os.path.abspath(self.part_script)
                # capture_output: así el mensaje de error del script (p.ej.
                # "el disco tiene particiones montadas") llega al usuario.
                subprocess.run(
                    ["pkexec", "bash", self.part_script, disk],
                    check=True, capture_output=True, text=True,
                )
                QMessageBox.information(
                    self,
                    self.tr("Particionado completado"),
                    self.tr(
                        "El disco {disk} ha sido particionado correctamente."
                    ).format(disk=disk)
                )
                self.cargar_particiones()

            except subprocess.CalledProcessError as e:
                QMessageBox.critical(
                    self,
                    self.tr("Error"),
                    self.tr(
                        "Fallo al particionar {disk}:\n{e}"
                    ).format(disk=disk, e=(e.stderr or "").strip() or e)
                )
