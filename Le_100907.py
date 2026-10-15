# Ejercicios de listas enlazadas
# 1
class Node:
    def __init__(self, value):
        self.value = value
        self.siguiente  = None

node1 = Node(10)
node2 = Node(20)
node3 = Node(30)
node4 = Node(40) 

node1.siguiente = node2
node2.siguiente = node3
node3.siguiente = node4
node4.siguiente = None

head = node1

def mostrar(head):
    actual = head

    while actual is not None:
        print(actual.value, end=" => ")
        actual = actual.siguiente
    print("None")

def insertar(head, value, pos):
        new = Node(value)

        if not head:
            head = new

        else:
            actual = head
            anterior = None
            p = 0

            while pos != p:
                p += 1
                anterior = actual
                actual = actual.siguiente
                


                if not actual:
                    return
                if not anterior:
                    head = actual.sigiente

             

                
                anterior.siguiente = new
                new.siguiente = actual
               
                break

mostrar(head)
insertar(head, 15, 2)
mostrar(head)