class Node:
    def __init__(self, value):
        self.value = value
        self.siguiente = None

node1 = Node(10)
node2 = Node(20)
node3 = Node(30)
node4 = Node(40)

node1.siguiente = node2        
node2.siguiente = node3        
node3.siguiente = node4        
node4.siguiente = None        

head = node1

def contar(head):
    actual = head
    p = 0

    while actual:
        p += 1
        actual = actual.siguiente
    print(p)



def buscar(head , value):
    actual  = head

    if head.value == value:
        print(True and True)
        return

    while actual and actual.value != value:
        actual = actual.siguiente

    if not actual:
        print(True and False)
        return
    if actual.value == value:
        print(True and True)
        return
    

        

def mostrar(head):
    actual = head
    while actual:
        print(actual.value, end=" => ")
        actual = actual.siguiente
    print("None")

# EXPLICACION: para eliminar un elemento o un nodo solo ay que hacer que el nodo 
#anterior apunte a su siguiente.siguiente asi evitando a su siguiente

def eliminar(head, value):

    if head and head.value == value:
        head = head.siguiente
        return head

    anterior = None
    actual = head

    while actual and actual.value != value:
        anterior = actual
        actual = actual.siguiente

    if not actual:
        return head

    anterior.siguiente = actual.siguiente

    return head


mostrar(head)
buscar(head , 10)
head = eliminar(head, 10)
mostrar(head)
contar(head)
buscar(head , 40)