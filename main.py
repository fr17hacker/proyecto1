# creacion del nodo
class Node:
    def __init__(self, value):
        self.value = value
        self.sigiente = None

# creacion de la lista enlazadas
class ListaEnlazada:
    def __init__(self):
        self.root = None

# Funcion para agregar nodos
    def agregar(self, value):
        new = Node(value)
        if not self.root:
            self.root = new
        else:
            actual = self.root
            while actual.sigiente:
                actual = actual.sigiente
            actual.sigiente = new

    def mostrar(self):
        actual = self.root
        while actual:
            print(actual.value, end=" -> ")
            actual = actual.sigiente
        print("None")

    def eliminar(self, value):
        actual = self.root
        anterior = None
        while actual and actual.value != value:
            anterior = actual
            actual = actual.sigiente
        if not actual:
            return 
        if not anterior:
            self.root = actual.sigiente
        else:
            anterior.sigiente = actual.sigiente
             

list = ListaEnlazada()
list.agregar(1)
list.agregar(2)
list.agregar(3)
list.agregar(4)
list.agregar(5)
list.agregar(6)
list.agregar(0)

print("Lista inicial")
list.mostrar()

print("\nEliminar")
list.eliminar(1) 
list.mostrar()