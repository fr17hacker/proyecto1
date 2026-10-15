import turtle
import math

turtle.speed(3)
turtle.tracer(1)
turtle.bgcolor("black")

for t in range(0, 628, 2):
    t_rad = t / 100

    x = math.sin(t_rad) * (
        math.exp(math.cos(t_rad))
        - 2 * math.cos(9 * t_rad)
        - math.sin(t_rad / 12) ** 5
    )

    y = math.cos(t_rad) * (
        math.exp(math.cos(t_rad))
        - 2 * math.cos(4 * t_rad)
        - math.sin(t_rad / 12) ** 5
    )

    red = abs(math.sin(t_rad * 2))
    green = abs(math.cos(t_rad * 3))
    blue = abs(1 + math.sin(t_rad * 5)) / 2

    turtle.penup()
    turtle.goto(x * 85, y * 85)
    turtle.pendown()
    turtle.color(red, green, blue)
    turtle.dot(2)

turtle.done()
