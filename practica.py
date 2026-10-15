class Node:
    def __init__(self, value):
        self.value = value
        self.siguiente = None


class Linkedlist:
    def __init__(self):
        self.head = None

    def agregar(self, value):
        new = Node(value)

        if not  self.head:
            self.head = new

        else:
            actual = self.head

            while actual.siguiente:
                actual = actual.siguiente
            actual.siguiente = new


    def agregar_en_pos(self, value, pos):
        new = Node(value)

        if pos == 0:
            new.siguiente = self.head
            self.head = new
            return self.head

        if not self.head:
            self.head = new
        else:
            actual = self.head
            anterior = None
            p = 0

            while actual:
                anterior = actual
                actual = actual.siguiente
                p += 1

                if not actual:
                    anterior.siguiente = new
                if not anterior:
                    self.head = actual.siguiente
                if p == pos:
                    anterior.siguiente = new
                    new.siguiente = actual
                    break
                    

    def eliminar(self, value):
            anterior = None
            actual = self.head
    
            while actual and actual.value != value:
                anterior = actual
                actual = actual.siguiente
    
            if not actual:
                return
            if not anterior:
                self.head = actual.siguiente
            else:
                anterior.siguiente = actual.siguiente
    

    def buscar(self, value):
          actual = self.head
          if value == actual:
                print(actual.value , "encontrado")
          while actual and actual.value != value:
                actual = actual.siguiente
                print(actual.value, "encontrado")
                if not actual:
                      return


    def mostrar(self):
        actual = self.head
        print(self.head.value)
        while actual:
            print(actual.value, end=" => ")
            actual = actual.siguiente
        print("None")


h = Linkedlist()
h.agregar(10)
h.agregar(20)
h.agregar(30)
h.agregar(40)

h.mostrar()

h.agregar_en_pos(50, 4)

h.mostrar()

h.agregar_en_pos(15, 1)

h.mostrar()

h.agregar_en_pos(5, 0)

h.mostrar()

h.eliminar(15)
h.mostrar()
h.eliminar(50)
h.mostrar()
h.buscar(5)