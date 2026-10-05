class Planta:
    def __init__(self, nombre):
        self.nombre = nombre
        self.energia = 5
        
    def germinar(self):
        print("germinando")
        self.energia -= 1

    def hacer_raic(self):
        print("haciendo raices")
        self.energia -= 1

    def crecer(self):
        print("creciendo")
        self.energia -= 1

    def hacer_hojas(self):
        print("haciendo hojas para poder respirar")
        self.energia -= 1

    def comer(self):
        print("comiendo")
        self.energia += 2

    def hydratarse(self):
        self.energia += 2

    def tomar_sol(self):
        print("tomando sol")
        self.energia += 2

    def tomar_aire(self):
        print("tomando aire")
        self.energia += 2

    def estado(self):
        print("======================")
        print("el estado de la planta")
        print("======================")
        print("energia =", self.energia)

p = Planta("mango")

print("========")
print("ACCIONES")
print("========")
print("1- GERMINAR")
print("2- HACER RAICES")
print("3- CRECER")
print("4- HACER HOJAS")
print("5- COMER")
print("6- HYDRATARSE")
print("7- TOMAR SOL")
print("8- TOMAR AIRE")
print("9- ESTADO")
print("10- SALIR")
while True:
    try:
        print("escribe el numero que esta delante de la opcion que quieres ejecuatar")
        opcion = input("\ncual opcio quieres elegir?: ")
        if opcion == "1":
            p.germinar()
        elif opcion == "2":
            p.hacer_raic()
        elif opcion == "3":
            p.crecer()
        elif opcion == "4":
            p.hacer_hojas()
        elif opcion == "5":
            p.comer()
        elif opcion == "6":
            p.hydratarse()
        elif opcion == "7":
            p.tomar_sol()
        elif opcion == "8":
            p.tomar_aire()
        elif opcion == "9":
            p.estado()
        elif opcion == "10":
            print("saliendo.....")
            break
    except ValueError:
        print("elige una opcion valida")