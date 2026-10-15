class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None


class BST:
    def __init__(self):
        self.root = None

    def agregar(self, value):
        if self.root is None:
            self.root = Node(value)
        else:
            self.agregar_recursivo(self.root, value)

    def agregar_recursivo(self, node, value):
        if value < node.value:
            if node.left is None:
                node.left = Node(value)
            else:
                self.agregar_recursivo(node.left, value)

        elif value > node.value:
            if node.right is None:
                node.right = Node(value)
            else:
                self.agregar_recursivo(node.right, value)


    def eliminar2(self, value):
        self.root, eliminado = self.eliminacion(self.root, value)
        return eliminado


    def eliminacion(self, node, value):
        if node is None:
            return None, False

        if value < node.value:
        # Tu código aquí
            if node.left is None:
                return None, False
            
            node.left, eliminado = self.eliminacion(node.left, value)
            return node, eliminado

        elif value > node.value:
        # Tu código aquí
            if node.right is None:
                return None, False
            node.right, eliminado = self.eliminacion(node.right, value)
            return node, eliminado

        else:
    
    # Encontramos el nodo

    # Caso 1: no tiene hijos
            if node.left is None and node.right is None:
                return None, True
        # Después resolverás los tres casos
            if node.left is None:
                return node.right, True
            if node.right is None:
                return node.left, True

            succesor = node.right
            while succesor.left:
                succesor = succesor.left
            node.value = succesor.value
            node.right, _ = self.eliminacion(node.right, succesor.value)
            return node, True

    def mostrar(self):
        if self.root is None:
            return
        self.mostrar_recursivo(self.root)

    def mostrar_recursivo(self, node):
        if not node:
            return
        print(node.value)
        self.mostrar_recursivo(node.left)
        self.mostrar_recursivo(node.right)

    def buscar(self, value):
        if value == self.root.value:
            return self.root.value, True
        return self.buscar_recursiva(self.root, value)

    def buscar_recursiva(self, node, value):
        if not node:
            return False
        if node.value == value:
            return node.value, True
        
        if value < node.value:
            if node.left is None:
                return False
            return self.buscar_recursiva(node.left, value)
        if node.value < value:
            if node.right is None:
                return False
            return self.buscar_recursiva(node.right, value)

tree = BST()
tree.agregar(50)
tree.agregar(30)
tree.agregar(70)
tree.agregar(20)
tree.agregar(40)
tree.agregar(60)
tree.agregar(80)
tree.agregar(35)
tree.agregar(45)
print(tree.eliminar2(60))
tree.mostrar()
print(tree.buscar(80))