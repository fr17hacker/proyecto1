class Salud:
    def __init__(self, salud):
        self.salud = salud
        print(f"- tu nivel de salud es {salud}")

    def esfuerzo(self):
        if self.salud > 3:
            print("- puedes esforzarte, hacer deporte , etc...")
        else:
            print("- no puedes esforzarte tu nivel de salud es mas bajo que lo recomendado")

    def resultado(self):
        if self.salud > 3:
            print("- estas sano")
        else:
            print("- estas enfermo")
   
    def alimento(self):
        if self.salud > 3:
            print("- continau comiendo alimentos frescos y vegetales" \
            "hydratate bien")
        else:
            print("- deves comer alimentos frescos y mucho vegetales, " \
            "recureda hydratarte")

a = int(input("cual es tu nivel de salud(1 - 10): "))
mujer = Salud(a)
mujer.esfuerzo()
mujer.alimento()
mujer.resultado()

# ejercicios 
# 1
class Persona:
    def __init__(self, nombre, edad):
        self.nombre = nombre
        self.edad = edad

    def mostrar(self):
        print(f"me llamo {self.nombre} y tengo {self.edad} anos")

f = Persona("juan", "13")
f.mostrar()

# 2
class Animal:
    def __init__(self, nombre):
        self.nombre = nombre

    def hablar(self):
        print(self.nombre)

d = Animal("cli")
d.hablar()

# 3
class Contador:
    def __init__(self, contador):
        self.contador = 0

    def incrementar(self):
        if self.contador <= 0:
            self.contador += 1

    def mostrar(self):
           print(self.contador)

f = Contador(0)
f.incrementar()
f.mostrar()

# 4
class Temperatura:
    def __init__(self, grados):
        self.grados = grados

    def estado(self):
        if self.grados < 10:
            print("frio")
        elif self.grados <= 25:
            print("normal")
        else:
            print("calor")

e = Temperatura(3)
e.estado()

# 5
class Jugador:
    def __init__(self, energia):
        self.energia = energia

    def correr(self):
        self.energia -= 2
        print("corriendo")

    def descansar(self):
        self.energia += 3
        print("descansando")

    def estado(self):
        print(f"tu estado de energia es: {self.energia}")

j = Jugador(4)
j.correr()
j.descansar()
j.estado()

# 6
class Cuenta:
    def __init__(self, saldo_inicial):
        self.saldo = saldo_inicial
    def depositar(self):
        o = int(input("deposito: "))
        self.saldo = self.saldo + o

    def retirar(self):
        try:
            v = int(input("que cantidad desea retirar: "))
            if self.saldo > 0:
                self.saldo = self.saldo - v
            elif self.saldo < 0:
                print("tu cuenta bancaria no tiene suficiente dinero")
            else:
                print("mira el pobre")

        except ValueError:
            print("cuenta vacia")

    def mostrar(self):
        print("su cuenta esta a", self.saldo)

s = Cuenta(0)
s.depositar()
s.retirar()
s.mostrar()

# 7
class Personaje:
    def __init__(self, nombre):
        self.nombre = nombre
        self.salud = 0
        self.energia = 0

    def comer(self):
        self.salud += 3
        print(f"tu salud actual es {self.salud}")

    def entrenar(self):
        self.salud += 5
        self.energia += 5
        print(f"el entrenamiento te ha mejorado tu salud aumento a {self.salud} y tu energia a {self.energia}")

    def descansar(self):
        self.energia += 2
        print(f"haz descansado tu energia subio a {self.energia}")

    def estado(self):
        print("tu estado")
        print(self.nombre)
        print(self.salud)
        print(self.energia)

j= Personaje("juan")
j.comer()
j.entrenar()
j.descansar()
j.estado()

# 8
class Jugador:
    def __init__(self, nombre):
        self.nombre = nombre
        self.coins = 50
        self.energia = 10
        self.vida = 6
        self.cura = 2
        self.comida = 0

    def mover(self):
        if self.vida and self.energia > 0:
            print("\nmoviendo...... ,energia -4")
            self.energia -= 4
        else:
            print("\nno tienesvida o energia")

    def descanzar(self):
        self.energia += 2
        print("descanzando...... ,energia + 2")

    def comer(self):
        self.coins -= 13
        self.comida += 1
        print("comiendo........ ,coins -13")
        self.energia += 3

    def golpes(self):
        self.vida -= 2
        print("fuiste golpeado , vida -2")
    
    def curar(self):
        self.vida += 1
        print("curando...... ,vida +1")

    def estado(self):
        print("====================")
        print("=Estado del jugador=")
        print("====================")
        print("coins : ", self.coins)
        print("eneria : ", self.energia)
        print("vida :", self.vida)
        print("cura :", self.cura)
        print("comida :", self.comida)


nombre = input("cual es tu nombre: ")
j = Jugador(nombre)

while True:
    if j.vida <= 0:
        print("estas muerto")
        break
    

    j.estado()

    print("\n===== ACCIONES ======")
    print("1- mover")
    print("2- Descanzar")
    print("3- comer")
    print("4- curarse")
    print("5- simular dano")
    print("6- estado del jugador")
    print("7- salir")

    opcion = input("Elije una opcion: ")

    print(" ")     
    if opcion == "1":
        j.mover()
    elif opcion == "2":
        j.descanzar()
    elif opcion == "3":
        j.comer()
    elif opcion == "4":
        j.curar()
    elif opcion == "5":
        j.golpes()
    elif opcion == "6":
        j.estado()
    elif opcion == "7":
        print("sailendo del juego....")
        break
    else:
        print("opcion invalida")
# 9
