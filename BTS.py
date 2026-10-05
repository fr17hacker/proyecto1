class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

class BTS:
    def __init__(self):
        self.root = None

    def agregar(self, value):

        if not self.root:
            self.root = Node(value)
        else:
            self.agregar_recursivo(self.root, value)


    def agregar_recursivo(self, node, value):
        if value < node.value:
            if node.left is None:
                node.left = Node(value)
            else:
                self.agregar_recursivo(node.left, value)

        if value > node.value:
            if node.right is None:
                node.right = Node(value)
                return
            
            self.agregar_recursivo(node.right, value)
            return
        return
    
    def buscar(self, value):
        if not self.root:
            return
        if value == self.root.value:
            return True
        else:
            return self.buscar_recursivo(self.root, value)

    def buscar_recursivo(self, node, value):
        if not node:
            return False
        if value == node.value:
            return True
        
        if value < node.value:
            return self.buscar_recursivo(node.left, value)

        if value > node.value:
            return self.buscar_recursivo(node.right, value)
        return False

    def eliminar(self, value):
        if not self.root:
            return
        if value == self.root.value:
            return False
        else:
            return self.eliminar_recursivo(self.root, value)

    def eliminar_recursivo(self, node, value):
        if node is None:
            return False
        
        if node.left and node.right:
            if node.value == value:
                node.value = node.left.value
                return
            return 
                
             
        if node.left is None and node.right is None:
            node = None
            print("suouoef")
            return
        
        
        if value < node.value:
            return self.eliminar_recursivo(node.left, value)

        if value > node.value:
            return self.eliminar_recursivo(node.right, value)
        return False
        
    
    def mostrar(self):
        print("      ", self.root.value)
        print("      /  \ ")
        print("   ", self.root.left.value, "   ", self.root.right.value)
        print("    /  \ ")
        print(self.root.left.left.value, "   ", self.root.left.right.value)


tree = BTS()
tree.agregar(50)

tree.agregar(30)
tree.agregar(20)
tree.agregar(40)

tree.agregar(70)
tree.agregar(60)
tree.agregar(80)
print(tree.eliminar(70))