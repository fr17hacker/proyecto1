import pygame
import random
import sys

# Inicializar pygame
pygame.init()

# Pantalla
ANCHO, ALTO = 800, 500
pantalla = pygame.display.set_mode((ANCHO, ALTO))
pygame.display.set_caption("Fledy Runner")

# Colores estilo grafiti
COLORES = [
    (255, 0, 0),    # rojo
    (0, 255, 0),    # verde
    (0, 150, 255),  # azul
    (255, 255, 0),  # amarillo
    (255, 0, 255),  # magenta
    (255, 120, 0)   # naranja
]

NEGRO = (0, 0, 0)

reloj = pygame.time.Clock()

# Jugador
jugador = pygame.Rect(100, 380, 40, 40)
vel_y = 0
en_suelo = True

# Obstáculos
obstaculos = []

def crear_obstaculo():
    x = ANCHO + random.randint(50, 200)
    y = 400
    w = random.randint(30, 60)
    h = random.randint(30, 80)
    color = random.choice(COLORES)
    return [pygame.Rect(x, y, w, h), color]

# Fuente
fuente = pygame.font.SysFont("arial", 32)

puntuacion = 0
game_over = False

# Bucle principal
while True:
    reloj.tick(60)
    pantalla.fill((20, 20, 20))  # fondo oscuro tipo muro

    # Eventos
    for evento in pygame.event.get():
        if evento.type == pygame.QUIT:
            pygame.quit()
            sys.exit()

        if evento.type == pygame.KEYDOWN:
            if evento.key == pygame.K_UP and en_suelo:
                vel_y = -15
                en_suelo = False

            if evento.key == pygame.K_r and game_over:
                obstaculos.clear()
                jugador.x = 100
                puntuacion = 0
                game_over = False

    if not game_over:
        # Gravedad
        vel_y += 1
        jugador.y += vel_y

        if jugador.y >= 380:
            jugador.y = 380
            vel_y = 0
            en_suelo = True

        # Crear obstáculos
        if random.randint(1, 90) == 1:
            obstaculos.append(crear_obstaculo())

        # Mover obstáculos
        for obs in obstaculos:
            obs[0].x -= 6

            # Colisión
            if jugador.colliderect(obs[0]):
                game_over = True

        obstaculos = [o for o in obstaculos if o[0].x > -100]

        puntuacion += 1

    # Dibujar jugador (spray grafiti)
    pygame.draw.circle(
        pantalla,
        random.choice(COLORES),
        jugador.center,
        25
    )

    # Efecto spray
    for _ in range(10):
        x = jugador.centerx + random.randint(-20, 20)
        y = jugador.centery + random.randint(-20, 20)
        pygame.draw.circle(pantalla, random.choice(COLORES), (x, y), 3)

    # Dibujar obstáculos
    for obs in obstaculos:
        pygame.draw.rect(pantalla, obs[1], obs[0])

    # Texto grafiti
    texto = fuente.render(f"SCORE: {puntuacion}", True, random.choice(COLORES))
    pantalla.blit(texto, (20, 20))

    if game_over:
        mensaje = fuente.render("GAME OVER - Pulsa R", True, (255, 50, 50))
        pantalla.blit(mensaje, (250, 200))

    pygame.display.flip()
