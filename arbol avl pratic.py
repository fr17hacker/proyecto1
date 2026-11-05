class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None
        self.height = 0

class AVL:
    def __init__(self):
        self.root = None

    def height(self, node):
        if node is None:
            return -1
        return node.height

     
    def actualizar_altura(self, node):
        if node is None:
            return 0
        altura_left = self.height(node.left)
        altura_right = self.height(node.right)

        node.height = 1 + max(altura_left, altura_right)


    def insertar(self, value):
        self.root = self.insertar_recursivo(self.root, value)

    def insertar_recursivo(self, node, value):
        if node is None:
            return Node(value)
        
        if value < node.value: 
            node.left = self.insertar_recursivo(node.left, value)
        elif value > node.value:
            node.right = self.insertar_recursivo(node.right, value)

        else:
            return node

        self.actualizar_altura(node)
        
        return self.equilibrar(node)

    def rotacion_left(self, node):
        y = node
        x = y.right
        s = x.left

        x.left = y
        y.right = s

        self.actualizar_altura(y)
        self.actualizar_altura(x)

        return x

    def rotacion_right(self, node):
        y = node
        x = y.left
        s = x.right
    
        x.right = y
        y.left = s
    
        self.actualizar_altura(y)
        self.actualizar_altura(x)
    
        return x
    
    def doble_rotacion_right(self, node):
        node.left = self.rotacion_left(node.left)
        return self.rotacion_right(node)

    def doble_rotacion_left(self, node):
        node.right = self.rotacion_right(node.right)
        return self.rotacion_left(node)

    def equilibrar(self, node):
        if node is None:
            return
        
        self.actualizar_altura(node)

        fb = self.factor_balance(node)
        if fb > 1:
            if self.factor_balance(node.left) < 0:
                node.left = self.rotacion_left(node.left)
            return self.rotacion_right(node)

        if fb < -1:
            if self.factor_balance(node.right) > 0:
                node.right = self.rotacion_right(node.right)
            return self.rotacion_left(node)
        return node
    
    def factor_balance(self, node):
        if node is None:
            return 0
        return self.height(node.left) - self.height(node.right)

    def eliminar(self, value):
        self.root = self.eliminar_recursivo(self.root, value)

    def eliminar_recursivo(self, node, value):
        if node is None:
            return
        
        if value < node.value:
            node.left = self.eliminar_recursivo(node.left, value)
        elif value > node.value:
            node.right = self.eliminar_recursivo(node.right, value)

        else:
            if node.left is None and node.right is None:
                return None
            if node.left is None:
                return node.right
            if node.right is None:
                return node.left

            inorder = node.right

            while inorder.left:
                inorder = inorder.left
            node.value = inorder.value    
            node.right = self.eliminar_recursivo(node.right, inorder.value)

        self.actualizar_altura(node)

        return self.equilibrar(node)

    def buscar(self, value):
        return self.buscar_recursivo(self.root, value)

    def buscar_recursivo(self, node, value):
        if node is None:
            return False
        
        if value == node.value:
            return True
        
        if value  < node.value:
            return self.buscar_recursivo(node.left, value)

        if value > node.value:
            return self.buscar_recursivo(node.right, value)



    def inorder_root(self, node):
        actual = node

        while actual.left:
            actual = actual.left
        return actual
    

    def inorder(self, node):
        if node:
            self.inorder(node.left)
            print(node.value)
            self.inorder(node.right)

    def preorder(self, node):
        if node:
            print(node.value)
            self.preorder(node.left)
            self.preorder(node.right)

    def postorder(self, node):
        if node:
            self.postorder(node.left)
            self.postorder(node.right)
            print(node.value)


    def esta_equilibrado(self, node):
        if node is None:
            return True
        fb = self.factor_balance(node)
        self.actualizar_altura(node)
        if -1 <= fb <= 1:
            return True
        return (self.esta_equilibrado(node.left) and self.esta_equilibrado(node.right))

    def alturas_correctas(self, node):
        if node is None:
            return True
        
        left = self.height(node.left)
        right = self.height(node.right)

        altura = 1 + max(left, right)

        if node.height != altura:
            return False
        
        return (self.alturas_correctas(node.left) and self.alturas_correctas(node.right))
    
    def es_bts(self, node, minimo=None, maximo=None):
        if node is None:
            return True
        
        if minimo is not None and node.value <= minimo:
            return False
        if maximo is not None and node.value >= maximo:
            return False

        return (self.es_bts(node.left, minimo, node.value) and self.es_bts(node.right, node.value, maximo))




        



tree = AVL()
tree.insertar(10)     
tree.insertar(20)     
tree.insertar(30)     
tree.insertar(40)     
tree.insertar(50)     
tree.insertar(60)     
tree.insertar(70)     
print("root", tree.root.value)
print("left", tree.root.left.value)
print("right", tree.root.right.value)

print(tree.buscar(20))
print(tree.es_bts(tree.root))
print(tree.esta_equilibrado(tree.root))
print(tree.alturas_correctas(tree.root))