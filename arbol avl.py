class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None
        self.height = 0 #altura del nodo

class AVL:
    def __init__(self):
        self.root = None

    def altura(self, node):
        if node is None:
            return -1
        return node.height

    def factor_equilibrado(self, node):
        if node is None:
            return 0
        return self.altura(node.left) - self.altura(node.right)

    def actualizar_altura(self, node):
        altura_left = self.altura(node.left)
        altura_right = self.altura(node.right)

        node.height = 1 + max(altura_left, altura_right)

    def rotacion_derecha(self, y):
        x = y.left
        subtree = x.right

        x.right = y
        y.left = subtree

        self.actualizar_altura(y)
        self.actualizar_altura(x)

        return x
    def rotacion_izquierda(self, x):
        y = x.right
        subtree = y.left

        y.left = x
        x.right = subtree

        self.actualizar_altura(x)
        self.actualizar_altura(y)

        return y 
    def doble_rotacion_derecha(self, node):
        node.left = self.rotacion_izquierda(node.left)
        return self.rotacion_derecha(node)
    
    def doble_rotacion_izquierda(self, node):
        node.right = self.rotacion_derecha(node.right)
        return self.rotacion_izquierda(node)

    
    def equilibrar(self, node):
        if node is None:
            return None

        factor = self.factor_equilibrado(node)

        # Caso LL o LR
        if factor > 1:
            if self.factor_equilibrado(node.left) < 0:
                node.left = self.rotacion_izquierda(node.left)

            return self.rotacion_derecha(node)

        # Caso RR o RL
        if factor < -1:
            if self.factor_equilibrado(node.right) > 0:
                node.right = self.rotacion_derecha(node.right)

            return self.rotacion_izquierda(node)

        return node


    def insertar(self, value):
        self.root = self._insertar(self.root, value)

    def _insertar(self, node, value):
        if node is None:
            return Node(value)

        if value < node.value:
            node.left = self._insertar(node.left, value)

        elif value > node.value:
            node.right = self._insertar(node.right, value)

        else:
            return node  # Ignorar valores duplicados

        self.actualizar_altura(node)

        return self.equilibrar(node)


    def esta_equilibrado(self, node):
        if node is None:
            return True

        factor = self.factor_equilibrado(node)

        if factor < -1 or factor > 1:
            return False

        return (
            self.esta_equilibrado(node.left)
            and self.esta_equilibrado(node.right)
        )

arbol = AVL()

arbol.insertar(30)
arbol.insertar(10)
arbol.insertar(20)
arbol.insertar(25)
arbol.insertar(27)
arbol.insertar(28)
arbol.insertar(29)
arbol.insertar(33)
arbol.insertar(1)
arbol.insertar(2)
arbol.insertar(3)

print("Raíz:", arbol.root.value)
print("Hijo izquierdo:", arbol.root.left.value)
print("Hijo derecho:", arbol.root.right.value)

print(arbol.esta_equilibrado(arbol.root))