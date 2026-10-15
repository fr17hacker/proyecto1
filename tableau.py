import heapq

class Heap:
    def __init__(self):
        self.heap = []
        self.dinero = []
        self.amigos = []
        self.vida = []

        heapq.heappush(self.heap, (1, "vida"))
        heapq.heappush(self.heap, (2, "dinero"))
        heapq.heappush(self.heap, (3, "amigos"))

    def agregar(self):
        while True:
            try:
                print("\nPreciona x para cancelar")
        
                d = input("en cual quieres agregar (vida,dinero,amigos): ")
        
                if d == "vida":
                    heapq.heapify(self.vida)
                    while True:
                        try:
                            print("\nPresiona x para cancelar")
                            f = input("Que quieres agragar: ")
                            if f == "x":
                                print("\nOperacioncancelada")
                                break
                            
                            g = int(input("que valor quieres asignarle: "))

                            if g == "x":
                                print("\nOperacion cancelada")
                                break
                            
                            else:
                                heapq.heappush(self.vida, (g, f))
                                for i in self.vida:
                                    print("\n", i)
                                break

                        except ValueError:
                            print("ingresa un elemento y un valor valido")
                
                elif d == "dinero":
                    heapq.heapify(self.dinero)
                    while True:
                        try:
                            print("\nPresiona x para cancelar")
                            f = input("Que quieres agragar: ")
                            if f == "x":
                                print("\nOperacioncancelada")
                                break
                            
                            
                            g = int(input("que valor quieres asignarle: "))

                            if g == "x":
                                print("\nOperacion cancelada")
                                break
                            
                            else:
                                heapq.heappush(self.dinero, (g, f))
                                for i in self.dinero:
                                    print("\n", i)
                                break

                        except ValueError:
                            print("ingresa un elemento y un valor valido")
                
                elif d == "amigos":
                    heapq.heapify(self.amigos)
                    while True:
                        try:
                            print("\nPresiona x para cancelar")
                            f = input("Que quieres agragar: ")
                            if f == "x":
                                print("\nOperacioncancelada")
                                break
                            
                            g = int(input("que valor quieres asignarle: "))

                            if g == "x":
                                print("\nOperacion cancelada")
                                break
                            
                            else:
                                heapq.heappush(self.amigos, (g, f))
                                for i in self.amigos:
                                    print("\n", i)
                                break

                        except ValueError:
                            print("ingresa un elemento y un valor valido")


                elif d == "x":
                    print("operacion cancelada")
                    break
            except ValueError:
                print("elige una opcion valida")


    def eliminar(self):
        while True:
            try:
                c = input("en cual parte quieres eliminar (vida, dinero, amigos): ")
                if c == "vida":
                    heapq.heapify(self.vida)
                    while True:
                        try:
                            print("\nPresiona x para cancelar la eliminacion")
                            print(self.vida)
                            opcion1 = input("Que quieres eliminar: ")
                            
                            if opcion1 == "x":
                                print("\noperacion cancelada")
                                break
                            
                            opcion2 = int(input("cual valor tienen: "))
                            

                            if opcion2 == "x":
                                print("operacion cancelada")
                                break

                            else:   
                                self.vida.remove((opcion2, opcion1))
                                print(f"\nel elemento {opcion1} fue eliinado")
                                heapq.heapify(self.vida)
                                break
                        except ValueError:
                            print("\nelige una opcion valida")
                    break

                elif c == "dinero":
                    heapq.heapify(self.dinero)
                    while True:
                        try:
                            print("\nPresiona x para cancelar la eliminacion")
                            print(self.dinero)
                            opcion1 = input("Que quieres eliminar: ")
                            
                            if opcion1 == "x":
                                print("\noperacion cancelada")
                                break
                            
                            opcion2 = int(input("cual valor tienen: "))
                            

                            if opcion2 == "x":
                                print("operacion cancelada")
                                break

                            else:   
                                self.dinero.remove((opcion2, opcion1))
                                print(f"\nel elemento {opcion1} fue eliinado")
                                heapq.heapify(self.dinero)
                                break

                        except ValueError:
                            print("\nelige una opcion valida")
                    break

                elif c == "amigos":
                    heapq.heapify(self.amigos)
                    while True:
                        try:
                            print("\nPresiona x para cancelar la eliminacion")
                            print(self.amigos)
                            opcion1 = input("Que quieres eliminar: ")
                            
                            if opcion1 == "x":
                                print("\noperacion cancelada")
                                break
                            
                            opcion2 = int(input("cual valor tienen: "))
                            

                            if opcion2 == "x":
                                print("operacion cancelada")
                                break

                            else:   
                                self.amigos.remove((opcion2, opcion1))
                                print(f"\nel elemento {opcion1} fue eliinado")
                                heapq.heapify(self.amigos)
                                break

                        except ValueError:
                            print("\nelige una opcion valida")
                    break
                
                elif c == "x":
                    print("\operacio eliminada")
                    break    
                

            except ValueError:
                print("Elige una opcion valida")
            


    def mostrar(self):
        r = input("Cual quieres ver (vida,amigos,dinero, todo): ")
        if r == "vida":
            print("vida:")
            for o in self.vida:
                print(o)

        elif r == "amigos":
            print("\namigos:")
            for y in self.amigos:
                print(y)

        elif r == "dinero":
            print("\ndinero:")
            for t in self.dinero:
                print(t)

        elif r == "todo":
            print("\nTodo:")
            print("vida:")
            for o in self.vida:
                print(o)

            print("\namigos:")
            for y in self.amigos:
                print(y)

            print("\ndinero:")
            for t in self.dinero:
                print(t)


c = Heap()
while True:
    try:
        print("\n=============================")
        print("= ACCIONES WUE PUEDES HACER =")
        print("=============================")

        print("\n1- agregar")
        print("2- eliminar")
        print("3- ver")
        print("4- salir")

        u = input("Que quieres hacer: ")

        if u == "1" or u == "agregar":
            c.agregar()
        elif u == "2" or u == "eliminar":
            c.eliminar()
        elif u == "3" or u == "ver":
            c.mostrar()
        elif u == "4" or u == "salir" or u == "x":
            print("Saliendo......")
            break
        else:
            print("Elige un opcion")
    except ValueError:
        print("elige una opcion valida")