class Node:
    def __init__(self, value):
        self.value = value
        self.siguiente = None
        self.anterior = None

class Linkedlist:
    def __init__(self):
        self.head = None
        self.tail = None

    def agregar(self, value):
        new = Node(value)

        if not self.head:
            self.head = new
            self.tail = new
        else:
            new.anterior = self.tail
            self.tail.siguiente = new
            self.tail = self.tail.siguiente


    def eliminar_ultimo(self):
        actual = self.head 

        if not actual:
            return
        if not self.head.siguiente:
            self.head = None
            self.tail = None
            return
        else:
            self.tail = self.tail.anterior
            self.tail.siguiente = None


    def eliminar_valor(self, value):
        actual = self.head

        while actual and actual.value != value:
            actual = actual.siguiente
        if not actual:
            return
        
        if self.head and self.head.value == value:
            if not self.head.siguiente:
                self.head = None
                self.tail = None
                return
            else:
                self.head = self.head.siguiente
                self.head.anterior = None
                return
           
        if self.tail and self.tail.value == value:
            self.tail = self.tail.anterior
            self.tail.siguiente = None
            return
            
            
        actual.anterior.siguiente = actual.siguiente

            

    def mostrar(self):
        actual = self.head

        while actual:
            print(actual.value, end=" => ")
            actual = actual.siguiente
        print("None")

    def p(self):
        actual = self.head
        actual = actual.siguiente


v = Linkedlist()
v.agregar(10)
v.agregar(20)
v.agregar(30)

v.mostrar()
v.eliminar_valor(30)
v.mostrar()