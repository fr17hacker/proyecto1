# practica en arboles binarios

class Node:
    def __init__(self, value):
        self.value = 5
        self.root = value
        self.left = None
        self.rigth = None

    def agregar(self, value):
        node = Node(value)
        a = input("que nodo quieres agregar: ")
        b = int(input("que valor quieres asignarle: "))

        if b == self.value:
            print("el valor ya existe")
        elif b < self.value:
            actual = root.left
            while actual.sigiente:
                actual = actual.sigiente
            actual.sigiente = node
        elif b > self.value:
            actual = root.right
            while actual.sigiente:
                actual = actual.sigiente
            actual.sigiente = node

    def inorder(node):
        if node:
            inorder(node.left)
            print(node.value)
            inorder(node.right)

root = Node("A")

root.agregar("r")
root.inoder(root)