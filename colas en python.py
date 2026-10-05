# se utiliza deque para lifo i fifo
from collections import deque # importar deque de la biblioteca collections 
dq = deque([2]) # crear la structura de datos
print(dq)
dq.appendleft(1) # agregar un elementos como primero
print(dq)
dq.append(3) # agregar un elemento como ultimo
print(dq) # mostrar la estructura

dq.pop() # eliminar el ultimo elemnto
print(dq)
dq.popleft() # eliminar el primer elemento elemento
print(dq)

# ejercicio
# 1
class Deque:
    def __init__(self):
        from collections import deque
        self.cola = deque()
        self.cola.append("1")
        self.cola.append("2")

        print(self.cola)

    def agregar(self):
        a = input("Que quieres agregar: ")
        while True:
            try:
                b = input("donde quieres agregarlo (comienzo / final): ").lower()
                
                if b == "comienzo".lower():
                    self.cola.appendleft(a)
                    print(self.cola)
                    break
                
                elif b == "final".lower():
                    self.cola.append(a)
                    print(self.cola)
                    break
                
                print("debes elegir una opcion")
            
            except ValueError:
                print("elige una opcion")

    def eliminar(self):
        while True:
            try:
                print(self.cola)
                print("pon x para cancelar la eliminacion")
                p = input("donde quieres eliminar el elemento (comienzo / final): ").lower()
                
                if p == "x".lower():
                    print("saliendo....")
                    break

                elif p == "comienzo".lower():
                    self.cola.popleft()
                    print(f"el elemento del {p} fue eliminado")
                    print(self.cola)
                    break
                
                else:
                    self.cola.pop()
                    print(f"el elemento del {p} fue eliminado")
                    print(self.cola)
                    break

            except ValueError:
                print("escoge una opcion valida")


    def mostrar(self):
        print(self.cola)

    def buscar(self):
        e = input("cual elemento quieres buscar: ")
        if e in self.cola:
            print(f"El elemento {e} fue encontrado")
        else:
            print(f"el elemento {e} no fue en contrado ")

                

c = Deque()
print("=========================")
print("Acciones que puedes hacer")
print("=========================")

print("\n1- agregar elemento" \
"\n2- eliminar elemento\n3- mostrar elementos\n4- buscar elemento\n5- salir")
while True:
    try:
        j = input("cual nimero elegiste: ")

        if j == "1":
            c.agregar()
        elif j == "2":
            c.eliminar()
        elif j == "3":
            c.mostrar()
        elif j == "4":
            c.buscar()
        elif j == "5":
            print("ok")
            break
        else:
            print("elige una opcion valida")
    except ValueError:
        print("elige una opcionvalida")




# HEAP
import heapq # patra importar la biblioteca heapq

heap = [] # crear un heap
heapq.heappush(heap, 6) # agregar elementos al heap
heapq.heappush(heap, 40)
heapq.heappush(heap, 2)
heapq.heappush(heap, 20)
heapq.heappush(heap, 0)
print(heap)

heapq.heappop(heap) # para eliminar un elemento del heap
print(heap)

print(heap[0]) # para mostrar un elemento especifico