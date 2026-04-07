import sys
import random
from PySide6.QtWidgets import QApplication, QWidget, QPushButton
from PySide6.QtGui import QPainter, QPen, QColor, QFont
from PySide6.QtCore import QTimer, QRect, Qt

WIDTH = 360
HEIGHT = 650
PLAYER_SIZE = 30
COIN_SIZE = 40
BUTTON_AREA_HEIGHT = 10
BASE_SPEED = 8
OBSTACLE_SIZE = 60
TRAP_SIZE = 40
COINS_TO_LEVEL_UP = 3

class ImageGame(QWidget):
    def __init__(self):
        super().__init__()

        self.setWindowTitle("fleydy juego")
        self.setFixedSize(WIDTH, HEIGHT)

        # Jugador
        self.player_x = WIDTH // 2
        self.player_y = HEIGHT // 2
        self.score = 0
        self.level = 1
        self.game_over = False

        # Movimiento
        self.move_up = False
        self.move_down = False
        self.move_left = False
        self.move_right = False
        self.speed = BASE_SPEED

        # Moneda
        self.obstacles = []
        self.traps = []
        self.coin_x, self.coin_y = self.random_coin_position()
        self.generate_level()

        # Botones
        self.create_buttons()
        self.create_restart_button()
        self.create_exit_button()

        # Loop del juego (~30 FPS)
        self.timer = QTimer()
        self.timer.timeout.connect(self.update_game)
        self.timer.start(33)

    # --- Generar nivel ---
    def generate_level(self):
        self.generate_obstacles()
        self.generate_traps()

    def generate_obstacles(self):
        self.obstacles = []
        max_obstacles = 5 + self.level  # aumenta cada nivel
        for _ in range(max_obstacles):
            while True:
                x = random.randint(0, WIDTH - OBSTACLE_SIZE)
                y = random.randint(0, HEIGHT - OBSTACLE_SIZE - BUTTON_AREA_HEIGHT)
                new_rect = QRect(x, y, OBSTACLE_SIZE, OBSTACLE_SIZE)
                player_rect = QRect(self.player_x, self.player_y, PLAYER_SIZE, PLAYER_SIZE)
                coin_rect = QRect(self.coin_x, self.coin_y, COIN_SIZE, COIN_SIZE)
                if not new_rect.intersects(player_rect) and not new_rect.intersects(coin_rect):
                    self.obstacles.append(new_rect)
                    break

    def generate_traps(self):
        self.traps = []
        num_traps = self.level  # aumenta con cada nivel
        for _ in range(num_traps):
            while True:
                x = random.randint(0, WIDTH - TRAP_SIZE)
                y = random.randint(0, HEIGHT - TRAP_SIZE - BUTTON_AREA_HEIGHT)
                trap_rect = QRect(x, y, TRAP_SIZE, TRAP_SIZE)
                player_rect = QRect(self.player_x, self.player_y, PLAYER_SIZE, PLAYER_SIZE)
                coin_rect = QRect(self.coin_x, self.coin_y, COIN_SIZE, COIN_SIZE)
                collision = any(trap_rect.intersects(obs) for obs in self.obstacles)
                if not trap_rect.intersects(player_rect) and not trap_rect.intersects(coin_rect) and not collision:
                    direction = random.choice(["horizontal", "vertical"])
                    speed = random.choice([3, 4]) + self.level // 2
                    self.traps.append({"rect": trap_rect, "dir": direction, "speed": speed})
                    break

    def random_coin_position(self):
        while True:
            x = random.randint(0, WIDTH - COIN_SIZE)
            y = random.randint(0, HEIGHT - COIN_SIZE - BUTTON_AREA_HEIGHT)
            coin_rect = QRect(x, y, COIN_SIZE, COIN_SIZE)
            collision = any(coin_rect.intersects(obs) for obs in getattr(self, "obstacles", []))
            collision |= any(coin_rect.intersects(trap["rect"]) for trap in getattr(self, "traps", []))
            if not collision:
                return x, y

    # --- Botones ---
    def create_buttons(self):
        size = 70
        base_y = HEIGHT - BUTTON_AREA_HEIGHT + 20

        self.btn_up = QPushButton("Hau", self)
        self.btn_up.setGeometry(140, base_y - 75, size, size)

        self.btn_down = QPushButton("Bas", self)
        self.btn_down.setGeometry( 140, base_y, size, size)

        self.btn_left = QPushButton("Gauch", self)
        self.btn_left.setGeometry(65, base_y -  40, size, size)

        self.btn_right = QPushButton("Droite", self)
        self.btn_right.setGeometry(215, base_y - 40, size, size)

        self.btn_up.pressed.connect(lambda: self.set_move("up", True))
        self.btn_up.released.connect(lambda: self.set_move("up", False))
        self.btn_down.pressed.connect(lambda: self.set_move("down", True))
        self.btn_down.released.connect(lambda: self.set_move("down", False))
        self.btn_left.pressed.connect(lambda: self.set_move("left", True))
        self.btn_left.released.connect(lambda: self.set_move("left", False))
        self.btn_right.pressed.connect(lambda: self.set_move("right", True))
        self.btn_right.released.connect(lambda: self.set_move("right", False))

    def create_restart_button(self):
        self.btn_restart = QPushButton("Reiniciar", self)
        self.btn_restart.setGeometry(WIDTH//2 - 60, HEIGHT//2 - 25, 120, 50)
        self.btn_restart.hide()
        self.btn_restart.clicked.connect(self.restart_game)

    def create_exit_button(self):
        self.btn_exit = QPushButton("Salir", self)
        self.btn_exit.setGeometry(WIDTH - 80, 10, 70, 40)
        self.btn_exit.clicked.connect(QApplication.quit)

    def set_move(self, direction, value):
        if direction == "up":
            self.move_up = value
        elif direction == "down":
            self.move_down = value
        elif direction == "left":
            self.move_left = value
        elif direction == "right":
            self.move_right = value

    # --- Actualización del juego ---
    def update_game(self):
        if self.game_over:
            return

        # Movimiento jugador
        if self.move_up:
            self.player_y -= self.speed
        if self.move_down:
            self.player_y += self.speed
        if self.move_left:
            self.player_x -= self.speed
        if self.move_right:
            self.player_x += self.speed

        # Limites
        self.player_x = max(0, min(self.player_x, WIDTH - PLAYER_SIZE))
        self.player_y = max(0, min(self.player_y, HEIGHT - PLAYER_SIZE - BUTTON_AREA_HEIGHT))
        player_rect = QRect(self.player_x, self.player_y, PLAYER_SIZE, PLAYER_SIZE)

        # Colisión con moneda
        coin_rect = QRect(self.coin_x, self.coin_y, COIN_SIZE, COIN_SIZE)
        if player_rect.intersects(coin_rect):
            self.score += 1
            self.coin_x, self.coin_y = self.random_coin_position()
            if self.score % COINS_TO_LEVEL_UP == 0:
                self.level += 1
                self.speed = BASE_SPEED + self.level // 2
                self.generate_level()

        # Colisión con obstáculos
        for obs in self.obstacles:
            if player_rect.intersects(obs):
                self.game_over = True
                self.btn_restart.show()
                break

        # Colisión con trampas
        for trap in self.traps:
            rect = trap["rect"]
            if trap["dir"] == "horizontal":
                rect.moveLeft(rect.x() + trap["speed"])
                if rect.right() > WIDTH or rect.left() < 0:
                    trap["speed"] *= -1
            else:
                rect.moveTop(rect.y() + trap["speed"])
                if rect.bottom() > HEIGHT - BUTTON_AREA_HEIGHT or rect.top() < 0:
                    trap["speed"] *= -1
            trap["rect"] = rect
            if player_rect.intersects(rect):
                self.game_over = True
                self.btn_restart.show()
                break

        self.update()

    # --- Reiniciar juego ---
    def restart_game(self):
        self.player_x = WIDTH // 2
        self.player_y = HEIGHT // 2
        self.score = 0
        self.level = 1
        self.speed = BASE_SPEED
        self.game_over = False
        self.coin_x, self.coin_y = self.random_coin_position()
        self.generate_level()
        self.btn_restart.hide()
        self.update()

    # --- Pintar pantalla ---
    def paintEvent(self, event):
        painter = QPainter(self)
        painter.fillRect(self.rect(), QColor(220, 220, 220))

        # Jugador
        painter.setPen(QPen(Qt.black, 2))
        painter.setBrush(QColor(0, 100, 255))
        painter.drawRect(self.player_x, self.player_y, PLAYER_SIZE, PLAYER_SIZE)

        # Moneda
        painter.setBrush(QColor(255, 215, 0))
        painter.drawRect(self.coin_x, self.coin_y, COIN_SIZE, COIN_SIZE)

        # Obstáculos
        painter.setBrush(QColor(180, 0, 0))
        for obs in self.obstacles:
            painter.drawRect(obs)

        # Trampas
        painter.setBrush(QColor(255, 0, 0))
        for trap in self.traps:
            painter.drawRect(trap["rect"])

        # Puntaje y nivel
        painter.setPen(QPen(Qt.black))
        painter.setFont(QFont("Arial", 16, QFont.Bold))
        painter.drawText(10, 30, f"Puntos: {self.score}  Nivel: {self.level}")

        # Game over
        if self.game_over:
            painter.setFont(QFont("Arial", 24, QFont.Bold))
            painter.drawText(WIDTH//2 - 60, HEIGHT//2 - 50, "¡PERDISTE!")

if __name__ == "__main__":
    app = QApplication([])
    game = ImageGame()
    game.show()
    sys.exit(app.exec())